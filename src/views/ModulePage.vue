<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import type { UavModule } from '@/data/modules'
import { modules } from '@/data/modules'

const route = useRoute()
const module = computed(() => (route.meta.module as UavModule) ?? modules[0])

const panels = computed(() => [
  { label: '指挥信号', value: module.value.signal, tone: 'hot' },
  { label: '链路状态', value: '5G / 北斗双链路稳定', tone: 'cool' },
  { label: '处置节拍', value: '自动派发 · 人工复核 · 留痕归档', tone: 'soft' },
])
</script>

<template>
  <section class="module-view" :style="{ '--module-accent': module.accent }">
    <div class="hero-card">
      <div class="radar-dial" aria-hidden="true">
        <span class="orbit orbit-one"></span>
        <span class="orbit orbit-two"></span>
        <span class="drone-glyph">◆</span>
      </div>
      <div class="hero-copy">
        <p class="system-label">{{ module.code }} channel armed</p>
        <h2>{{ module.subtitle }}</h2>
        <p>
          用任务态势、地图图层和可追溯数据，把巡检从“飞完再看”推进到“边飞边判、边判边派”。
        </p>
        <div class="hero-actions">
          <button type="button">启动工作台</button>
          <button type="button" class="ghost">查看策略</button>
        </div>
      </div>
      <div class="metric-tile">
        <small>{{ module.signal }}</small>
        <strong>{{ module.stat }}</strong>
        <span>{{ module.unit }}</span>
      </div>
    </div>

    <div class="content-grid">
      <article v-for="panel in panels" :key="panel.label" class="glass-panel" :class="panel.tone">
        <small>{{ panel.label }}</small>
        <strong>{{ panel.value }}</strong>
        <p>数据接入、权限和审计会在这里连接真实后端接口。</p>
      </article>

      <article class="map-slab">
        <div class="map-header">
          <span>低空图层 / inspection mesh</span>
          <b>{{ module.title }}</b>
        </div>
        <div class="map-field">
          <i class="route-line route-a"></i>
          <i class="route-line route-b"></i>
          <i class="poi p1"></i>
          <i class="poi p2"></i>
          <i class="poi p3"></i>
        </div>
      </article>

      <article class="queue-panel">
        <div class="queue-row" v-for="item in ['起飞许可核验', '航点偏差扫描', '算法结果复核', '安全策略归档']" :key="item">
          <span></span>
          <b>{{ item }}</b>
          <em>ready</em>
        </div>
      </article>
    </div>
  </section>
</template>
