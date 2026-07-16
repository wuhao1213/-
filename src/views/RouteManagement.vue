<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref } from 'vue'

declare global {
  interface Window {
    BMapGL?: any
    __initBaiduMap?: () => void
  }
}

const BAIDU_MAP_AK = import.meta.env.VITE_BAIDU_MAP_AK
const mapContainer = ref<HTMLElement | null>(null)
const mapStatus = ref(BAIDU_MAP_AK ? '正在加载百度地图' : '未配置百度地图 AK，已显示离线航线底图')
const selectedWaypointId = ref(1)
const mapReady = ref(false)
const mapLoadFailed = ref(!BAIDU_MAP_AK)
let mapInstance: any
let routePolyline: any
let returnPolyline: any
let waypointMarkers: any[] = []

const waypoints = [
  { id: 1, name: '参考飞行点', lng: 113.2511, lat: 23.1770, altitude: 100, speed: 8, action: '云台俯仰角 -85°' },
  { id: 2, name: '航点2', lng: 113.2520, lat: 23.1783, altitude: 180, speed: 8, action: '全景拍照' },
  { id: 3, name: '航点3', lng: 113.2531, lat: 23.1792, altitude: 180, speed: 8, action: '车辆人员识别' },
  { id: 4, name: '航点4', lng: 113.2545, lat: 23.1789, altitude: 180, speed: 8, action: '定点悬停 5s' },
  { id: 5, name: '航点5', lng: 113.2541, lat: 23.1778, altitude: 180, speed: 8, action: '偏航角 13°' },
  { id: 6, name: '航点6', lng: 113.2526, lat: 23.1773, altitude: 180, speed: 8, action: '热成像巡检' },
  { id: 7, name: '航点7', lng: 113.2518, lat: 23.1764, altitude: 180, speed: 8, action: '返航前复核' },
]

const routeStats = [
  { label: '航点数', value: '7' },
  { label: '飞行里程', value: '0.53km' },
  { label: '飞行时间', value: '1分3秒' },
]

const selectedWaypoint = computed(() => waypoints.find((waypoint) => waypoint.id === selectedWaypointId.value) ?? waypoints[0])

function loadBaiduMap() {
  if (!BAIDU_MAP_AK) return

  if (window.BMapGL) {
    initMap()
    return
  }

  window.__initBaiduMap = initMap
  const existingScript = document.querySelector<HTMLScriptElement>('script[data-baidu-map]')
  if (existingScript) return

  const script = document.createElement('script')
  script.dataset.baiduMap = 'true'
  script.src = `https://api.map.baidu.com/api?v=1.0&type=webgl&ak=${BAIDU_MAP_AK}&callback=__initBaiduMap`
  script.onerror = () => {
    mapLoadFailed.value = true
    mapStatus.value = '百度地图加载失败，已显示离线航线底图'
  }
  document.head.appendChild(script)
}

function initMap() {
  if (!mapContainer.value || !window.BMapGL) return

  const BMapGL = window.BMapGL
  const center = new BMapGL.Point(113.2526, 23.1778)
  mapInstance = new BMapGL.Map(mapContainer.value)
  mapInstance.centerAndZoom(center, 18)
  mapInstance.enableScrollWheelZoom(true)
  mapInstance.setTilt(56)
  mapInstance.setHeading(28)

  const path = waypoints.map((waypoint) => new BMapGL.Point(waypoint.lng, waypoint.lat))
  routePolyline = new BMapGL.Polyline(path, {
    strokeColor: '#55ffba',
    strokeWeight: 5,
    strokeOpacity: 0.92,
  })
  returnPolyline = new BMapGL.Polyline([path[path.length - 1], path[0]], {
    strokeColor: '#ffffff',
    strokeWeight: 2,
    strokeOpacity: 0.72,
    strokeStyle: 'dashed',
  })
  mapInstance.addOverlay(routePolyline)
  mapInstance.addOverlay(returnPolyline)

  waypointMarkers = waypoints.map((waypoint) => {
    const point = new BMapGL.Point(waypoint.lng, waypoint.lat)
    const marker = new BMapGL.Marker(point)
    marker.addEventListener('click', () => {
      selectedWaypointId.value = waypoint.id
    })
    mapInstance.addOverlay(marker)
    return marker
  })

  mapReady.value = true
  mapStatus.value = '百度地图已接入 · WebGL 航线绘制'
}

onMounted(async () => {
  await nextTick()
  loadBaiduMap()
})

onBeforeUnmount(() => {
  if (routePolyline && mapInstance) mapInstance.removeOverlay(routePolyline)
  if (returnPolyline && mapInstance) mapInstance.removeOverlay(returnPolyline)
  waypointMarkers.forEach((marker) => mapInstance?.removeOverlay(marker))
  if (window.__initBaiduMap === initMap) delete window.__initBaiduMap
})
</script>

<template>
  <section class="route-workbench">
    <aside class="route-side route-left-panel">
      <div class="preview-feed">
        <div class="preview-scene">
          <span class="preview-road"></span>
          <span class="preview-block b1"></span>
          <span class="preview-block b2"></span>
        </div>
        <div class="preview-telemetry">
          <span>方向：13°</span>
          <span>俯仰角：-85°</span>
          <span>视高：160.3米</span>
        </div>
      </div>

      <div class="route-panel-section">
        <div class="route-panel-title"><strong>航线设置</strong><span>⌃</span></div>
        <div class="route-stat-grid">
          <div v-for="stat in routeStats" :key="stat.label">
            <small>{{ stat.label }}</small>
            <strong>{{ stat.value }}</strong>
          </div>
        </div>
      </div>

      <div class="route-panel-section compact">
        <label class="route-field-label">参考起飞点</label>
        <button type="button" class="route-select muted">选择机场：<span>机场列表⌄</span></button>
        <button type="button" class="route-pin">⌖ 重设飞行点</button>
      </div>

      <div class="route-panel-section compact">
        <label class="route-field-label">航线高度模式</label>
        <div class="segmented-control">
          <button type="button" class="active">绝对海拔高度</button>
          <button type="button">相对起飞高度</button>
          <button type="button">相对地形高度</button>
        </div>
      </div>

      <div class="route-slider-stack">
        <div class="route-slider-row">
          <div><span>起飞高度</span><b>100 m</b></div>
          <input type="range" min="50" max="220" value="100" />
        </div>
        <div class="route-slider-row">
          <div><span>返航高度</span><b>100 m</b></div>
          <input type="range" min="50" max="220" value="100" />
        </div>
        <div class="route-slider-row">
          <div><span>全局飞行速度</span><b>8 m/s</b></div>
          <input type="range" min="1" max="15" value="8" />
        </div>
      </div>
    </aside>

    <main class="route-map-stage">
      <div ref="mapContainer" class="baidu-map-host" :class="{ ready: mapReady, failed: mapLoadFailed }"></div>
      <div class="offline-map-fallback" aria-hidden="true">
        <span class="satellite-grid"></span>
        <span class="satellite-road r1"></span>
        <span class="satellite-road r2"></span>
        <span class="satellite-road r3"></span>
      </div>

      <svg class="route-svg-overlay" viewBox="0 0 1000 640" preserveAspectRatio="none" aria-hidden="true">
        <polygon points="312,435 438,322 496,225 606,194 680,304 514,390" class="route-area" />
        <polyline points="312,435 438,322 496,225 606,194 680,304 514,390 392,378 312,435" class="route-line-main" />
        <polyline points="680,304 312,435" class="route-line-return" />
      </svg>

      <button
        v-for="(waypoint, index) in waypoints"
        :key="waypoint.id"
        type="button"
        class="waypoint-marker"
        :class="{ active: selectedWaypointId === waypoint.id, home: index === 0 }"
        :style="{
          left: `${[31, 44, 50, 61, 68, 51, 39][index]}%`,
          top: `${[67, 50, 35, 30, 47, 61, 59][index]}%`,
        }"
        @click="selectedWaypointId = waypoint.id"
      >
        <span>{{ index === 0 ? '⌂' : waypoint.id }}</span>
      </button>

      <div class="map-distance d1">100.00m</div>
      <div class="map-distance d2">109.28m</div>
      <div class="map-distance d3">118.05m</div>
      <div class="map-altitude a1">HAE:180.00<br />航点3</div>
      <div class="map-altitude a2">HAE:180.00<br />航点4</div>
      <div class="map-altitude a3">HAE:180.00<br />航点5</div>

      <div class="map-status-pill">{{ mapStatus }}</div>
      <div class="flight-instruments">
        <div class="speed-readout"><small>SPD m/s</small><strong>8.00</strong></div>
        <div class="compass"><span>N</span><i></i><b>13°</b></div>
        <div class="alt-readout"><small>ALT m</small><strong>100</strong></div>
      </div>

      <div class="map-tool-strip" aria-label="地图工具">
        <button type="button">⌖</button>
        <button type="button">⌂</button>
        <button type="button">▤</button>
        <button type="button" class="active">▧</button>
        <button type="button">⌕</button>
        <button type="button">＋</button>
        <button type="button">－</button>
      </div>
    </main>

    <aside class="route-side route-right-panel" :style="{ '--module-accent': '#7A5CFF' }">
      <div class="route-editor-header">
        <strong>测试任务</strong>
        <button type="button">✎</button>
        <button type="button" class="save">保存 ◎</button>
        <button type="button">×</button>
      </div>

      <div class="route-panel-section compact">
        <label class="route-field-label">当前航点：</label>
        <select v-model="selectedWaypointId" class="waypoint-select">
          <option v-for="waypoint in waypoints" :key="waypoint.id" :value="waypoint.id">{{ waypoint.name }}</option>
        </select>
      </div>

      <div class="route-panel-section compact">
        <label class="route-field-label">航点坐标</label>
        <div class="coordinate-grid">
          <span>经：{{ selectedWaypoint.lng.toFixed(6) }}</span>
          <span>纬：{{ selectedWaypoint.lat.toFixed(6) }}</span>
          <button type="button">✐</button>
        </div>
      </div>

      <div class="route-panel-section compact">
        <label class="route-field-label">航点算法</label>
        <div class="algorithm-field"><span>{{ selectedWaypoint.action }}</span><button type="button">⌘</button><button type="button">🗑</button></div>
      </div>

      <div class="route-slider-stack right-stack">
        <div class="route-slider-row">
          <div><span>高度</span><b>{{ selectedWaypoint.altitude }} m</b></div>
          <input type="range" min="60" max="240" :value="selectedWaypoint.altitude" />
        </div>
        <div class="route-slider-row">
          <div><span>飞行速度</span><b>{{ selectedWaypoint.speed }} m/s</b></div>
          <input type="range" min="1" max="15" :value="selectedWaypoint.speed" />
        </div>
      </div>

      <div class="route-panel-section waypoint-type-row">
        <label class="route-field-label">航点类型</label>
        <div class="radio-row"><span>● 到点停</span><span>● 到点不停</span></div>
      </div>

      <div class="route-panel-section action-list">
        <div class="route-panel-title"><strong>航点动作</strong><button type="button">＋ 添加动作</button></div>
        <div class="route-slider-row action-slider-row">
          <div><span>1. 云台俯仰角</span><b>-85 °</b></div>
          <input type="range" min="-90" max="30" value="-85" />
        </div>
        <div class="route-slider-row action-slider-row">
          <div><span>2. 偏航角</span><b>13 °</b></div>
          <input type="range" min="-180" max="180" value="13" />
        </div>
        <div class="action-row photo-action-row"><span>3. 全景拍照</span><button type="button">🗑</button></div>
      </div>
    </aside>
  </section>
</template>
