<script setup lang="ts">
const areaStats = [
  { name: '未知', value: 775, color: '#2476e8' },
  { name: '凤凰街道', value: 93, color: '#9b82ff' },
  { name: '良庆镇', value: 7, color: '#ffd43d' },
  { name: '芦溪镇', value: 6, color: '#b6e864' },
  { name: '石板滩街道', value: 3, color: '#ffb000' },
]

const eventStats = [
  { name: '车辆人员识别', value: 822, level: 93 },
  { name: '人员检测', value: 36, level: 32 },
  { name: '违停车辆', value: 25, level: 24 },
  { name: '未定义', value: 1, level: 5 },
]

const mapMarkers = [
  { x: 45, y: 7, type: 'red' },
  { x: 47, y: 18, type: 'red' },
  { x: 49, y: 29, type: 'red' },
  { x: 51, y: 40, type: 'red' },
  { x: 52, y: 48, type: 'red' },
  { x: 54, y: 62, type: 'blue' },
  { x: 58, y: 80, type: 'red' },
  { x: 63, y: 72, type: 'red' },
  { x: 66, y: 75, type: 'red' },
  { x: 64, y: 82, type: 'blue' },
]

const events = [
  { title: 'M4T单兵测试1', status: '已下发', image: 'street', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:45' },
  { title: 'M4T单兵测试1', status: '已下发', image: 'gate', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:33' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'roof', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:22' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'car', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:16' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'car', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:13' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'car', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:10' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'car', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:07' },
  { title: 'M4T单兵测试1', status: '未下发', image: 'car', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:34:04' },
  { title: '园区违停复核', status: '已下发', image: 'street', event: '违停车辆', device: 'M4T单兵测试', time: '2026-01-13 15:33:58' },
  { title: '人员聚集巡查', status: '未下发', image: 'gate', event: '人员检测', device: 'M4T单兵测试', time: '2026-01-13 15:33:51' },
  { title: '道路边界告警', status: '未下发', image: 'roof', event: '车辆人员识别', device: 'M4T单兵测试', time: '2026-01-13 15:33:44' },
  { title: '车道占用检测', status: '已下发', image: 'car', event: '违停车辆', device: 'M4T单兵测试', time: '2026-01-13 15:33:39' },
]
</script>

<template>
  <section class="event-console" :style="{ '--module-accent': '#FFB000' }">
    <div class="event-overview-grid">
      <article class="event-stat-panel area-panel">
        <h2><span></span>按事件区域统计</h2>
        <div class="area-chart-wrap">
          <div class="donut-chart"><strong>总数</strong><b>884</b></div>
          <div class="area-legend">
            <div v-for="item in areaStats" :key="item.name" :style="{ '--item-color': item.color }">
              <span></span><small>{{ item.name }}</small><strong>{{ item.value }}</strong>
            </div>
          </div>
        </div>
      </article>

      <article class="event-stat-panel type-panel">
        <h2><span></span>事件统计</h2>
        <div class="event-type-list">
          <div v-for="item in eventStats" :key="item.name" class="event-type-row" :style="{ '--level': `${item.level}%` }">
            <div><b>{{ item.name }}</b><strong>{{ item.value }}</strong></div>
            <i></i>
          </div>
        </div>
      </article>

      <article class="event-map-panel">
        <div class="event-map-bg">
          <span class="event-road road-a"></span>
          <span class="event-road road-b"></span>
          <span class="event-road road-c"></span>
          <button
            v-for="(marker, index) in mapMarkers"
            :key="index"
            type="button"
            class="event-map-marker"
            :class="marker.type"
            :style="{ left: `${marker.x}%`, top: `${marker.y}%` }"
          >
            ▧
          </button>
        </div>
      </article>
    </div>

    <div class="event-list-panel">
      <header class="event-list-head">
        <h2><span></span>巡检事件</h2>
        <div class="event-filter-bar">
          <div><input type="text" placeholder="请输入事件名称" /><button type="button">⌕</button></div>
          <select><option>请选择事件状态</option></select>
          <select><option>请选择事件类型</option></select>
          <div class="date-range"><span>▣</span><input type="text" placeholder="开始日期" /><b>至</b><input type="text" placeholder="结束日期" /></div>
        </div>
      </header>

      <div class="event-card-grid">
        <article v-for="event in events" :key="`${event.title}-${event.time}`" class="event-record-card">
          <div class="event-thumb" :class="event.image">
            <span class="dispatch-tag" :class="{ sent: event.status === '已下发' }">{{ event.status }}</span>
            <i></i>
          </div>
          <div class="event-card-copy">
            <strong>{{ event.title }}</strong>
            <p><b>事件：</b>{{ event.event }}</p>
            <p><b>设备：</b>{{ event.device }}</p>
            <p><b>时间：</b>{{ event.time }}</p>
            <button type="button">删除</button>
          </div>
        </article>
      </div>

      <footer class="event-pagination">
        <span>共 750 条</span>
        <select><option>10条/页</option></select>
        <button type="button">‹</button>
        <button type="button" class="active">1</button>
        <button type="button">2</button>
        <button type="button">3</button>
        <button type="button">4</button>
        <button type="button">5</button>
        <button type="button">6</button>
        <button type="button">···</button>
        <button type="button">94</button>
        <button type="button">›</button>
        <span>前往</span>
        <input type="text" value="1" aria-label="页码" />
        <span>页</span>
      </footer>
    </div>
  </section>
</template>
