<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { computed, ref } from 'vue'
import { modules, type UavModule } from '@/data/modules'
import { useFleetStore } from '@/stores/fleet'

const route = useRoute()
const fleet = useFleetStore()
const isSidebarCollapsed = ref(false)
const activeModule = computed<UavModule>(() => (route.meta.module as UavModule | undefined) ?? modules[0])
</script>

<template>
  <div class="shell" :class="{ 'sidebar-collapsed': isSidebarCollapsed }">
    <aside class="side-rail" aria-label="主导航">
      <div class="brand-lockup">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 64 64" role="img">
            <path class="drone-body" d="M26 29h12l6 5-6 5H26l-6-5 6-5Z" />
            <path class="drone-arm" d="M23 31 13 21M41 31l10-10M23 37 13 47M41 37l10 10" />
            <circle class="drone-rotor" cx="12" cy="20" r="7" />
            <circle class="drone-rotor" cx="52" cy="20" r="7" />
            <circle class="drone-rotor" cx="12" cy="48" r="7" />
            <circle class="drone-rotor" cx="52" cy="48" r="7" />
            <path class="drone-signal" d="M30 24h4M28 20h8" />
          </svg>
        </span>
        <div class="brand-copy">
          <strong>SKYGRID</strong>
          <small>无人机智能巡检</small>
        </div>
      </div>

      <button
        type="button"
        class="sidebar-toggle"
        :aria-expanded="!isSidebarCollapsed"
        :aria-label="isSidebarCollapsed ? '展开侧边栏' : '折叠侧边栏'"
        @click="isSidebarCollapsed = !isSidebarCollapsed"
      >
        <span aria-hidden="true">{{ isSidebarCollapsed ? '»' : '«' }}</span>
      </button>

      <nav class="nav-stack">
        <RouterLink
          v-for="item in modules"
          :key="item.name"
          :to="item.path"
          class="nav-item"
          :style="{ '--accent': item.accent }"
        >
          <span>{{ item.code }}</span>
          <strong>{{ item.title }}</strong>
        </RouterLink>
      </nav>
    </aside>

    <main class="mission-stage">
      <header class="topbar">
        <div>
          <p class="eyebrow">{{ activeModule.code }} / live mission fabric</p>
          <h1>{{ activeModule.title }}</h1>
        </div>
        <div class="telemetry-strip" aria-label="全局遥测摘要">
          <span><b>{{ fleet.onlineDrones }}</b>在线无人机</span>
          <span><b>{{ fleet.activeNests }}</b>机巢</span>
          <span><b>{{ fleet.riskEvents }}</b>风险事件</span>
          <span><b>{{ fleet.weatherWindow }}</b>气象窗口</span>
        </div>
      </header>

      <RouterView />
    </main>
  </div>
</template>
