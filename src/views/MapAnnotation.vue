<script setup lang="ts">
const groups = [
  { name: '地图分组1', active: true, children: ['可飞行区域', '低空巡检航线', '机场保护圈'] },
  { name: '分组2', active: false, children: ['禁飞区', '临时管制区'] },
  { name: '河道巡检', active: false, children: ['河道边界', '漂浮物采样点'] },
]

const mapElements = [
  { label: '可飞行区域', color: '#22c985', active: true },
  { label: '禁飞区', color: '#ff4f6d', active: false },
  { label: '兴趣点', color: '#ffb000', active: false },
  { label: '巡检对象', color: '#7a5cff', active: false },
]

const mapLabels = [
  { text: 'B2栋', x: 43, y: 3 },
  { text: 'B5栋', x: 56, y: 9 },
  { text: 'B11栋', x: 60, y: 20 },
  { text: 'A4栋', x: 50, y: 39 },
  { text: 'A8栋', x: 52, y: 49 },
  { text: 'A12栋', x: 54, y: 62 },
  { text: '顺丰速运', x: 76, y: 46 },
  { text: '军警客房', x: 62, y: 55 },
  { text: '王者大楼', x: 42, y: 91 },
]

const poiMarkers = [
  { name: '汇米巴', x: 32, y: 12, tone: 'violet' },
  { name: '新佳宜便利店', x: 29, y: 23, tone: 'violet' },
  { name: '杨家冲', x: 34, y: 76, tone: 'amber' },
  { name: '青英公寓', x: 74, y: 66, tone: 'violet' },
  { name: '长沙总部基地D栋', x: 72, y: 74, tone: 'blue' },
]

const colorSwatches = ['#2f8cff', '#22c985', '#ffb000', '#b22cff', '#ff2525', '#1d1d1f']
</script>

<template>
  <section class="map-annotation-workbench">
    <aside class="map-annotation-left">
      <div class="map-annotation-actions">
        <button type="button" class="add">新增分组</button>
        <button type="button" class="import">GEO导入</button>
      </div>

      <div class="map-tree">
        <div v-for="group in groups" :key="group.name" class="map-tree-group" :class="{ active: group.active }">
          <button type="button" class="map-tree-title">
            <span>{{ group.active ? '⌄' : '›' }}</span>
            <strong>{{ group.name }}</strong>
          </button>
          <div v-if="group.active" class="map-tree-children">
            <button
              v-for="child in group.children"
              :key="child"
              type="button"
              :class="{ selected: child === '可飞行区域' }"
            >
              {{ child }}
            </button>
          </div>
        </div>
      </div>
    </aside>

    <main class="map-annotation-stage">
      <div class="annotation-map-bg" aria-hidden="true">
        <span class="annotation-grid"></span>
        <span class="annotation-road road-a"></span>
        <span class="annotation-road road-b"></span>
        <span class="annotation-road road-c"></span>
        <span class="annotation-road road-d"></span>
        <span class="annotation-building block-a"></span>
        <span class="annotation-building block-b"></span>
        <span class="annotation-building block-c"></span>
        <span class="annotation-building block-d"></span>
        <span class="annotation-building block-e"></span>
        <span class="annotation-building block-f"></span>
      </div>

      <svg class="annotation-region-overlay" viewBox="0 0 1000 720" preserveAspectRatio="none" aria-hidden="true">
        <polygon
          class="flyable-region"
          points="380,42 605,56 735,328 646,470 548,548 575,642 452,705 398,520 292,545 236,392 306,286 272,110"
        />
        <polyline
          class="flyable-outline"
          points="380,42 605,56 735,328 646,470 548,548 575,642 452,705 398,520 292,545 236,392 306,286 272,110 380,42"
        />
        <polyline class="annotation-inner-road" points="420,78 482,246 523,422 518,638" />
        <polyline class="annotation-inner-road" points="330,350 520,302 702,326" />
        <polyline class="annotation-inner-road" points="452,520 548,548 646,470" />
      </svg>

      <span v-for="label in mapLabels" :key="label.text" class="annotation-label" :style="{ left: `${label.x}%`, top: `${label.y}%` }">
        {{ label.text }}
      </span>

      <span v-for="poi in poiMarkers" :key="poi.name" class="annotation-poi" :class="poi.tone" :style="{ left: `${poi.x}%`, top: `${poi.y}%` }">
        <i></i>{{ poi.name }}
      </span>

      <span class="annotation-region-name">可飞行区域</span>
      <div class="annotation-compass"><span>N</span><i></i></div>
      <div class="annotation-scale"><span></span><b>100 m</b></div>
    </main>

    <aside class="map-annotation-editor">
      <header>
        <h2>地图元素</h2>
        <button type="button" aria-label="关闭">×</button>
      </header>

      <label class="annotation-field">
        <span>名称:</span>
        <input type="text" value="可飞行区域" />
      </label>

      <div class="annotation-color-field">
        <span>颜色:</span>
        <div class="annotation-colors">
          <button
            v-for="color in colorSwatches"
            :key="color"
            type="button"
            :class="{ active: color === '#22c985' }"
            :style="{ '--swatch': color }"
            :aria-label="`选择颜色 ${color}`"
          ></button>
        </div>
      </div>

      <div class="annotation-element-list">
        <article v-for="element in mapElements" :key="element.label" :class="{ active: element.active }" :style="{ '--element-color': element.color }">
          <span></span>
          <div>
            <strong>{{ element.label }}</strong>
            <small>{{ element.active ? '当前编辑元素' : '已保存图层' }}</small>
          </div>
        </article>
      </div>

      <div class="annotation-editor-actions">
        <button type="button" class="draw">绘制</button>
        <button type="button" class="save">保存</button>
        <button type="button" class="delete">删除</button>
      </div>
    </aside>
  </section>
</template>
