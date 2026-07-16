<script setup lang="ts">
const taskStats = [
  { label: '任务总数', value: '81', tone: 'hot' },
  { label: '今日执行', value: '12', tone: 'cyan' },
  { label: '执行失败', value: '06', tone: 'danger' },
  { label: '待执行', value: '18', tone: 'violet' },
]

const tasks = [
  { name: '111', mode: '立即执行', route: 'test20260127', target: '日职天台山···', time: '2026-01-27 16:11:10', status: 'failed', creator: 'youquhd', createdAt: '2026-01-27 16:11:10', reason: 'failed:code:314010,航线执行失败，请重启机场后重试' },
  { name: '安合办公楼', mode: '立即执行', route: '安合办公楼建模', target: '安合众道', time: '2026-01-23 17:04:18', status: 'done', creator: 'anhezho···', createdAt: '2026-01-23 17:04:18' },
  { name: '测试', mode: '立即执行', route: '乐搜测试航线', target: '乐搜开发机场', time: '2026-01-21 16:45:48', status: 'failed', creator: 'lesouhd', createdAt: '2026-01-21 16:45:48', reason: '机场离线，任务未下发' },
  { name: '乐搜测试', mode: '立即执行', route: '乐搜测试航线', target: '乐搜开发机场', time: '2026-01-21 16:42:20', status: 'failed', creator: 'lesouhd', createdAt: '2026-01-21 16:42:20', reason: '航点校验未通过' },
  { name: '安合倾斜摄影', mode: '立即执行', route: '安合倾斜摄影测试', target: '安合众道', time: '2026-01-20 15:39:07', status: 'done', creator: 'anhezho···', createdAt: '2026-01-20 15:39:07' },
  { name: '测试任务', mode: '立即执行', route: '徐杰的航线', target: '安合众道', time: '2026-01-20 15:36:08', status: 'failed', creator: 'jiaotong···', createdAt: '2026-01-20 15:36:08', reason: '航线执行失败' },
  { name: '徐杰测试', mode: '立即执行', route: '安合101', target: '安合众道', time: '2026-01-15 16:03:11', status: 'done', creator: 'lesouhd', createdAt: '2026-01-15 16:03:11' },
  { name: '安合102', mode: '立即执行', route: '安合101', target: '安合众道', time: '2026-01-14 16:29:57', status: 'pending', creator: 'anhezho···', createdAt: '2026-01-14 17:12:45' },
  { name: '安合102', mode: '立即执行', route: '安合101', target: '安合众道', time: '2026-01-14 16:29:57', status: 'done', creator: 'anhezho···', createdAt: '2026-01-14 16:29:57' },
  { name: '安合12', mode: '立即执行', route: '安合101', target: '安合众道', time: '2026-01-14 16:20:49', status: 'pending', creator: 'anhezho···', createdAt: '2026-01-14 16:27:03' },
]

const statusText = {
  done: '已完成',
  failed: '已失败',
  pending: '待执行',
}
</script>

<template>
  <section class="task-console" :style="{ '--module-accent': '#FF4FD8' }">
    <div class="task-filter-panel">
      <div class="task-filter-field wide">
        <label>任务名称</label>
        <input type="text" placeholder="请输入任务名称" />
      </div>
      <div class="task-filter-field">
        <label>组织</label>
        <select><option>请选择组织</option></select>
      </div>
      <div class="task-filter-field">
        <label>执行模式</label>
        <select><option>请选择执行模式</option><option>立即执行</option><option>定时执行</option></select>
      </div>
      <div class="task-actions">
        <button type="button" class="scan">⌕ 搜索</button>
        <button type="button" class="reset">↻ 重置</button>
        <button type="button" class="create">＋ 新增</button>
        <button type="button" class="delete">▥ 批量删除</button>
      </div>
    </div>

    <div class="task-stat-strip">
      <article v-for="stat in taskStats" :key="stat.label" :class="stat.tone">
        <small>{{ stat.label }}</small>
        <strong>{{ stat.value }}</strong>
      </article>
    </div>

    <div class="task-table-panel">
      <div class="task-table-shell">
        <table class="task-table">
          <thead>
            <tr>
              <th><input type="checkbox" aria-label="选择全部任务" /></th>
              <th>任务名称</th>
              <th>执行模式</th>
              <th>关联航线</th>
              <th>下发对象</th>
              <th>执行时间</th>
              <th>执行状态</th>
              <th>创建人</th>
              <th>创建时间</th>
              <th>操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="task in tasks" :key="`${task.name}-${task.createdAt}`" :class="{ alert: task.status === 'failed' }">
              <td><input type="checkbox" :aria-label="`选择${task.name}`" /></td>
              <td><strong>{{ task.name }}</strong></td>
              <td><span class="mode-pill">{{ task.mode }}</span></td>
              <td>{{ task.route }}</td>
              <td>{{ task.target }}</td>
              <td>{{ task.time }}</td>
              <td><span class="status-pill" :class="task.status">{{ statusText[task.status as keyof typeof statusText] }}</span></td>
              <td>{{ task.creator }}</td>
              <td>{{ task.createdAt }}</td>
              <td>
                <div class="task-row-actions">
                  <button type="button">▱ 复制</button>
                  <button type="button">◉ 详情</button>
                  <button v-if="task.reason" type="button" class="reason" :title="task.reason">● 原因</button>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <footer class="task-pagination">
        <span>共 81 条</span>
        <select><option>10条/页</option></select>
        <button type="button">‹</button>
        <button type="button" class="active">1</button>
        <button type="button">2</button>
        <button type="button">3</button>
        <button type="button">4</button>
        <button type="button">5</button>
        <button type="button">6</button>
        <button type="button">···</button>
        <button type="button">9</button>
        <button type="button">›</button>
        <span>前往</span>
        <input type="text" value="1" aria-label="页码" />
        <span>页</span>
      </footer>
    </div>
  </section>
</template>
