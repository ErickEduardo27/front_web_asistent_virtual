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
  color: '#8B5CF6'
})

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
      show: false
    },
    background: 'transparent',
    sparkline: {
      enabled: false
    }
  },
  theme: {
    mode: 'dark'
  },
  colors: [props.color],
  stroke: {
    curve: 'smooth',
    width: 3
  },
  grid: {
    show: true,
    borderColor: 'rgba(255, 255, 255, 0.1)',
    strokeDashArray: 3,
    xaxis: {
      lines: {
        show: false
      }
    },
    yaxis: {
      lines: {
        show: true
      }
    },
    padding: {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    }
  },
  xaxis: {
    type: 'category',
    categories: props.data.map(point => point.x),
    axisBorder: {
      show: false
    },
    axisTicks: {
      show: false
    },
    labels: {
      style: {
        colors: '#94A3B8',
        fontSize: '12px',
        fontWeight: 500
      }
    }
  },
  yaxis: {
    labels: {
      style: {
        colors: '#94A3B8',
        fontSize: '12px'
      },
      formatter: function (val: number) {
        return val >= 1000 ? (val / 1000).toFixed(0) + 'k' : val.toString()
      }
    }
  },
  tooltip: {
    theme: 'dark',
    style: {
      fontSize: '12px'
    },
    y: {
      formatter: function (val: number) {
        return '$' + val.toLocaleString()
      }
    }
  },
  markers: {
    size: 0,
    hover: {
      size: 6
    }
  },
  fill: {
    type: 'gradient',
    gradient: {
      shade: 'dark',
      gradientToColors: [props.color],
      shadeIntensity: 1,
      type: 'horizontal',
      opacityFrom: 1,
      opacityTo: 1,
      stops: [0, 100, 100, 100]
    }
  }
}))
</script>