<script setup lang="ts">
import { RouterLink } from 'vue-router'

const devices = [
  { name: '安合众道', type: 'airport', online: true, active: false },
  { name: '日职天台山校区', type: 'airport', online: true, active: false },
  { name: 'KLMYTEST', type: 'airport', online: true, active: true },
  { name: 'M3D', type: 'drone', online: false, active: false },
  { name: 'M4D2', type: 'drone', online: false, active: false },
  { name: '大疆03', type: 'drone', online: false, active: false },
  { name: 'M4D_0', type: 'drone', online: false, active: false },
  { name: 'DANBING_0', type: 'airport', online: false, active: false },
  { name: '乐搜测试飞机', type: 'drone', online: false, active: false },
  { name: '乐搜开发机场', type: 'airport', online: false, active: false },
]

const cameras = [
  { name: '安合众道', online: true, variant: 'roof-a', controls: false },
  { name: '日职天台山校区', online: true, variant: 'roof-b', controls: false },
  { name: 'KLMYTEST', online: true, variant: 'roof-c', controls: true },
]

const telemetry = [
  { icon: '☼', value: '5.2°C' },
  { icon: '◔', value: '175 Kbps' },
  { icon: '≋', value: '0.0 m/s' },
  { icon: '♢', value: '32%' },
  { icon: '☁', value: '0 mm' },
]
</script>

<template>
  <section class="monitor-screen">
    <aside class="monitor-device-panel">
      <div class="monitor-counts"><span>总数: 44</span><span>在线: 3</span></div>
      <div class="monitor-toggle"><button class="active">机场</button><button>无人机</button></div>

      <div class="device-list">
        <div v-for="device in devices" :key="device.name" class="device-card" :class="{ active: device.active, offline: !device.online }">
          <div class="device-icon" :class="device.type"><span></span></div>
          <div>
            <strong>{{ device.name }}</strong>
            <small>{{ device.online ? '在线' : '离线' }}</small>
          </div>
          <i></i>
        </div>
      </div>

    </aside>

    <main class="monitor-main">
      <header class="monitor-header">
        <h2>直播网格</h2>
        <div class="monitor-header-actions">
          <div class="monitor-layout-switch" aria-label="网格布局切换">
            <button type="button" title="显示1个完整画面">▢</button>
            <button type="button" class="active" title="显示4个画面">▦</button>
          </div>
          <button type="button" class="shortcut-button">▭ 快捷键</button>
        </div>
      </header>

      <div class="video-grid">
        <article v-for="camera in cameras" :key="camera.name" class="video-card">
          <div class="video-scene" :class="camera.variant">
            <div class="camera-status"><span></span>在线</div>
            <strong>{{ camera.name }}</strong>
            <div v-if="camera.controls" class="camera-controls">
              <button type="button">◉</button>
              <button type="button">↻</button>
              <button type="button">⛶</button>
              <button type="button">⏻</button>
            </div>
            <div class="telemetry-row">
              <span v-for="item in telemetry" :key="item.value"><i>{{ item.icon }}</i>{{ item.value }}</span>
            </div>
          </div>
        </article>

        <article class="video-card empty-video-card">
          <div class="empty-grid-box">
            <div class="empty-icon">▭</div>
            <strong>空闲网格</strong>
            <span>点击选中此格子</span>
          </div>
        </article>
      </div>
    </main>

    <div class="screen-switch monitor-switch" aria-label="巡检页面切换">
      <RouterLink to="/">巡检大屏</RouterLink>
      <RouterLink to="/inspection-monitor" class="active">巡检监控</RouterLink>
    </div>
  </section>
</template>
