<script setup lang="ts">
import { computed, ref } from 'vue'

type DeviceTab = 'drones' | 'compute'
type DeviceTone = 'cyan' | 'violet' | 'lime' | 'amber'
type DeviceStatus = 'online' | 'idle' | 'offline' | 'warning'

const activeTab = ref<DeviceTab>('drones')

const tabs: Array<{ key: DeviceTab; label: string; signal: string }> = [
  { key: 'drones', label: '无人机管理', signal: '飞控链路 · 固件版本 · 机队状态' },
  { key: 'compute', label: '算力设备管理', signal: '边缘推理 · 算法载荷 · 节点健康' },
]

const activeSignal = computed(() => tabs.find((tab) => tab.key === activeTab.value)?.signal ?? tabs[0].signal)

const droneStats = [
  { label: '无人机总数', value: '42', unit: '架', tone: 'cyan' },
  { label: '在线设备', value: '38', unit: '架', tone: 'lime' },
  { label: '巡检中', value: '11', unit: '架', tone: 'violet' },
  { label: '需维护', value: '04', unit: '架', tone: 'amber' },
]

const computeStats = [
  { label: '算力节点', value: '18', unit: '台', tone: 'cyan' },
  { label: '推理在线', value: '15', unit: '台', tone: 'lime' },
  { label: 'GPU负载', value: '72', unit: '%', tone: 'violet' },
  { label: '异常节点', value: '02', unit: '台', tone: 'amber' },
]

const drones: Array<{
  index: string
  name: string
  serial: string
  firmware: string
  status: DeviceStatus
  statusText: string
  tone: DeviceTone
  photo: string
}> = [
  { index: 'UAV-001', name: 'Matrice M300 RTK', serial: 'SN-M300-7A92C1', firmware: 'v07.01.0021', status: 'online', statusText: '在线巡检', tone: 'cyan', photo: 'drone-a' },
  { index: 'UAV-002', name: 'Mavic 3T 热成像', serial: 'SN-M3T-40F8D2', firmware: 'v05.03.0110', status: 'idle', statusText: '待命', tone: 'lime', photo: 'drone-b' },
  { index: 'UAV-003', name: 'Matrice 4D 城巡版', serial: 'SN-M4D-AE2019', firmware: 'v02.09.0048', status: 'warning', statusText: '电池维护', tone: 'amber', photo: 'drone-c' },
  { index: 'UAV-004', name: 'M30T 机巢联动', serial: 'SN-M30T-91BC33', firmware: 'v06.02.0180', status: 'online', statusText: '航线执行', tone: 'violet', photo: 'drone-d' },
  { index: 'UAV-005', name: 'M4T 单兵巡查', serial: 'SN-M4T-64DE88', firmware: 'v04.11.0006', status: 'offline', statusText: '离线', tone: 'amber', photo: 'drone-e' },
  { index: 'UAV-006', name: '巡检轻载无人机', serial: 'SN-LITE-2876FA', firmware: 'v03.08.0132', status: 'idle', statusText: '充电中', tone: 'lime', photo: 'drone-f' },
]

const computeDevices: Array<{
  index: string
  name: string
  serial: string
  firmware: string
  status: DeviceStatus
  statusText: string
  tone: DeviceTone
  photo: string
}> = [
  { index: 'EDGE-001', name: 'Jetson Orin 机场边缘盒', serial: 'SN-ORIN-82AF10', firmware: 'edgeOS 3.8.4', status: 'online', statusText: '推理在线', tone: 'cyan', photo: 'compute-a' },
  { index: 'EDGE-002', name: '低空视频解析节点', serial: 'SN-VPU-5402BD', firmware: 'visionOS 2.6.1', status: 'online', statusText: '流处理', tone: 'violet', photo: 'compute-b' },
  { index: 'EDGE-003', name: '热成像算法盒', serial: 'SN-THERM-73CD19', firmware: 'thermal 1.9.7', status: 'idle', statusText: '待命', tone: 'lime', photo: 'compute-c' },
  { index: 'EDGE-004', name: '河道巡检推理盒', serial: 'SN-RIVER-30DA55', firmware: 'edgeOS 3.7.9', status: 'warning', statusText: '模型待更新', tone: 'amber', photo: 'compute-d' },
  { index: 'EDGE-005', name: '工地识别 GPU 节点', serial: 'SN-GPU-9E134A', firmware: 'cuda-node 12.4', status: 'online', statusText: '高负载', tone: 'cyan', photo: 'compute-e' },
  { index: 'EDGE-006', name: '备份算力节点', serial: 'SN-BACKUP-5F6201', firmware: 'edgeOS 3.6.2', status: 'offline', statusText: '离线', tone: 'amber', photo: 'compute-f' },
]

const currentStats = computed(() => (activeTab.value === 'drones' ? droneStats : computeStats))
const currentDevices = computed(() => (activeTab.value === 'drones' ? drones : computeDevices))
const queryLabel = computed(() => (activeTab.value === 'drones' ? '无人机名称' : '算力设备名称'))
const queryPlaceholder = computed(() => (activeTab.value === 'drones' ? '请输入无人机名称或序列号' : '请输入算力设备名称或序列号'))
</script>

<template>
  <section class="device-console" :style="{ '--device-accent': '#00B7FF' }">
    <div class="device-tabs-panel">
      <div>
        <p class="system-label">device asset center</p>
        <h2>设备管理</h2>
      </div>
      <div class="device-tabs" aria-label="设备管理子页面">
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

    <div class="device-filter-panel">
      <div class="device-filter-field">
        <label for="deviceQuery">{{ queryLabel }}</label>
        <input id="deviceQuery" type="text" :placeholder="queryPlaceholder" />
      </div>
      <div class="device-actions">
        <button type="button" class="scan">⌕ 查询</button>
        <button type="button" class="reset">↻ 重置</button>
        <button type="button" class="create">＋ 新增</button>
      </div>
    </div>

    <div class="device-stat-strip">
      <article v-for="stat in currentStats" :key="stat.label" :class="stat.tone">
        <small>{{ stat.label }}</small>
        <strong>{{ stat.value }}<em>{{ stat.unit }}</em></strong>
      </article>
    </div>

    <div class="device-card-panel">
      <div class="device-card-grid">
        <article v-for="device in currentDevices" :key="device.serial" class="asset-device-card" :class="[device.tone, device.status]">
          <div class="device-photo" :class="device.photo">
            <span class="device-photo-grid"></span>
            <span class="device-photo-glyph" aria-hidden="true"></span>
            <em>{{ device.index }}</em>
          </div>

          <div class="device-card-copy">
            <header>
              <div>
                <small>序号 / {{ device.index }}</small>
                <strong>{{ device.name }}</strong>
              </div>
              <span class="device-state-pill" :class="device.status">{{ device.statusText }}</span>
            </header>

            <dl>
              <div><dt>设备名称:</dt><dd>{{ device.name }}</dd></div>
              <div><dt>序列号:</dt><dd>{{ device.serial }}</dd></div>
              <div><dt>固件版本:</dt><dd>{{ device.firmware }}</dd></div>
              <div><dt>设备状态:</dt><dd>{{ device.statusText }}</dd></div>
            </dl>

            <footer class="device-card-actions" aria-label="设备操作">
              <button type="button" title="分享">↗ 分享</button>
              <button type="button" title="编辑">✎ 编辑</button>
              <button type="button" title="详情">◉ 详情</button>
              <button type="button" title="删除"><span class="delete-glyph" aria-hidden="true"></span> 删除</button>
            </footer>
          </div>
        </article>
      </div>

      <footer class="device-pagination">
        <span>共 {{ activeTab === 'drones' ? 42 : 18 }} 条</span>
        <select aria-label="设备每页条数"><option>6条/页</option></select>
        <button type="button" disabled>‹</button>
        <button type="button" class="active">1</button>
        <button type="button">2</button>
        <button type="button">3</button>
        <button type="button">›</button>
        <span>前往</span>
        <input type="text" value="1" aria-label="设备页码" />
        <span>页</span>
      </footer>
    </div>
  </section>
</template>
