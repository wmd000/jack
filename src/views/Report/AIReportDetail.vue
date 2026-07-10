<template>
  <div class="ai-report-detail">
    <!-- 顶部日期选择 -->
    <div class="detail-header">
      <a-select v-model:value="lineValue" style="width: 160px;" size="middle">
        <a-select-option value="line5">缝制5线</a-select-option>
        <a-select-option value="line1">缝制1线</a-select-option>
        <a-select-option value="line2">缝制2线</a-select-option>
        <a-select-option value="line3">缝制3线</a-select-option>
      </a-select>
      <div class="time-range">
        <span class="time-text">【日报日期】{{ reportDate }}</span>
      </div>
      <a-button type="primary" class="download-btn">
        <DownloadOutlined /> 下载
      </a-button>
    </div>

    <!-- 概览卡片 -->
    <div class="overview-row">
      <div class="overview-card main-card">
        <div class="main-content">
          <div class="robot-icon">
            <span>🤖</span>
          </div>
          <div class="main-info">
            <div class="main-title">{{ reportDate }} 整体效率 {{ overallEff }}%，比目标<span class="red">低{{ gap }}%</span></div>
            <div class="main-desc">{{ mainDesc }}</div>
          </div>
        </div>
      </div>

      <div class="overview-card">
        <div class="card-title">产线健康度</div>
        <div class="card-value">
          <span class="badge-high">高风险</span>
        </div>
        <div class="card-icon">
          <span class="emoji">🔥</span>
        </div>
      </div>

      <div class="overview-card">
        <div class="card-chart">
          <div class="gauge-wrapper">
            <div class="gauge-arc"></div>
            <div class="gauge-value">{{ score }}<span class="gauge-unit">分</span></div>
          </div>
          <div class="gauge-trend">↓ {{ trendScore }} 分</div>
        </div>
      </div>
    </div>

    <!-- 今日最值得关注 + AI行动建议 -->
    <div class="grid-row two-col">
      <div class="card">
        <div class="card-header">
          <span class="card-title">当日最值得关注</span>
        </div>
        <div class="card-body">
          <div class="alert-item">
            <div class="alert-icon">⚠️</div>
            <div class="alert-content">
              <div class="alert-title">{{ alertTitle }}</div>
              <div class="alert-tag">
                <span class="tag-red">需关注</span>
              </div>
              <div class="alert-desc">当前效率远低于标准，建议优先处理</div>
            </div>
          </div>
          <div class="stat-grid">
            <div class="stat-item">
              <div class="stat-label">持续时长</div>
              <div class="stat-value red">32 分钟</div>
            </div>
            <div class="stat-item">
              <div class="stat-label">影响产线</div>
              <div class="stat-value">缝制1线</div>
            </div>
            <div class="stat-item">
              <div class="stat-label">预计损失产量</div>
              <div class="stat-value red">约 11 分钟</div>
            </div>
          </div>
          <div class="suggest-tip">
            建议优先处理，影响预计可恢复<span class="red">0% ~ 0%</span>整体效率
          </div>
          <a-button type="primary" class="action-btn">详情</a-button>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">AI行动建议</span>
          <a-button type="link" size="small">跟踪</a-button>
        </div>
        <div class="card-body">
          <div class="action-list">
            <div class="action-item">
              <div class="action-num">1</div>
              <div class="action-content">
                <div class="action-title">提升工序整理动作严重浪费</div>
                <div class="action-desc">平车整理耗时约 20.3 秒，占比 55%，存在浪费定型与六西格玛，建议优化车缝定位工具，提升标准化流程，减少整理动作，预计可让整理时间降低 50%。</div>
              </div>
            </div>
            <div class="action-item">
              <div class="action-num">2</div>
              <div class="action-content">
                <div class="action-title">Collar Opening 工序智能追踪</div>
                <div class="action-desc">缝制耗时存在整理动作的延迟现象，频次出现在 4 下机位与设备条件处，建议出口动作拆分前后，利用第三方，并将整合到机台动作机理中。</div>
              </div>
            </div>
            <div class="action-item">
              <div class="action-num">3</div>
              <div class="action-content">
                <div class="action-title">平车装袖口物料流转不畅</div>
                <div class="action-desc">物料时间延迟超过 12 分钟，按现动作的可不与处理，建议优化工序物料流线动，设置补料与 PP 调产，避免长补动线，提升补发规格度。</div>
              </div>
            </div>
          </div>
          <div class="footer-note">注：行动建议由 AI 生成，仅供参考</div>
        </div>
      </div>
    </div>

    <!-- 关键指标趋势 + 关键结果 -->
    <div class="grid-row two-col">
      <div class="card">
        <div class="card-header">
          <span class="card-title">关键指标趋势</span>
          <div class="tab-switch">
            <a-button :type="trendTab === 'today' ? 'primary' : 'default'" size="small" @click="trendTab = 'today'">今日</a-button>
            <a-button :type="trendTab === 'yesterday' ? 'primary' : 'default'" size="small" @click="trendTab = 'yesterday'">昨日</a-button>
          </div>
        </div>
        <div class="card-body">
          <div class="trend-info">
            <span>整体效率（%）</span>
            <span>UPH（件/h）</span>
          </div>
          <div ref="trendChartRef" class="trend-chart"></div>
          <div class="trend-tip">
            <span class="emoji">💡</span>
            UPH连续两日骤降且今日 0 小时趋势运动大，主要工序不平衡与换款频繁，需优化工序分配并减少停机。
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">关键结果</span>
          <a-button type="link" size="small">按昨日</a-button>
        </div>
        <div class="card-body">
          <div class="result-row">
            <div class="result-card">
              <div class="result-label">整体效率</div>
              <div class="result-value">
                <span class="big-num">{{ overallEff }}</span>
                <span class="small-num">%</span>
                <span class="delta red">↓9%</span>
              </div>
              <div ref="effChartRef" class="mini-chart"></div>
            </div>
            <div class="result-card">
              <div class="result-label">UPH</div>
              <div class="result-value">
                <span class="big-num">7</span>
                <span class="delta red">↓18</span>
              </div>
              <div ref="uphChartRef" class="mini-chart"></div>
            </div>
          </div>
          <div class="trend-tip">
            <span class="emoji">💡</span>
            UPH较前日下降 18.0，设备停机与人员熟练度不足为关键因素，应固化高效动作并测试并加强培训。
          </div>
        </div>
      </div>
    </div>

    <!-- 工序效率稳定性分布 + 离群详情 -->
    <div class="grid-row two-col">
      <div class="card">
        <div class="card-header">
          <span class="card-title">工序效率稳定性分布</span>
        </div>
        <div class="card-body">
          <div ref="distChartRef" class="dist-chart"></div>
        </div>
      </div>

      <div class="card">
        <div class="card-header">
          <span class="card-title">离群详情</span>
        </div>
        <div class="card-body">
          <div class="outlier-stats">
            <div class="outlier-stat">
              <div class="stat-icon red-bg">⚠️</div>
              <div>
                <div class="stat-label">工停工数</div>
                <div class="stat-value">0 人</div>
              </div>
            </div>
            <div class="outlier-stat">
              <div class="stat-icon yellow-bg">⚡</div>
              <div>
                <div class="stat-label">待班不顺</div>
                <div class="stat-value">1 人</div>
              </div>
            </div>
            <div class="outlier-stat">
              <div class="stat-icon blue-bg">👥</div>
              <div>
                <div class="stat-label">待调度员</div>
                <div class="stat-value">4 人</div>
              </div>
            </div>
          </div>
          <div class="trend-tip">
            <span class="emoji">💡</span>
            班组效率两极分化严重，需重点改善快班不顺与稳组慢调工的协同平衡。
          </div>
          <div class="outlier-detail">
            <div class="detail-col">
              <div class="detail-title">快班不顺：</div>
              <ul>
                <li>是班与高件专业化减少波动</li>
                <li>加强节拍控制与瓶颈件平衡</li>
                <li>分析高频组工工序变化</li>
              </ul>
            </div>
            <div class="detail-col">
              <div class="detail-title">稳组慢调：</div>
              <ul>
                <li>优化工序路径减少辅助时间</li>
                <li>实施针对提速组员培训</li>
                <li>引入高效工具提升操作精度</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="help-fab">?</div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick, watch, computed } from 'vue'
import { useRoute } from 'vue-router'
import { DownloadOutlined } from '@ant-design/icons-vue'
import * as echarts from 'echarts'

const route = useRoute()
const reportId = computed(() => route.params.id as string)

// 模拟不同日期的日报数据
const reportMap: Record<string, any> = {
  '2026-06-25': {
    date: '2026-06-25',
    overallEff: 48,
    gap: 42,
    score: 40,
    trendScore: 22,
    line: '缝制1线',
    mainDesc: '主要受平车定位 6 组开口 / 退口位 + 缝制并固定袖口*2 效率影响',
    alertTitle: '平车定位 6 组开口 / 退口位 + 缝制并固定袖口*2'
  },
  '2026-06-24': {
    date: '2026-06-24',
    overallEff: 62,
    gap: 28,
    score: 65,
    trendScore: 15,
    line: '缝制2线',
    mainDesc: '主要受裁剪工序标准动作不达标影响，效率较基准低 18%',
    alertTitle: '裁剪工序标准动作偏差较大，超出基准 18%'
  },
  '2026-06-23': {
    date: '2026-06-23',
    overallEff: 75,
    gap: 15,
    score: 78,
    trendScore: 8,
    line: '缝制3线',
    mainDesc: '本日整体表现良好，少数工序存在轻微波动',
    alertTitle: '整烫工序存在轻微波动，效率低于基准 5%'
  }
}

const reportDate = ref('2026-06-25')
const report = ref(reportMap['2026-06-25'])
const overallEff = ref(48)
const gap = ref(42)
const score = ref(40)
const trendScore = ref(22)
const mainDesc = ref('主要受平车定位 6 组开口 / 退口位 + 缝制并固定袖口*2 效率影响')
const alertTitle = ref('平车定位 6 组开口 / 退口位 + 缝制并固定袖口*2')

// 根据路由参数加载日报数据
function loadReport(id: string) {
  const data = reportMap[id] || {
    date: id,
    overallEff: 70,
    gap: 20,
    score: 70,
    trendScore: 10,
    line: '缝制1线',
    mainDesc: '本日整体效率稳定，少数工序存在波动',
    alertTitle: '存在轻微效率波动，建议持续监控'
  }
  report.value = data
  reportDate.value = data.date
  overallEff.value = data.overallEff
  gap.value = data.gap
  score.value = data.score
  trendScore.value = data.trendScore
  mainDesc.value = data.mainDesc
  alertTitle.value = data.alertTitle
}

const lineValue = ref('line1')
const trendTab = ref('today')

const trendChartRef = ref<HTMLDivElement>()
const effChartRef = ref<HTMLDivElement>()
const uphChartRef = ref<HTMLDivElement>()
const distChartRef = ref<HTMLDivElement>()

let trendChart: echarts.ECharts | null = null
let effChart: echarts.ECharts | null = null
let uphChart: echarts.ECharts | null = null
let distChart: echarts.ECharts | null = null

function initCharts() {
  if (trendChartRef.value) {
    trendChart = echarts.init(trendChartRef.value)
    trendChart.setOption({
      tooltip: { trigger: 'axis' },
      legend: { show: false },
      grid: { left: 30, right: 40, top: 10, bottom: 20 },
      xAxis: {
        type: 'category',
        data: ['08:00', '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00'],
        axisLine: { lineStyle: { color: '#E0E0E0' } },
        axisLabel: { color: '#999', fontSize: 11 }
      },
      yAxis: [
        {
          type: 'value',
          min: 0,
          max: 60,
          interval: 10,
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { lineStyle: { color: '#F0F0F0' } },
          axisLabel: { color: '#999', fontSize: 11 }
        },
        {
          type: 'value',
          min: 0,
          max: 35,
          interval: 5,
          axisLine: { show: false },
          axisTick: { show: false },
          splitLine: { show: false },
          axisLabel: { color: '#999', fontSize: 11 }
        }
      ],
      series: [
        {
          name: '整体效率',
          type: 'line',
          data: [50, 48, 45, 42, 40, 38, 36, 35, 32],
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { color: '#1890FF', width: 2 },
          itemStyle: { color: '#1890FF' },
          label: { show: true, position: 'top', color: '#1890FF', fontSize: 11, formatter: '{c}%' }
        },
        {
          name: 'UPH',
          type: 'line',
          yAxisIndex: 1,
          data: [25, 23, 22, 20, 18, 17, 15, 14, 12],
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { color: '#13C2C2', width: 2 },
          itemStyle: { color: '#13C2C2' }
        }
      ]
    })
  }

  if (effChartRef.value) {
    effChart = echarts.init(effChartRef.value)
    effChart.setOption({
      grid: { left: 0, right: 0, top: 5, bottom: 0 },
      xAxis: { type: 'category', show: false, data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
      yAxis: { type: 'value', show: false },
      series: [
        {
          type: 'line',
          data: [55, 53, 52, 50, 49, 48, 48, 47, 48, 48],
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#1890FF', width: 2 },
          areaStyle: { color: 'rgba(24,144,255,0.1)' }
        }
      ]
    })
  }

  if (uphChartRef.value) {
    uphChart = echarts.init(uphChartRef.value)
    uphChart.setOption({
      grid: { left: 0, right: 0, top: 5, bottom: 0 },
      xAxis: { type: 'category', show: false, data: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] },
      yAxis: { type: 'value', show: false },
      series: [
        {
          type: 'line',
          data: [22, 20, 18, 16, 14, 12, 10, 9, 8, 7],
          smooth: true,
          symbol: 'none',
          lineStyle: { color: '#1890FF', width: 2 },
          areaStyle: { color: 'rgba(24,144,255,0.1)' }
        }
      ]
    })
  }

  if (distChartRef.value) {
    distChart = echarts.init(distChartRef.value)
    distChart.setOption({
      tooltip: { trigger: 'item' },
      grid: { left: 30, right: 30, top: 20, bottom: 30 },
      xAxis: {
        type: 'category',
        name: '稳定性',
        nameLocation: 'middle',
        nameGap: 25,
        nameTextStyle: { color: '#999', fontSize: 11 },
        data: ['低', '稳定性', '高'],
        axisLine: { lineStyle: { color: '#E0E0E0' } },
        axisLabel: { color: '#999', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        name: '效率',
        nameTextStyle: { color: '#999', fontSize: 11 },
        min: 0,
        max: 100,
        interval: 25,
        axisLine: { show: false },
        axisTick: { show: false },
        splitLine: { lineStyle: { color: '#F0F0F0' } },
        axisLabel: { color: '#999', fontSize: 11 }
      },
      series: [
        {
          type: 'scatter',
          symbolSize: 14,
          data: [
            { value: [0, 50], itemStyle: { color: '#FAAD14' } },
            { value: [0, 65], itemStyle: { color: '#FAAD14' } },
            { value: [0, 70], itemStyle: { color: '#FAAD14' } },
            { value: [1, 80], itemStyle: { color: '#1890FF' } },
            { value: [1, 85], itemStyle: { color: '#1890FF' } },
            { value: [1, 88], itemStyle: { color: '#1890FF' } },
            { value: [1, 45], itemStyle: { color: '#FAAD14' } },
            { value: [2, 95], itemStyle: { color: '#1890FF' } },
            { value: [2, 92], itemStyle: { color: '#1890FF' } }
          ],
          markLine: {
            silent: true,
            symbol: 'none',
            label: { show: false },
            lineStyle: { color: '#999', type: 'dashed' },
            data: [
              { xAxis: 0, name: '目标线' },
              { xAxis: 2, name: '正工序' }
            ]
          }
        }
      ]
    })
  }
}

function handleResize() {
  trendChart?.resize()
  effChart?.resize()
  uphChart?.resize()
  distChart?.resize()
}

onMounted(() => {
  nextTick(() => {
    // 根据路由 id 加载日报
    if (reportId.value) {
      loadReport(reportId.value)
    }
    initCharts()
    window.addEventListener('resize', handleResize)
  })
})

watch(reportId, (val) => {
  if (val) {
    loadReport(val)
  }
})
</script>

<style scoped>
.ai-report-detail {
  display: flex;
  flex-direction: column;
  gap: 16px;
  position: relative;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 16px;
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
}

.time-range {
  margin-left: auto;
  margin-right: 12px;
}

.time-text {
  font-size: 13px;
  color: #666;
}

.download-btn {
  background: #1890FF;
  border-color: #1890FF;
}

.overview-row {
  display: grid;
  grid-template-columns: 2fr 1fr 1fr;
  gap: 16px;
}

.overview-card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
  min-height: 100px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.main-content {
  display: flex;
  align-items: center;
  gap: 16px;
}

.robot-icon {
  width: 48px;
  height: 48px;
  border-radius: 8px;
  background: #FFF7E6;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
}

.main-title {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 6px;
}

.main-desc {
  font-size: 13px;
  color: #999;
}

.red {
  color: #FF4D4F;
}

.card-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.badge-high {
  display: inline-block;
  background: #FFE7E7;
  color: #FF4D4F;
  padding: 4px 10px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.card-icon {
  align-self: flex-end;
}

.emoji {
  font-size: 36px;
}

.card-chart {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.gauge-wrapper {
  position: relative;
  width: 120px;
  height: 70px;
}

.gauge-arc {
  position: absolute;
  top: 0;
  left: 0;
  width: 120px;
  height: 60px;
  border-top-left-radius: 60px;
  border-top-right-radius: 60px;
  background: conic-gradient(from 270deg, #52C41A 0deg, #FAAD14 90deg, #FF4D4F 180deg, transparent 180deg);
  -webkit-mask: radial-gradient(circle at 50% 100%, transparent 50%, #000 51%);
  mask: radial-gradient(circle at 50% 100%, transparent 50%, #000 51%);
}

.gauge-value {
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.gauge-unit {
  font-size: 14px;
  font-weight: 400;
  color: #999;
  margin-left: 2px;
}

.gauge-trend {
  font-size: 13px;
  color: #FF4D4F;
  font-weight: 500;
}

.grid-row.two-col {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

.card {
  background: #fff;
  border-radius: 8px;
  padding: 20px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.card-body {
  font-size: 13px;
  color: #666;
}

.alert-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 16px;
  padding-bottom: 16px;
  border-bottom: 1px solid #F5F5F5;
}

.alert-icon {
  font-size: 24px;
  line-height: 1;
}

.alert-content {
  flex: 1;
}

.alert-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
  margin-bottom: 8px;
}

.alert-tag {
  margin-bottom: 6px;
}

.tag-red {
  display: inline-block;
  background: #FFE7E7;
  color: #FF4D4F;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
}

.alert-desc {
  font-size: 12px;
  color: #999;
}

.stat-grid {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #F5F5F5;
}

.stat-item {
  text-align: center;
  border-right: 1px solid #F0F0F0;
}

.stat-item:last-child {
  border-right: none;
}

.stat-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.suggest-tip {
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
}

.action-btn {
  background: #FAAD14;
  border-color: #FAAD14;
  color: #fff;
}

.action-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.action-item {
  display: flex;
  gap: 10px;
  padding: 10px 0;
  border-bottom: 1px solid #F5F5F5;
}

.action-item:last-child {
  border-bottom: none;
}

.action-num {
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: #1890FF;
  color: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 500;
  flex-shrink: 0;
}

.action-content {
  flex: 1;
}

.action-title {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin-bottom: 4px;
}

.action-desc {
  font-size: 12px;
  color: #999;
  line-height: 1.6;
}

.footer-note {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
}

.tab-switch {
  display: flex;
  gap: 4px;
}

.tab-switch .ant-btn-primary {
  background: #FAAD14;
  border-color: #FAAD14;
}

.trend-info {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.trend-info span {
  display: flex;
  align-items: center;
  gap: 4px;
}

.trend-info span::before {
  content: '';
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 4px;
}

.trend-info span:first-child::before {
  background: #1890FF;
}

.trend-info span:last-child::before {
  background: #13C2C2;
}

.trend-chart {
  height: 220px;
}

.trend-tip {
  background: #FFFBE6;
  border-radius: 4px;
  padding: 8px 12px;
  font-size: 12px;
  color: #876800;
  margin-top: 12px;
  display: flex;
  align-items: flex-start;
  gap: 6px;
}

.result-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
}

.result-card {
  background: #FAFAFA;
  border-radius: 6px;
  padding: 12px;
}

.result-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 6px;
}

.result-value {
  display: flex;
  align-items: baseline;
  gap: 6px;
  margin-bottom: 8px;
}

.big-num {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.small-num {
  font-size: 14px;
  color: #999;
}

.delta {
  font-size: 12px;
  font-weight: 500;
}

.mini-chart {
  height: 50px;
}

.dist-chart {
  height: 240px;
}

.outlier-stats {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 12px;
  margin-bottom: 12px;
}

.outlier-stat {
  display: flex;
  align-items: center;
  gap: 8px;
  background: #FAFAFA;
  border-radius: 6px;
  padding: 10px;
}

.stat-icon {
  width: 32px;
  height: 32px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
  flex-shrink: 0;
}

.red-bg {
  background: #FFE7E7;
}

.yellow-bg {
  background: #FFF7E6;
}

.blue-bg {
  background: #E6F7FF;
}

.outlier-detail {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #F5F5F5;
}

.detail-title {
  font-size: 13px;
  font-weight: 500;
  color: #333;
  margin-bottom: 6px;
}

.detail-col ul {
  margin: 0;
  padding-left: 16px;
}

.detail-col li {
  font-size: 12px;
  color: #666;
  line-height: 1.8;
}

.help-fab {
  position: fixed;
  right: 32px;
  bottom: 80px;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  border: 1px solid #E0E0E0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  color: #1890FF;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
  z-index: 100;
}
</style>
