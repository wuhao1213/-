import { defineStore } from 'pinia'

export const useFleetStore = defineStore('fleet', {
  state: () => ({
    onlineDrones: 38,
    activeNests: 12,
    riskEvents: 3,
    weatherWindow: '23:40',
  }),
})
