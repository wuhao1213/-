<script setup lang="ts">
const flightStats = [
  { label: '记录总数', value: '70' },
  { label: '成功飞行', value: '49' },
  { label: '异常记录', value: '21' },
  { label: '媒体文件', value: '184' },
]

const flights = [
  { name: '徐杰测试', time: '2026-01-15 16:03:14', ok: true, target: '安合众道', media: 8, distance: '501米', duration: '7分45秒', variant: 'green' },
  { name: '倾斜摄影3', time: '2026-01-14 17:28:37', ok: true, target: '安合众道', media: 46, distance: '1477米', duration: '7分16秒', variant: 'scan' },
  { name: '安合102', time: '2026-01-14 16:30:02', ok: true, target: '安合众道', media: 8, distance: '502米', duration: '7分41秒', variant: 'green' },
  { name: '测试任务', time: '2026-01-14 16:20:50', ok: false, target: '安合众道', media: 1, distance: '373米', duration: '1分5秒', variant: 'blue' },
  { name: 'M4T单兵测试1', time: '2026-01-13 15:30:48', ok: true, target: 'M4T单兵测试', media: 46, distance: '0米', duration: '0秒', variant: 'sand' },
  { name: '测试任务', time: '2026-01-12 14:52:42', ok: false, target: '安合众道', media: 1, distance: '677米', duration: '1分53秒', variant: 'green' },
  { name: '飞行测试11', time: '2026-01-12 13:53:35', ok: false, target: '日职天台山校区', media: 1, distance: '31米', duration: '1分35秒', variant: 'field' },
  { name: 'M4T单兵测试1', time: '2026-01-08 15:04:34', ok: true, target: 'M4T单兵测试', media: 0, distance: '0米', duration: '0秒', variant: 'sand' },
  { name: '抽烟测试1', time: '2026-01-08 12:25:27', ok: false, target: '日职天台山校区', media: 1, distance: '422米', duration: '13分7秒', variant: 'campus' },
  { name: '抽烟测试1', time: '2026-01-08 11:26:10', ok: true, target: '日职天台山校区', media: 2, distance: '1018米', duration: '4分46秒', variant: 'campus' },
]
</script>

<template>
  <section class="flight-console" :style="{ '--module-accent': '#2EFFA3' }">
    <div class="flight-filter-panel">
      <div class="flight-filter-field">
        <label>机场名称</label>
        <input type="text" placeholder="请输入机场名称" />
      </div>
      <div class="flight-filter-field">
        <label>组织</label>
        <select><option>请选择组织</option></select>
      </div>
      <div class="flight-filter-actions">
        <button type="button" class="scan">⌕ 搜索</button>
        <button type="button" class="reset">↻ 重置</button>
      </div>
    </div>

    <div class="flight-stat-strip">
      <article v-for="stat in flightStats" :key="stat.label">
        <small>{{ stat.label }}</small>
        <strong>{{ stat.value }}</strong>
      </article>
    </div>

    <div class="flight-record-panel">
      <div class="flight-record-grid">
        <article v-for="flight in flights" :key="`${flight.name}-${flight.time}`" class="flight-record-card" :class="{ failed: !flight.ok }">
          <header>
            <strong>✥ {{ flight.name }}</strong>
            <time>{{ flight.time }} <span :class="flight.ok ? 'ok' : 'bad'">{{ flight.ok ? '✓' : 'ⓘ' }}</span></time>
          </header>

          <div class="flight-thumb" :class="flight.variant">
            <span class="route-trace"></span>
            <span class="media-corner">⌖</span>
            <button type="button" aria-label="删除记录"><span class="delete-glyph" aria-hidden="true"></span></button>
          </div>

          <div class="flight-metrics">
            <div><small>执行对象</small><b>{{ flight.target }}</b></div>
            <div><small>媒体数量</small><b>{{ flight.media }}</b></div>
            <div><small>任务总里程</small><b>{{ flight.distance }}</b></div>
            <div><small>任务总耗时</small><b>{{ flight.duration }}</b></div>
          </div>
        </article>
      </div>

      <footer class="flight-pagination">
        <span>共 70 条</span>
        <select><option>10条/页</option></select>
        <button type="button">‹</button>
        <button type="button">1</button>
        <button type="button" class="active">2</button>
        <button type="button">3</button>
        <button type="button">4</button>
        <button type="button">5</button>
        <button type="button">6</button>
        <button type="button">7</button>
        <button type="button">›</button>
        <span>前往</span>
        <input type="text" value="2" aria-label="页码" />
        <span>页</span>
      </footer>
    </div>
  </section>
</template>
