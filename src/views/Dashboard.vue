<template>
  <div class="dashboard">
    <!-- AI 诊断 -->
    <div class="ai-section">
      <div class="section-header">
        <div class="section-title">
          <RobotOutlined style="color: #5486D6; font-size: 20px;" />
          <span>AI 诊断</span>
          <span class="sub-title">工厂重点改善方向</span>
        </div>
        <div class="time-tabs">
          <a-button
            v-for="t in timeTabs"
            :key="t.key"
            :type="activeTime === t.key ? 'primary' : 'default'"
            size="small"
            @click="activeTime = t.key"
          >
            {{ t.label }}
          </a-button>
        </div>
      </div>

      <a-row :gutter="16">
        <a-col :span="8">
          <div class="kpi-card blue">
            <div class="kpi-header">
              <ThunderboltOutlined style="color: #5486D6;" />
              <span>最快改善工段</span>
            </div>
            <div class="kpi-name">Line1 - "整"</div>
            <div class="kpi-value">
              59.9
              <span class="kpi-unit">s</span>
              <span class="kpi-badge">可提升 <ArrowUpOutlined /> 68%</span>
            </div>
            <div class="kpi-footer">
              <span>潜在节省</span>
              <span>40.5s/件</span>
            </div>
          </div>
        </a-col>
        <a-col :span="8">
          <div class="kpi-card orange">
            <div class="kpi-header">
              <DollarOutlined style="color: #FFA029;" />
              <span>最大收益工段</span>
            </div>
            <div class="kpi-name">Line1 - "整"</div>
            <div class="kpi-value">
              40.5
              <span class="kpi-unit">s</span>
              <span class="kpi-badge gray">单件可节省</span>
            </div>
            <div class="kpi-footer">
              <span>产量提升</span>
              <span>106 件/天</span>
            </div>
          </div>
        </a-col>
        <a-col :span="8">
          <div class="kpi-card green">
            <div class="kpi-header">
              <TrophyOutlined style="color: #52C41A;" />
              <span>全厂 PK</span>
            </div>
            <div class="pk-list">
              <div class="pk-item">
                <span>最佳线组</span>
                <span class="pk-value">Line1 <RightOutlined /></span>
              </div>
              <div class="pk-item">
                <span>改进组</span>
                <span class="pk-value blue">缝制1线 <RightOutlined /></span>
              </div>
            </div>
          </div>
        </a-col>
      </a-row>
    </div>

    <!-- 工厂工段分析 -->
    <div class="section">
      <div class="section-title">工厂工段分析</div>
      <a-row :gutter="16">
        <a-col :span="6" v-for="item in segmentData" :key="item.name">
          <div class="segment-card" @click="goLineDetail" style="cursor: pointer;">
            <div class="segment-icon" :style="{ background: item.bg }">
              <component :is="item.icon" />
            </div>
            <div class="segment-info">
              <div class="segment-name">{{ item.name }}</div>
              <div class="segment-value">{{ item.value }}</div>
            </div>
            <div class="segment-trend">
              <div>比昨日 <QuestionCircleOutlined /></div>
              <div class="trend-value" :style="{ color: item.trend > 0 ? '#FF4D4F' : '#52C41A' }">
                <ArrowDownOutlined v-if="item.trend > 0" />
                <ArrowUpOutlined v-else />
                {{ Math.abs(item.trend) }}%
              </div>
            </div>
          </div>
        </a-col>
      </a-row>
    </div>

    <!-- 缝制组工段对比 -->
    <div class="section">
      <div class="section-title">缝制组工段对比</div>
      <div class="chart-card" @click="goLineDetail" style="cursor: pointer;">
        <div class="chart-legend">
          <span v-for="(color, name) in legendMap" :key="name" class="legend-item">
            <span class="dot" :style="{ background: color }"></span>
            {{ name }}
          </span>
        </div>
        <div ref="chartRef" style="height: 280px;"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import * as echarts from 'echarts'
import {
  RobotOutlined,
  ThunderboltOutlined,
  DollarOutlined,
  TrophyOutlined,
  ArrowUpOutlined,
  ArrowDownOutlined,
  RightOutlined,
  QuestionCircleOutlined,
  SkinOutlined,
  ScissorOutlined,
  BuildOutlined,
  InboxOutlined
} from '@ant-design/icons-vue'

const activeTime = ref('today')
const router = useRouter()

function goLineDetail() {
  router.push('/production/line-detail')
}
const timeTabs = [
  { key: 'today', label: '今日' },
  { key: 'week', label: '本周' },
  { key: 'month', label: '本月' }
]

const segmentData = [
  { name: '拿', value: 23.5, trend: 35, bg: '#E6E4FA', icon: InboxOutlined },
  { name: '缝', value: 28.7, trend: 33, bg: '#E6F7FF', icon: ScissorOutlined },
  { name: '整', value: 59.6, trend: 72, bg: '#F6FFED', icon: BuildOutlined },
  { name: '放', value: 15.1, trend: 180, bg: '#FFF2E8', icon: SkinOutlined }
]

const legendMap: Record<string, string> = {
  '拿': '#7A6FE4',
  '缝': '#5486D6',
  '整': '#52C41A',
  '放': '#13C2C2'
}

const chartRef = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    chartInstance.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '10%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['缝制1线', 'Line1'],
        axisLine: { lineStyle: { color: '#E8E8E8' } },
        axisLabel: { color: '#666' }
      },
      yAxis: {
        type: 'value',
        axisLine: { show: false },
        splitLine: { lineStyle: { color: '#F0F0F0' } },
        axisLabel: { color: '#666' }
      },
      series: [
        { name: '拿', type: 'bar', data: [22, 24], itemStyle: { color: '#7A6FE4', borderRadius: [4, 4, 0, 0] } },
        { name: '缝', type: 'bar', data: [38, 28], itemStyle: { color: '#5486D6', borderRadius: [4, 4, 0, 0] } },
        { name: '整', type: 'bar', data: [58, 59], itemStyle: { color: '#52C41A', borderRadius: [4, 4, 0, 0] } },
        { name: '放', type: 'bar', data: [8, 15], itemStyle: { color: '#13C2C2', borderRadius: [4, 4, 0, 0] } }
      ]
    })
  }
})

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>

<style scoped>
.dashboard {
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.ai-section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.section {
  background: #fff;
  border-radius: 12px;
  padding: 20px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.section-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.sub-title {
  font-size: 13px;
  color: #999;
  font-weight: 400;
  margin-left: 8px;
}

.time-tabs {
  display: flex;
  gap: 8px;
}

.time-tabs .ant-btn-primary {
  background: #FFA029;
  border-color: #FFA029;
}

.kpi-card {
  background: #FAFAFA;
  border-radius: 12px;
  padding: 20px;
  height: 180px;
  display: flex;
  flex-direction: column;
}

.kpi-card.blue { background: #F0F5FF; }
.kpi-card.orange { background: #FFF7E6; }
.kpi-card.green { background: #F6FFED; }

.kpi-header {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
}

.kpi-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.kpi-value {
  font-size: 36px;
  font-weight: 700;
  color: #333;
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.kpi-unit {
  font-size: 14px;
  font-weight: 400;
  color: #999;
}

.kpi-badge {
  font-size: 12px;
  color: #52C41A;
  background: #fff;
  padding: 2px 8px;
  border-radius: 12px;
}

.kpi-badge.gray {
  color: #999;
}

.kpi-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
  border-top: 1px dashed #E8E8E8;
  padding-top: 10px;
}

.pk-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 8px;
}

.pk-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
  color: #666;
}

.pk-value {
  color: #333;
  font-weight: 500;
}

.pk-value.blue {
  color: #5486D6;
}

.segment-card {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #FAFAFA;
  border-radius: 12px;
  padding: 16px;
}

.segment-icon {
  width: 40px;
  height: 40px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #666;
}

.segment-info {
  flex: 1;
}

.segment-name {
  font-size: 13px;
  color: #666;
  margin-bottom: 4px;
}

.segment-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.segment-trend {
  text-align: right;
  font-size: 12px;
  color: #999;
}

.trend-value {
  font-size: 14px;
  font-weight: 500;
  margin-top: 4px;
}

.chart-card {
  background: #FAFAFA;
  border-radius: 12px;
  padding: 16px;
}

.chart-legend {
  display: flex;
  justify-content: flex-end;
  gap: 16px;
  margin-bottom: 8px;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 12px;
  color: #666;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 2px;
}
</style>
