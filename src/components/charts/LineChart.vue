<template>
  <div class="w-full">
    <apexchart 
      :options="chartOptions" 
      :series="series" 
      type="line"
      :height="height"
    />
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useThemeStore } from '@/stores/theme'
import type { ChartDataPoint } from '@/types'

interface Props {
  data: ChartDataPoint[]
  height?: number
  title?: string
  xAxisTitle?: string
  yAxisTitle?: string
  color?: string
}

const props = withDefaults(defineProps<Props>(), {
  height: 300,
  color: '#3B82F6'
})

const themeStore = useThemeStore()

const series = computed(() => [{
  name: props.title || 'Data',
  data: props.data.map(point => ({
    x: point.x,
    y: point.y
  }))
}])

const chartOptions = computed(() => ({
  chart: {
    type: 'line',
    toolbar: {
      show: true,
      tools: {
        download: true,
        selection: false,
        zoom: false,
        zoomin: false,
        zoomout: false,
        pan: false,
        reset: false
      }
    },
    background: 'transparent'
  },
  theme: {
    mode: themeStore.isDark ? 'dark' : 'light'
  },
  colors: [props.color],
  stroke: {
    curve: 'smooth',
    width: 2
  },
  grid: {
    borderColor: themeStore.isDark ? '#374151' : '#E5E7EB'
  },
  xaxis: {
    title: {
      text: props.xAxisTitle,
      style: {
        color: themeStore.isDark ? '#D1D5DB' : '#6B7280'
      }
    },
    labels: {
      style: {
        colors: themeStore.isDark ? '#D1D5DB' : '#6B7280'
      }
    }
  },
  yaxis: {
    title: {
      text: props.yAxisTitle,
      style: {
        color: themeStore.isDark ? '#D1D5DB' : '#6B7280'
      }
    },
    labels: {
      style: {
        colors: themeStore.isDark ? '#D1D5DB' : '#6B7280'
      }
    }
  },
  tooltip: {
    theme: themeStore.isDark ? 'dark' : 'light'
  }
}))
</script>