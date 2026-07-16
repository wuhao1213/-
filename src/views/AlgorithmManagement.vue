<script setup lang="ts">
type AlgorithmTone = 'cyan' | 'violet' | 'lime' | 'amber'

const algorithmStats = [
  { label: '算法总数', value: '16', unit: '个', tone: 'cyan' },
  { label: '在线模型', value: '14', unit: '个', tone: 'lime' },
  { label: '平均阈值', value: '0.53', unit: '', tone: 'violet' },
  { label: '今日命中', value: '2,077', unit: '次', tone: 'amber' },
]

const algorithms: Array<{
  name: string
  categories: string
  threshold: string
  description: string
  tone: AlgorithmTone
  status: string
}> = [
  { name: '不同器械车辆', categories: 'truck:翻斗车,digger:挖掘机,skywork:高空作业车,forklift:叉车,roller:压路机,mixed:搅拌机', threshold: '0.5', description: '识别工地及巡检区域内的工程车辆类型，用于异常占道与施工态势感知。', tone: 'cyan', status: '推理中' },
  { name: '横幅检测', categories: 'banner:横幅', threshold: '0.5', description: '识别沿街、园区和重点区域横幅内容载体，辅助城市事件采集。', tone: 'violet', status: '在线' },
  { name: '环卫垃圾检测', categories: 'garbage:垃圾袋,cardbox:纸盒,waste:其他垃圾,canna:易拉罐,bottle:矿泉水瓶', threshold: '0.5', description: '对道路、水域和园区边界的漂浮物及堆积垃圾进行自动标注。', tone: 'lime', status: '在线' },
  { name: '道路裂缝', categories: 'patch:修补,crack:裂缝,manhole:井盖,net:网状', threshold: '0.5', description: '识别道路裂缝、修补痕迹和井盖状态，生成路面巡检事件。', tone: 'amber', status: '在线' },
  { name: '违规搭棚', categories: 'illegal:违规搭棚', threshold: '0.5', description: '面向园区、社区和河道周边的违建搭棚风险检测。', tone: 'violet', status: '待校验' },
  { name: '工地巡检', categories: 'soil:裸土,hat:安全帽,skywork:高空作业车,digger:挖掘机,truck:卡车,wood:木材,steel:钢材,mixed:搅拌机,water:积水', threshold: '0.5', description: '融合裸土、人员防护、材料堆放和积水识别的工地综合模型。', tone: 'cyan', status: '推理中' },
  { name: '环卫垃圾检测', categories: 'garbage:垃圾袋,cardbox:纸盒,waste:其他垃圾,canna:易拉罐,bottle:矿泉水瓶', threshold: '0.5', description: '城区道路复飞任务的轻量化垃圾检测版本。', tone: 'lime', status: '在线' },
  { name: '施工建筑', categories: 'build:施工建筑', threshold: '0.5', description: '识别新建、改建和临时施工建筑轮廓，辅助变化检测。', tone: 'amber', status: '在线' },
  { name: '船只检测', categories: 'ship:船', threshold: '0.5', description: '对河道、湖面和码头周边船只进行目标检测和轨迹留痕。', tone: 'cyan', status: '在线' },
  { name: '占道经营', categories: 'street_stall:占道经营', threshold: '1', description: '识别固定点位和重点路段的摊位占道行为。', tone: 'violet', status: '高精度' },
  { name: '道路裂缝', categories: 'patch:修补,crack:裂缝,manhole:井盖,net:网状', threshold: '0.5', description: '夜航补光模式下的道路病害检测配置。', tone: 'amber', status: '在线' },
  { name: '河道漂浮物检测', categories: 'algae:水藻,float:漂浮物', threshold: '0.5', description: '识别水面漂浮物、水藻聚集和疑似污染带。', tone: 'lime', status: '在线' },
]
</script>

<template>
  <section class="algorithm-console" :style="{ '--algorithm-accent': '#9DFFEF' }">
    <div class="algorithm-filter-panel">
      <div class="algorithm-filter-field">
        <label for="algorithmName">算法名称</label>
        <input id="algorithmName" type="text" placeholder="请输入算法名称" />
      </div>
      <div class="algorithm-actions">
        <button type="button" class="scan">⌕ 搜索</button>
        <button type="button" class="reset">↻ 重置</button>
        <button type="button" class="create">＋ 新增</button>
      </div>
    </div>

    <div class="algorithm-stat-strip">
      <article v-for="stat in algorithmStats" :key="stat.label" :class="stat.tone">
        <small>{{ stat.label }}</small>
        <strong>{{ stat.value }}<em>{{ stat.unit }}</em></strong>
      </article>
    </div>

    <div class="algorithm-library-panel">
      <div class="algorithm-library-head">
        <div>
          <p class="system-label">AI model registry</p>
          <h2>巡检算法库</h2>
        </div>
        <span>视觉识别 · 阈值策略 · 航线任务编排</span>
      </div>

      <div class="algorithm-card-grid">
        <article v-for="algorithm in algorithms" :key="`${algorithm.name}-${algorithm.categories}`" class="algorithm-card" :class="algorithm.tone">
          <header>
            <div class="algorithm-title-lockup">
              <span class="algorithm-chip" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
              <strong>{{ algorithm.name }}</strong>
            </div>
            <div class="algorithm-card-tools" aria-label="算法操作">
              <button type="button" title="任务编排">▦</button>
              <button type="button" title="编辑算法">✎</button>
            </div>
          </header>

          <dl>
            <div>
              <dt>类别:</dt>
              <dd>{{ algorithm.categories }}</dd>
            </div>
            <div>
              <dt>阈值:</dt>
              <dd>{{ algorithm.threshold }}</dd>
            </div>
            <div>
              <dt>描述:</dt>
              <dd>{{ algorithm.description }}</dd>
            </div>
          </dl>

          <footer>
            <span>{{ algorithm.status }}</span>
            <i></i>
          </footer>
        </article>
      </div>

      <footer class="algorithm-pagination">
        <span>共 16 条</span>
        <select aria-label="每页条数"><option>12条/页</option></select>
        <button type="button" disabled>‹</button>
        <button type="button" class="active">1</button>
        <button type="button">2</button>
        <button type="button">›</button>
        <span>前往</span>
        <input type="text" value="1" aria-label="页码" />
        <span>页</span>
      </footer>
    </div>
  </section>
</template>
