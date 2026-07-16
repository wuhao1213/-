import { createRouter, createWebHistory } from 'vue-router'
import StudioShell from '@/layouts/StudioShell.vue'
import InspectionDashboard from '@/views/InspectionDashboard.vue'
import InspectionMonitor from '@/views/InspectionMonitor.vue'
import RouteManagement from '@/views/RouteManagement.vue'
import TaskManagement from '@/views/TaskManagement.vue'
import FlightRecords from '@/views/FlightRecords.vue'
import EventRecords from '@/views/EventRecords.vue'
import DeviceManagement from '@/views/DeviceManagement.vue'
import MapAnnotation from '@/views/MapAnnotation.vue'
import AlgorithmManagement from '@/views/AlgorithmManagement.vue'
import SecurityManagement from '@/views/SecurityManagement.vue'
import ModulePage from '@/views/ModulePage.vue'
import { modules } from '@/data/modules'

const moduleComponents = {
  InspectionDashboard,
  RouteManagement,
  TaskManagement,
  FlightRecords,
  EventRecords,
  DeviceManagement,
  MapAnnotation,
  AlgorithmManagement,
  SecurityManagement,
}

const routes = modules.map((module) => ({
  path: module.path === '/' ? '' : module.path.slice(1),
  name: module.name,
  component: moduleComponents[module.name as keyof typeof moduleComponents] ?? ModulePage,
  meta: { module },
}))

routes.push({
  path: 'inspection-monitor',
  name: 'InspectionMonitor',
  component: InspectionMonitor,
  meta: { module: modules[0] },
})

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      component: StudioShell,
      children: routes,
    },
  ],
})

export default router
