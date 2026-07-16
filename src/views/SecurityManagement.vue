<script setup lang="ts">
import { computed, ref } from 'vue'

type SecurityTab = 'users' | 'logs' | 'network'
type SecurityTone = 'cyan' | 'violet' | 'lime' | 'amber'

const activeTab = ref<SecurityTab>('users')

const tabs: Array<{ key: SecurityTab; label: string; signal: string }> = [
  { key: 'users', label: '用户管理', signal: '账号权限 · 通讯录 · 责任域' },
  { key: 'logs', label: '日志记录', signal: '操作审计 · 访问路径 · 时间戳' },
  { key: 'network', label: '网络安全', signal: '准入IP · 放行策略 · 边界防护' },
]

const activeSignal = computed(() => tabs.find((tab) => tab.key === activeTab.value)?.signal ?? tabs[0].signal)

const userStats = [
  { label: '用户总数', value: '12', unit: '人', tone: 'cyan' },
  { label: '管理员', value: '03', unit: '人', tone: 'violet' },
  { label: '在线账号', value: '08', unit: '个', tone: 'lime' },
  { label: '待复核', value: '01', unit: '项', tone: 'amber' },
]

const networkStats = [
  { label: '准入策略', value: '16', unit: '条', tone: 'cyan' },
  { label: '已放行', value: '11', unit: '条', tone: 'lime' },
  { label: '阻断中', value: '05', unit: '条', tone: 'amber' },
  { label: '今日拦截', value: '27', unit: '次', tone: 'violet' },
]

const logStats = [
  { label: '日志总数', value: '864', tone: 'hot' },
  { label: '今日访问', value: '128', tone: 'cyan' },
  { label: '敏感操作', value: '19', tone: 'danger' },
  { label: '异常来源', value: '04', tone: 'violet' },
]

const users: Array<{
  account: string
  password: string
  role: string
  phone: string
  address: string
  email: string
  tone: SecurityTone
  status: string
}> = [
  { account: 'uav_admin', password: '••••••••••', role: '超级管理员', phone: '138****9021', address: '低空指挥中心 A 区', email: 'admin@skygrid.cn', tone: 'cyan', status: '在线' },
  { account: 'route_planner', password: '••••••••', role: '航线规划员', phone: '186****2307', address: '航线调度席位', email: 'planner@skygrid.cn', tone: 'violet', status: '已授权' },
  { account: 'event_reviewer', password: '••••••••', role: '事件复核员', phone: '139****7724', address: 'AI 复核中心', email: 'review@skygrid.cn', tone: 'lime', status: '值守中' },
  { account: 'fleet_operator', password: '••••••••', role: '机队操作员', phone: '177****8103', address: '无人机机巢运维组', email: 'fleet@skygrid.cn', tone: 'amber', status: '在线' },
  { account: 'security_audit', password: '••••••••••', role: '安全审计', phone: '159****1135', address: '安全管理室', email: 'audit@skygrid.cn', tone: 'cyan', status: '巡检中' },
  { account: 'guest_viewer', password: '••••••', role: '只读访客', phone: '131****6620', address: '临时会商席', email: 'guest@skygrid.cn', tone: 'violet', status: '限权' },
]

const networkPolicies: Array<{
  ip: string
  remark: string
  allowed: boolean
  scope: string
  tone: SecurityTone
}> = [
  { ip: '10.24.18.0/24', remark: '低空指挥内网准入，允许访问任务、航线与事件接口。', allowed: true, scope: '指挥中心', tone: 'cyan' },
  { ip: '172.16.45.18', remark: '机巢边缘盒遥测上报专用地址，限制写入链路。', allowed: true, scope: '边缘设备', tone: 'lime' },
  { ip: '192.168.8.0/24', remark: '巡检现场临时调试网段，仅开放监控画面访问。', allowed: true, scope: '现场作业', tone: 'violet' },
  { ip: '203.0.113.44', remark: '多次触发异常登录，已加入黑名单并保留审计证据。', allowed: false, scope: '外部来源', tone: 'amber' },
  { ip: '198.51.100.72', remark: '未登记公网访问请求，阻断算法管理和设备管理入口。', allowed: false, scope: '外部来源', tone: 'amber' },
  { ip: '10.88.7.12', remark: '算法训练节点，允许拉取事件样本和模型版本。', allowed: true, scope: '算法集群', tone: 'cyan' },
]

const logs = [
  { user: 'uav_admin', ip: '10.24.18.21', path: '/security/users/create', time: '2026-07-14 09:42:18', level: 'sensitive' },
  { user: 'route_planner', ip: '10.24.18.33', path: '/routes/save', time: '2026-07-14 09:38:04', level: 'normal' },
  { user: 'event_reviewer', ip: '10.24.18.45', path: '/events/dispatch', time: '2026-07-14 09:31:52', level: 'normal' },
  { user: 'security_audit', ip: '10.24.18.19', path: '/security/network/block', time: '2026-07-14 09:26:11', level: 'sensitive' },
  { user: 'guest_viewer', ip: '192.168.8.41', path: '/flights/detail', time: '2026-07-14 09:18:37', level: 'readonly' },
  { user: 'fleet_operator', ip: '172.16.45.18', path: '/devices/heartbeat', time: '2026-07-14 09:12:45', level: 'normal' },
  { user: 'unknown', ip: '203.0.113.44', path: '/login', time: '2026-07-14 08:58:09', level: 'blocked' },
  { user: 'uav_admin', ip: '10.24.18.21', path: '/algorithms/update-threshold', time: '2026-07-14 08:46:33', level: 'sensitive' },
]

const levelText = {
  normal: '正常',
  sensitive: '敏感操作',
  readonly: '只读访问',
  blocked: '已阻断',
}
</script>

<template>
  <section class="security-console" :style="{ '--security-accent': '#FF5C5C' }">
    <div class="security-tabs-panel">
      <div>
        <p class="system-label">security command center</p>
        <h2>安全管理</h2>
      </div>
      <div class="security-tabs" aria-label="安全管理子页面">
        <button
          v-for="tab in tabs"
          :key="tab.key"
          type="button"
          :class="{ active: activeTab === tab.key }"
          @click="activeTab = tab.key"
        >
          {{ tab.label }}
        </button>
      </div>
      <span>{{ activeSignal }}</span>
    </div>

    <template v-if="activeTab === 'users'">
      <div class="security-filter-panel">
        <div class="security-filter-field">
          <label for="securityUser">用户账号</label>
          <input id="securityUser" type="text" placeholder="请输入用户账号" />
        </div>
        <div class="security-actions">
          <button type="button" class="scan">⌕ 查询</button>
          <button type="button" class="create">＋ 新增</button>
          <button type="button" class="delete">▥ 删除</button>
        </div>
      </div>

      <div class="security-stat-strip">
        <article v-for="stat in userStats" :key="stat.label" :class="stat.tone">
          <small>{{ stat.label }}</small>
          <strong>{{ stat.value }}<em>{{ stat.unit }}</em></strong>
        </article>
      </div>

      <div class="security-card-panel">
        <div class="security-card-grid">
          <article v-for="user in users" :key="user.account" class="security-card" :class="user.tone">
            <header>
              <div class="security-title-lockup">
                <span class="security-chip" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                <strong>{{ user.account }}</strong>
              </div>
              <div class="security-card-tools" aria-label="用户操作">
                <button type="button" title="编辑用户">✎</button>
                <button type="button" title="删除用户"><span class="delete-glyph" aria-hidden="true"></span></button>
              </div>
            </header>
            <dl>
              <div><dt>密码:</dt><dd>{{ user.password }}</dd></div>
              <div><dt>权限:</dt><dd>{{ user.role }}</dd></div>
              <div><dt>电话:</dt><dd>{{ user.phone }}</dd></div>
              <div><dt>地址:</dt><dd>{{ user.address }}</dd></div>
              <div><dt>邮箱:</dt><dd>{{ user.email }}</dd></div>
            </dl>
            <footer><span>{{ user.status }}</span><i></i></footer>
          </article>
        </div>
        <footer class="security-pagination">
          <span>共 12 条</span>
          <select aria-label="用户每页条数"><option>6条/页</option></select>
          <button type="button" disabled>‹</button>
          <button type="button" class="active">1</button>
          <button type="button">2</button>
          <button type="button">›</button>
          <span>前往</span>
          <input type="text" value="1" aria-label="用户页码" />
          <span>页</span>
        </footer>
      </div>
    </template>

    <template v-else-if="activeTab === 'logs'">
      <div class="security-log-filter-panel">
        <div class="security-filter-field">
          <label for="logUser">操作用户</label>
          <input id="logUser" type="text" placeholder="请输入操作用户" />
        </div>
        <div class="security-filter-field">
          <label for="logIp">来源IP</label>
          <input id="logIp" type="text" placeholder="请输入来源IP" />
        </div>
        <div class="security-actions">
          <button type="button" class="scan">⌕ 查询</button>
          <button type="button" class="reset">↻ 重置</button>
        </div>
      </div>

      <div class="security-log-stat-strip">
        <article v-for="stat in logStats" :key="stat.label" :class="stat.tone">
          <small>{{ stat.label }}</small>
          <strong>{{ stat.value }}</strong>
        </article>
      </div>

      <div class="security-log-table-panel">
        <div class="security-table-shell">
          <table class="security-table">
            <thead>
              <tr>
                <th>操作用户</th>
                <th>来源IP</th>
                <th>访问路径</th>
                <th>时间戳</th>
                <th>审计状态</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="log in logs" :key="`${log.user}-${log.time}`" :class="{ alert: log.level === 'blocked' || log.level === 'sensitive' }">
                <td><strong>{{ log.user }}</strong></td>
                <td>{{ log.ip }}</td>
                <td><code>{{ log.path }}</code></td>
                <td>{{ log.time }}</td>
                <td><span class="security-status-pill" :class="log.level">{{ levelText[log.level as keyof typeof levelText] }}</span></td>
              </tr>
            </tbody>
          </table>
        </div>
        <footer class="security-pagination">
          <span>共 864 条</span>
          <select aria-label="日志每页条数"><option>8条/页</option></select>
          <button type="button">‹</button>
          <button type="button" class="active">1</button>
          <button type="button">2</button>
          <button type="button">3</button>
          <button type="button">···</button>
          <button type="button">108</button>
          <button type="button">›</button>
          <span>前往</span>
          <input type="text" value="1" aria-label="日志页码" />
          <span>页</span>
        </footer>
      </div>
    </template>

    <template v-else>
      <div class="security-filter-panel">
        <div class="security-filter-field">
          <label for="networkIp">准入IP</label>
          <input id="networkIp" type="text" placeholder="请输入准入IP或网段" />
        </div>
        <div class="security-actions">
          <button type="button" class="scan">⌕ 查询</button>
          <button type="button" class="create">＋ 新增</button>
          <button type="button" class="delete">▥ 删除</button>
        </div>
      </div>

      <div class="security-stat-strip">
        <article v-for="stat in networkStats" :key="stat.label" :class="stat.tone">
          <small>{{ stat.label }}</small>
          <strong>{{ stat.value }}<em>{{ stat.unit }}</em></strong>
        </article>
      </div>

      <div class="security-card-panel">
        <div class="security-card-grid">
          <article v-for="policy in networkPolicies" :key="policy.ip" class="security-card network" :class="policy.tone">
            <header>
              <div class="security-title-lockup">
                <span class="security-chip" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
                <strong>{{ policy.ip }}</strong>
              </div>
              <div class="security-card-tools" aria-label="网络策略操作">
                <button type="button" title="编辑策略">✎</button>
                <button type="button" title="删除策略"><span class="delete-glyph" aria-hidden="true"></span></button>
              </div>
            </header>
            <dl>
              <div><dt>准入IP:</dt><dd>{{ policy.ip }}</dd></div>
              <div><dt>策略域:</dt><dd>{{ policy.scope }}</dd></div>
              <div><dt>备注:</dt><dd>{{ policy.remark }}</dd></div>
              <div><dt>状态:</dt><dd><span class="network-state" :class="{ blocked: !policy.allowed }">{{ policy.allowed ? '放行' : '阻断' }}</span></dd></div>
            </dl>
            <footer><span>{{ policy.allowed ? 'allow' : 'deny' }}</span><i></i></footer>
          </article>
        </div>
        <footer class="security-pagination">
          <span>共 16 条</span>
          <select aria-label="策略每页条数"><option>6条/页</option></select>
          <button type="button" disabled>‹</button>
          <button type="button" class="active">1</button>
          <button type="button">2</button>
          <button type="button">3</button>
          <button type="button">›</button>
          <span>前往</span>
          <input type="text" value="1" aria-label="策略页码" />
          <span>页</span>
        </footer>
      </div>
    </template>
  </section>
</template>
