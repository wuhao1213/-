<script setup lang="ts">
import { RouterLink } from 'vue-router'

const airportStats = [
  { label: '总数', value: '16', tone: 'cyan', icon: '◔' },
  { label: '作业中', value: '03', tone: 'violet', icon: '⌁' },
  { label: '空闲中', value: '08', tone: 'lime', icon: '⌬' },
  { label: '离线中', value: '05', tone: 'red', icon: '▣' },
]

const droneStats = [
  { label: '总数', value: '42', tone: 'cyan', icon: '◔' },
  { label: '作业中', value: '11', tone: 'violet', icon: '⌁' },
  { label: '空闲中', value: '24', tone: 'lime', icon: '⌬' },
  { label: '离线中', value: '07', tone: 'red', icon: '▣' },
]

const airports = [
  { name: '南丰镇区', status: '空闲中' },
  { name: '园区机场 3', status: '作业中' },
  { name: '高压廊道', status: '离线中' },
]

const drones = [
  { name: 'M4D', status: '离线中' },
  { name: 'M300_0', status: '作业中' },
  { name: 'M3TD', status: '空闲中' },
]

const topEvents = [
  { name: '人员检测', value: 2077, level: 96, tone: 'rainbow' },
  { name: '道路裂缝', value: 340, level: 58, tone: 'amber' },
  { name: '水面漂浮物', value: 261, level: 48, tone: 'blue' },
  { name: '车辆违停', value: 80, level: 30, tone: 'amber' },
  { name: '排水口检测', value: 34, level: 18, tone: 'blue' },
]

const inspectionStats = [
  { label: '总架次', value: '581', unit: '次', icon: '✣' },
  { label: '任务数', value: '3,403', unit: '个', icon: '▤' },
  { label: '事件数', value: '180', unit: '个', icon: '▥' },
  { label: '总里程', value: '9,902', unit: 'km', icon: '▰' },
  { label: '照片数', value: '9,226', unit: '张', icon: '◈' },
  { label: '视频数', value: '598', unit: '段', icon: '▶' },
]

const statusStats = [
  { label: '总时长', value: '499,641', unit: 'min', icon: '◷' },
  { label: '已完成', value: '346', unit: '项', icon: '✓' },
  { label: '已失效', value: '12', unit: '项', icon: '×' },
]

const events = [
  { title: '园区安全巡检作业 A2', type: '人员检测', time: '2026-7-10 13:24:34', color: 'cyan' },
  { title: '南丰镇区夜航复核 B1', type: '人员检测', time: '2026-7-10 13:24:34', color: 'violet' },
  { title: '高压廊道边界巡检 C3', type: '人员检测', time: '2026-7-10 13:24:34', color: 'lime' },
]
</script>

<template>
  <section class="inspection-dashboard">
    <div class="dashboard-map" aria-hidden="true">
      <span class="map-grid"></span>
      <span class="map-orbit orbit-a"></span>
      <span class="map-orbit orbit-b"></span>
      <span class="map-route route-a"></span>
      <span class="map-route route-b"></span>
      <span class="map-point point-a">机场 A</span>
      <span class="map-point point-b">机场 B</span>
      <span class="map-point point-c">事件点</span>
    </div>

    <div class="dashboard-columns">
      <div class="dashboard-left">
        <article class="command-panel fleet-command-panel">
          <div class="command-title"><span></span>机场统计</div>
          <div class="fleet-stat-line">
            <div class="fleet-radar">⌂</div>
            <div v-for="item in airportStats" :key="item.label" class="fleet-stat-item" :class="item.tone">
              <i>{{ item.icon }}</i>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
          <div class="asset-card-row airport-row">
            <div v-for="airport in airports" :key="airport.name" class="asset-card airport-card">
              <div class="airport-icon"><span></span></div>
              <em>{{ airport.status }}</em>
              <strong>{{ airport.name }}</strong>
            </div>
          </div>
        </article>

        <article class="command-panel fleet-command-panel">
          <div class="command-title"><span></span>无人机统计</div>
          <div class="fleet-stat-line">
            <div class="fleet-radar">✣</div>
            <div v-for="item in droneStats" :key="item.label" class="fleet-stat-item" :class="item.tone">
              <i>{{ item.icon }}</i>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
            </div>
          </div>
          <div class="asset-card-row drone-row">
            <div v-for="drone in drones" :key="drone.name" class="asset-card drone-card">
              <div class="uav-icon"><span></span></div>
              <em>{{ drone.status }}</em>
              <strong>{{ drone.name }}</strong>
            </div>
          </div>
        </article>

        <article class="command-panel top-event-panel">
          <div class="command-title"><span></span>TOP5事件总计</div>
          <div v-for="event in topEvents" :key="event.name" class="equalizer-row">
            <b>{{ event.name }}</b>
            <div class="equalizer" :class="event.tone" :style="{ '--level': `${event.level}%` }">
              <i v-for="bar in 34" :key="bar"></i>
            </div>
            <strong>{{ event.value }}</strong>
          </div>
        </article>
      </div>

      <div class="dashboard-center" aria-label="低空巡检地图展示区"></div>

      <div class="dashboard-right">
        <article class="command-panel inspection-stat-panel">
          <div class="command-title"><span></span>巡检统计</div>
          <div class="date-filter"><span>开始日期</span><span>--</span><span>结束日期</span></div>
          <div class="inspection-stat-grid">
            <div v-for="item in inspectionStats" :key="item.label" class="inspection-stat-card">
              <i>{{ item.icon }}</i>
              <strong>{{ item.value }}<em>{{ item.unit }}</em></strong>
              <small>{{ item.label }}</small>
            </div>
          </div>
          <div class="status-summary">
            <div v-for="item in statusStats" :key="item.label">
              <i>{{ item.icon }}</i>
              <small>{{ item.label }}</small>
              <strong>{{ item.value }}</strong>
              <em>{{ item.unit }}</em>
            </div>
          </div>
        </article>

        <article class="command-panel event-panel">
          <div class="command-title"><span></span>巡检事件</div>
          <div class="event-stack">
            <div v-for="event in events" :key="event.title" class="inspection-event-card">
              <div class="event-image" :class="event.color">
                <span></span>
              </div>
              <div class="event-info">
                <div class="event-head"><strong>{{ event.title }}</strong><em>未下载</em></div>
                <p>事件类型：{{ event.type }}</p>
                <time>时间：{{ event.time }}</time>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>

    <div class="screen-switch" aria-label="巡检页面切换">
      <RouterLink to="/" class="active">巡检大屏</RouterLink>
      <RouterLink to="/inspection-monitor">巡检监控</RouterLink>
    </div>
  </section>
</template>
