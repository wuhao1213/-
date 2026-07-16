export type UavModule = {
  path: string
  name: string
  code: string
  title: string
  subtitle: string
  accent: string
  stat: string
  unit: string
  signal: string
}

export const modules: UavModule[] = [
  { path: '/', name: 'InspectionDashboard', code: 'NOC', title: '巡检大屏', subtitle: '空域态势、机巢健康、告警流和任务吞吐的统一指挥面。', accent: '#00F5FF', stat: '128', unit: 'km²', signal: '城市电网热区覆盖' },
  { path: '/routes', name: 'RouteManagement', code: 'AIR', title: '航线管理', subtitle: '把杆塔、河道、园区边界转译成可复飞、可审计的空中轨迹。', accent: '#7A5CFF', stat: '46', unit: '条', signal: '已校验航线' },
  { path: '/tasks', name: 'TaskManagement', code: 'TSK', title: '任务管理', subtitle: '排班、复飞、临停和远程接管在同一张任务栈内闭环。', accent: '#FF4FD8', stat: '17', unit: '项', signal: '今日执行中' },
  { path: '/flights', name: 'FlightRecords', code: 'LOG', title: '飞行记录', subtitle: '记录每一次起降、航迹偏差、电池曲线与遥测片段。', accent: '#2EFFA3', stat: '9.6', unit: 'TB', signal: '可追溯遥测' },
  { path: '/events', name: 'EventRecords', code: 'EVT', title: '事件记录', subtitle: '将算法命中、人工复核和处置状态沉淀为事件链。', accent: '#FFB000', stat: '32', unit: '件', signal: '待复核事件' },
  { path: '/devices', name: 'DeviceManagement', code: 'DEV', title: '设备管理', subtitle: '无人机、机巢、载荷、边缘盒和备件寿命的资产视图。', accent: '#00B7FF', stat: '84', unit: '%', signal: '机队在线率' },
  { path: '/map', name: 'MapAnnotation', code: 'GEO', title: '地图标注', subtitle: '把禁飞区、兴趣点、缺陷位置和巡检对象标成可计算图层。', accent: '#DFFF4F', stat: '612', unit: '点', signal: '有效标注' },
  { path: '/algorithms', name: 'AlgorithmManagement', code: 'AI', title: '算法管理', subtitle: '缺陷识别、目标跟踪、热成像分析模型的版本与阈值中心。', accent: '#9DFFEF', stat: '14', unit: '个', signal: '在线模型' },
  { path: '/security', name: 'SecurityManagement', code: 'SEC', title: '安全管理', subtitle: '空域权限、操作审计、密钥轮换和风险策略的防线面板。', accent: '#FF5C5C', stat: '0', unit: '项', signal: '高危未处理' },
]
