<template>
  <div class="line-detail-page">
    <a-button type="link" size="small" style="padding-left: 0; margin-bottom: 12px;">
      <LeftOutlined /> 返回
    </a-button>

    <div class="page-title-bar">
      <h2 class="page-title">缝制1线</h2>
      <a-space>
        <a-button class="outline-btn">进入全厂看板</a-button>
        <a-button class="outline-btn">进入小组看板</a-button>
        <a-button class="outline-btn">小组AI看板</a-button>
      </a-space>
    </div>

    <a-row :gutter="16">
      <a-col :span="16">
        <div class="content-card">
          <div class="chart-header">
            <span class="chart-title">工时/产量分析</span>
            <a-radio-group v-model:value="dayTab" size="small" button-style="solid">
              <a-radio-button value="today">今日</a-radio-button>
              <a-radio-button value="yesterday">昨日</a-radio-button>
            </a-radio-group>
          </div>
          <div class="chart-legend">
            <span v-for="(c, k) in legend" :key="k">
              <span class="dot" :style="{ background: c }"></span>{{ k }}
            </span>
            <span><span class="dot" :style="{ background: '#FFA029' }"></span>产量</span>
          </div>
          <div ref="chartRef" style="height: 280px;"></div>
        </div>

        <div class="content-card video-section">
          <div class="video-header">
            <span class="video-title">最佳视频/异常视频</span>
            <span class="video-user">(202563-刘海州)</span>
            <a-badge :count="2" :number-style="{ backgroundColor: '#FFA029' }" style="margin-left: 8px;">
              <CrownFilled style="color: #FFA029; font-size: 16px;" />
            </a-badge>
          </div>
          <div class="video-grid">
            <div class="video-card">
              <img src="https://placehold.co/400x220/333/white?text=Best+Video" />
              <div class="play-btn"><CaretRightOutlined /></div>
            </div>
            <div class="video-card">
              <img src="https://placehold.co/400x220/333/white?text=Abnormal+Video" />
              <div class="play-btn"><CaretRightOutlined /></div>
            </div>
          </div>
          <div class="video-footer">
            <span class="video-code">103-RSTB8618-EN</span>
            <a-pagination :current="1" :total="2" :pageSize="1" simple size="small" />
            <a-select placeholder="选择工序" size="small" style="width: 160px;" />
            <a-button>导出</a-button>
          </div>
        </div>
      </a-col>

      <a-col :span="8">
        <div class="content-card right-card">
          <div class="abnormal-title">
            09:00~10:00 工时异常
            <div class="abnormal-user">(202563-刘海州)</div>
          </div>
          <div class="abnormal-time">2026-07-07 14:15:50</div>
          <div class="abnormal-chart-title">工时(s)</div>
          <div ref="lineChartRef" style="height: 200px;"></div>
        </div>

        <div class="content-card ai-card">
          <div class="ai-title">AI建议</div>
          <div class="ai-section">
            <div class="ai-label">改善重点 <span class="highlight">"缝"</span></div>
            <div class="ai-text">超时23.74s，动作可优化2次，效率可提升26%</div>
          </div>
        </div>

        <div class="content-card metrics-card">
          <div class="metric-row">
            <ThunderboltOutlined style="color: #5486D6;" />
            <span>改善空间大</span>
            <span class="metric-val">23.74s</span>
          </div>
          <div class="metric-row">
            <ClockCircleOutlined style="color: #FFA029;" />
            <span>改善时间多</span>
            <span class="metric-val">12min</span>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import {
  LeftOutlined,
  CaretRightOutlined,
  CrownFilled,
  ThunderboltOutlined,
  ClockCircleOutlined
} from '@ant-design/icons-vue'

const dayTab = ref('today')
const chartRef = ref<HTMLElement>()
const lineChartRef = ref<HTMLElement>()
let chart1: echarts.ECharts | null = null
let chart2: echarts.ECharts | null = null

const legend: Record<string, string> = {
  '拿': '#7A6FE4',
  '缝': '#5486D6',
  '整': '#52C41A',
  '放': '#13C2C2'
}

onMounted(() => {
  if (chartRef.value) {
    chart1 = echarts.init(chartRef.value)
    chart1.setOption({
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { data: ['拿', '缝', '整', '放', '产量'], top: 0, right: 0 },
      grid: { left: '3%', right: '8%', bottom: '8%', top: '15%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['刘海州', '张红珍', '谢林秀', '王文春', '钟南昌', '刘红英'],
        axisLine: { lineStyle: { color: '#E8E8E8' } }
      },
      yAxis: [
        { type: 'value', name: '工时(s)', nameTextStyle: { color: '#999', fontSize: 11 }, splitLine: { lineStyle: { color: '#F0F0F0' } } },
        { type: 'value', name: '产量', nameTextStyle: { color: '#999', fontSize: 11 }, splitLine: { show: false }, max: 130 }
      ],
      series: [
        { name: '拿', type: 'bar', stack: 'a', data: [50, 30, 100, 5, 15, 0], itemStyle: { color: '#7A6FE4' } },
        { name: '缝', type: 'bar', stack: 'a', data: [80, 30, 10, 80, 30, 10], itemStyle: { color: '#5486D6' } },
        { name: '整', type: 'bar', stack: 'a', data: [120, 110, 20, 50, 60, 5], itemStyle: { color: '#52C41A' } },
        { name: '放', type: 'bar', stack: 'a', data: [0, 0, 0, 0, 0, 0], itemStyle: { color: '#13C2C2' } },
        { name: '产量', type: 'bar', yAxisIndex: 1, data: [110, 120, 45, 230, 195, 120], itemStyle: { color: '#FFA029' }, barWidth: 20 }
      ]
    })
  }

  if (lineChartRef.value) {
    chart2 = echarts.init(lineChartRef.value)
    chart2.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '8%', top: '10%', containLabel: true },
      xAxis: { type: 'category', data: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00'], axisLine: { lineStyle: { color: '#E8E8E8' } } },
      yAxis: { type: 'value', name: '工时(s)', max: 300, splitLine: { lineStyle: { color: '#F0F0F0' } } },
      series: [{
        type: 'line',
        smooth: true,
        data: [150, 270, 220, 230, 60, 50, 280],
        lineStyle: { color: '#FFA029', width: 2 },
        itemStyle: { color: '#FFA029' },
        symbol: 'circle',
        symbolSize: 6
      }]
    })
  }
})

onUnmounted(() => {
  chart1?.dispose()
  chart2?.dispose()
})
</script>

<style scoped>
.line-detail-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-title-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}

.outline-btn {
  border: 1px solid #FFA029;
  color: #FFA029;
  background: #fff;
}

.content-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}

.chart-title {
  font-weight: 600;
}

.chart-legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}

.dot {
  display: inline-block;
  width: 10px;
  height: 10px;
  border-radius: 2px;
  margin-right: 4px;
}

.video-section {
  margin-bottom: 0;
}

.video-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 600;
}

.video-user {
  color: #999;
  font-weight: 400;
  font-size: 13px;
}

.video-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.video-card {
  position: relative;
  height: 220px;
  border-radius: 8px;
  overflow: hidden;
  background: #000;
  cursor: pointer;
}

.video-card img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(2px);
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 48px;
  height: 48px;
  background: rgba(255, 255, 255, 0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 24px;
}

.video-footer {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-top: 12px;
}

.video-code {
  font-size: 13px;
  color: #333;
  font-weight: 500;
}

.right-card .abnormal-title {
  color: #FF4D4F;
  font-weight: 600;
  font-size: 14px;
  margin-bottom: 4px;
}

.abnormal-user {
  color: #FFA029;
  font-size: 13px;
  margin-top: 4px;
}

.abnormal-time {
  color: #999;
  font-size: 12px;
  text-align: right;
}

.abnormal-chart-title {
  font-size: 12px;
  color: #999;
  margin: 8px 0 4px;
}

.ai-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.ai-title {
  font-weight: 600;
  font-size: 15px;
  margin-bottom: 12px;
}

.ai-label {
  font-size: 13px;
  color: #666;
}

.highlight {
  color: #FF4D4F;
  font-weight: 600;
}

.ai-text {
  font-size: 13px;
  color: #333;
  margin-top: 6px;
  line-height: 1.6;
}

.metrics-card {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.metric-row {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.metric-val {
  margin-left: auto;
  font-weight: 600;
  color: #333;
}
</style>
