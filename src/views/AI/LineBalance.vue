<template>
  <div class="line-balance-page">
    <div class="page-header-bar">
      <div class="header-left">
        <span class="line-name">缝制 1 线排位</span>
        <a-button type="link" size="small"><PlusOutlined /></a-button>
      </div>
      <div class="header-right">
        <a-button type="link" size="small">线平衡图 <SwapRightOutlined /></a-button>
        <a-button size="small"><DownOutlined /></a-button>
        <a-button size="small">换款</a-button>
        <a-button type="primary" size="small" style="background: #2f3033; border-color: #2f3033;">保存</a-button>
      </div>
    </div>

    <!-- 顶部指标 -->
    <a-row :gutter="16" style="margin-bottom: 16px;">
      <a-col :span="6">
        <div class="top-metric">
          <div class="top-label">平均工时/节拍</div>
          <div class="top-value">108.32 s</div>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="top-metric">
          <div class="top-label">超过节拍工序</div>
          <div class="top-value">5 项</div>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="top-metric">
          <div class="top-label">瓶颈工序</div>
          <div class="top-value small">套里布、做叉、上里袖、订位</div>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="top-metric">
          <div class="top-label">瓶颈工时</div>
          <div class="top-value orange">336 s</div>
        </div>
      </a-col>
    </a-row>

    <a-row :gutter="16" style="flex: 1; overflow: hidden;">
      <!-- 左侧图表 -->
      <a-col :span="16" style="height: 100%; overflow-y: auto;">
        <div class="chart-panel">
          <div class="chart-header">
            <span class="chart-title">工序节拍分析</span>
            <span>基准节拍：120.88s</span>
            <span>工序总数：15项</span>
          </div>
          <div class="chart-legend">
            <span><span class="dot gray"></span> 单人分配</span>
            <span><span class="dot brown"></span> 多人分配（多色并表示参与人员）</span>
            <span><span class="dot light"></span> 未分配</span>
          </div>
          <div ref="chartRef" style="height: 260px;"></div>

          <div class="selected-process">
            <div class="sel-title">当前选中工序</div>
            <div class="sel-row">
              <span><strong>工序8、裁剪</strong></span>
              <span>工序名称 216s</span>
              <a-tag color="green">多人分配</a-tag>
              <span>3 人</span>
              <span>参与人员 慎仁河、张章、李里</span>
              <span>所属工位 <strong>02</strong></span>
            </div>
          </div>
        </div>
      </a-col>

      <!-- 右侧 TOP5 -->
      <a-col :span="8" style="height: 100%; overflow-y: auto;">
        <div class="top5-panel">
          <div class="top5-title">瓶颈工序 TOP5</div>
          <a-table :columns="top5Columns" :dataSource="top5Data" :pagination="false" size="small">
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'rank'">
                <span style="color: #FFA029; font-weight: 600;">{{ record.rank }}</span>
              </template>
            </template>
          </a-table>
          <a-button type="link" block style="margin-top: 8px;">查看全部工序明细 <RightOutlined /></a-button>
        </div>
      </a-col>
    </a-row>

    <!-- 底部排位 -->
    <div class="bottom-ranking">
      <a-row :gutter="16" style="height: 100%;">
        <a-col :span="8" style="height: 100%;">
          <div class="left-panel">
            <div class="panel-header">
              <span class="panel-title">工序列表</span>
              <div class="legend">
                <span><UserOutlined style="color: #52C41A;" /> 已分配</span>
                <span><TeamOutlined style="color: #FFA029;" /> 已分配多人</span>
                <span><QuestionCircleOutlined style="color: #ccc;" /> 未分配</span>
              </div>
            </div>
            <a-input-search placeholder="搜索工序名称" size="small" style="margin-bottom: 8px;" />
            <div class="process-table-header">
              <span style="width: 40px;">序号</span>
              <span style="flex: 1;">工序</span>
              <span style="width: 60px;">工时</span>
              <span style="width: 40px;">状态</span>
            </div>
            <div class="process-list">
              <div v-for="(item, index) in processList" :key="index" class="process-row">
                <span style="width: 40px; color: #999;">{{ index + 1 }}</span>
                <span style="flex: 1; color: #333;">{{ item.name }}</span>
                <span style="width: 60px; color: #999;">{{ item.time }} s</span>
                <span style="width: 40px;">
                  <UserOutlined v-if="item.status === 1" style="color: #52C41A;" />
                  <TeamOutlined v-else-if="item.status === 2" style="color: #FFA029;" />
                  <QuestionCircleOutlined v-else style="color: #ccc;" />
                </span>
              </div>
            </div>
          </div>
        </a-col>
        <a-col :span="16" style="height: 100%; overflow-y: auto;">
          <div class="right-panel">
            <div class="result-header">
              <span class="result-title">排位结果</span>
              <div class="result-filters">
                <span>工位</span>
                <a-select v-model:value="stationCount" size="small" style="width: 80px;"><a-select-option :value="2">2</a-select-option></a-select>
                <span>人员</span>
                <a-select v-model:value="personCount" size="small" style="width: 80px;"><a-select-option :value="2">2</a-select-option></a-select>
                <span>排布方式</span>
                <a-select v-model:value="layoutMode" size="small" style="width: 100px;"><a-select-option value="Z">Z字</a-select-option></a-select>
              </div>
            </div>
            <div class="station-grid">
              <div v-for="station in stations" :key="station.id" class="station-card">
                <div class="station-header">
                  <span class="station-no">{{ station.id }}</span>
                  <span>设备：{{ station.device }}</span>
                  <SwapOutlined style="margin-left: auto; cursor: pointer; color: #999;" />
                </div>
                <div class="station-field">
                  <span class="field-label">人员：</span>
                  <a-select v-model:value="station.person" size="small" style="flex: 1;"><a-select-option value="1">充盛、种宏梦</a-select-option></a-select>
                </div>
                <div class="station-field">
                  <span class="field-label">工序号：</span>
                  <a-select v-model:value="station.processNo" size="small" style="flex: 1;"><a-select-option value="1">1;2;4</a-select-option></a-select>
                </div>
                <div class="process-tags">
                  <a-tag v-for="(tag, idx) in station.tags" :key="idx" closable style="margin-bottom: 6px;">{{ tag }}</a-tag>
                  <a-button type="dashed" size="small" style="margin-bottom: 6px;"><PlusOutlined /> 添加工序</a-button>
                </div>
                <div class="station-footer">
                  <div class="footer-field"><span>等级要求：</span><a-select v-model:value="station.level" size="small" style="width: 80px;"><a-select-option value="A">A</a-select-option></a-select></div>
                  <div class="footer-field"><span>总工时：</span><a-input-number v-model:value="station.totalTime" size="small" style="width: 70px;" /><span>s</span></div>
                </div>
              </div>
            </div>
            <div class="result-summary">
              <span>共 6 个工位</span><span>总工时：868s</span><span>平均工时：143s/工位</span>
            </div>
          </div>
        </a-col>
      </a-row>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'
import * as echarts from 'echarts'
import {
  PlusOutlined,
  SwapRightOutlined,
  DownOutlined,
  RightOutlined,
  UserOutlined,
  TeamOutlined,
  QuestionCircleOutlined,
  SwapOutlined
} from '@ant-design/icons-vue'

const stationCount = ref(2)
const personCount = ref(2)
const layoutMode = ref('Z')

const top5Columns = [
  { title: '排名', key: 'rank', width: 50 },
  { title: '工序名称', dataIndex: 'name' },
  { title: '工时', dataIndex: 'time', width: 80 },
  { title: '参与人数', dataIndex: 'people', width: 80 }
]

const top5Data = [
  { rank: 1, name: '套里布、做衬、', time: '336s', people: '3人' },
  { rank: 2, name: '套里布、做衬、', time: '336s', people: '2人' },
  { rank: 3, name: '拼面后中、做叉', time: '336s', people: '2人' },
  { rank: 4, name: '套里布、做衬、', time: '336s', people: '2人' },
  { rank: 5, name: '拼面后中、做叉', time: '336s', people: '2人' }
]

const processList = [
  { name: '拼里布后中、肩侧缝放洗水标', time: 30, status: 1 },
  { name: '拼面后中、做叉', time: 30, status: 2 },
  { name: '订标，接挂面', time: 30, status: 1 },
  { name: '拼接袖、做叉、套叉', time: 138, status: 1 },
  { name: '拼厘米袖底缝、接袖口', time: 30, status: 2 },
  { name: '车前省', time: 30, status: 1 },
  { name: '拼面布肩侧缝', time: 30, status: 2 },
  { name: '模板做袋盖', time: 30, status: 1 }
]

const stations = ref([
  { id: '01', device: 'X1-2512455547', person: '1', processNo: '1', tags: ['上摆布、封口封口封口封口封口', '四线锁边车锁里布罩杯口透明...', '面兜门襟、领圈面兜门襟、领圈面兜门襟、领圈面', '面兜门襟、...'], level: 'A', totalTime: 88 },
  { id: '02', device: 'X1-2512455547', person: '1', processNo: '1', tags: ['上摆布、封口封口封口封口封口', '四线锁边车锁里布罩杯口透明...', '面兜门襟、领圈面兜门襟、领圈面兜门襟、领圈面', '面兜门襟、...'], level: 'A', totalTime: 88 },
  { id: '03', device: 'X1-2512457891', person: '1', processNo: '1', tags: ['上摆布、封口封口封口封口封口', '四线锁边车锁里布罩杯口透明...'], level: 'A', totalTime: 88 },
  { id: '04', device: 'X1-2512439021', person: '1', processNo: '1', tags: ['上摆布、封口封口封口封口封口', '四线锁边车锁里布罩杯口透明...'], level: 'A', totalTime: 88 }
])

const chartRef = ref<HTMLElement>()
let chartInstance: echarts.ECharts | null = null

onMounted(() => {
  if (chartRef.value) {
    chartInstance = echarts.init(chartRef.value)
    chartInstance.setOption({
      tooltip: { trigger: 'axis' },
      grid: { left: '3%', right: '4%', bottom: '3%', top: '15%', containLabel: true },
      xAxis: {
        type: 'category',
        data: ['订扣', '拼面后中\n做叉', '中烫', '整烫', '套里布', '拼面布肩\n侧缝', '模板做袋\n盖', '裁剪', '包装', '锁眼'],
        axisLine: { lineStyle: { color: '#E8E8E8' } },
        axisLabel: { color: '#666', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        name: '工时（秒）',
        nameTextStyle: { color: '#999', fontSize: 11 },
        axisLine: { show: false },
        splitLine: { lineStyle: { color: '#F0F0F0' } },
        axisLabel: { color: '#666' }
      },
      series: [
        {
          type: 'bar',
          data: [
            { value: 50, itemStyle: { color: '#D9B8A7' } },
            { value: 80, itemStyle: { color: '#D9B8A7' } },
            { value: 100, itemStyle: { color: '#D9B8A7' } },
            { value: 110, itemStyle: { color: '#D9B8A7' } },
            { value: 160, itemStyle: { color: '#E8D5C4' } },
            { value: 180, itemStyle: { color: '#E8D5C4' } },
            { value: 220, itemStyle: { color: '#D9B8A7' } },
            { value: 260, itemStyle: { color: '#C49A7C' } },
            { value: 310, itemStyle: { color: '#E8E8E8' } },
            { value: 370, itemStyle: { color: '#E8E8E8' } }
          ],
          barWidth: '50%',
          markLine: {
            symbol: 'none',
            data: [{ yAxis: 120.88, lineStyle: { color: '#FFA029', type: 'dashed' }, label: { formatter: '基准节拍线: 120.88', color: '#FFA029' } }]
          }
        }
      ]
    })
  }
})

onUnmounted(() => {
  chartInstance?.dispose()
})
</script>

<style scoped>
.line-balance-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 12px;
  overflow-y: auto;
}

.page-header-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 12px 16px;
  border-radius: 12px;
}

.header-left { display: flex; align-items: center; gap: 8px; }
.line-name { color: #FFA029; font-weight: 600; font-size: 15px; }
.header-right { display: flex; align-items: center; gap: 8px; }

.top-metric {
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.top-label { font-size: 12px; color: #999; }
.top-value { font-size: 20px; font-weight: 600; color: #333; }
.top-value.small { font-size: 14px; }
.top-value.orange { color: #FFA029; }

.chart-panel, .top5-panel {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  height: 100%;
}
.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: #666;
  margin-bottom: 8px;
}
.chart-title { font-weight: 600; color: #333; }
.chart-legend {
  display: flex;
  gap: 16px;
  font-size: 12px;
  color: #666;
  margin-bottom: 8px;
}
.dot { display: inline-block; width: 10px; height: 10px; border-radius: 2px; margin-right: 4px; }
.dot.gray { background: #D9B8A7; }
.dot.brown { background: #C49A7C; }
.dot.light { background: #E8E8E8; }

.selected-process {
  margin-top: 12px;
  padding: 12px;
  background: #FAFAFA;
  border-radius: 8px;
}
.sel-title { font-size: 13px; font-weight: 600; margin-bottom: 8px; }
.sel-row {
  display: flex;
  align-items: center;
  gap: 24px;
  font-size: 13px;
  color: #666;
}

.top5-title { font-weight: 600; margin-bottom: 12px; }

.bottom-ranking {
  flex: 1;
  min-height: 300px;
}

.left-panel, .right-panel {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
}
.panel-title { font-weight: 600; }
.legend { display: flex; gap: 12px; font-size: 12px; color: #999; }

.process-table-header {
  display: flex;
  padding: 8px 0;
  border-bottom: 1px solid #F0F0F0;
  font-size: 12px;
  color: #999;
}
.process-list { flex: 1; overflow-y: auto; }
.process-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #F5F5F5;
  font-size: 13px;
}

.result-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}
.result-title { font-weight: 600; }
.result-filters {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  color: #666;
}

.station-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.station-card {
  border: 1px solid #F0F0F0;
  border-radius: 8px;
  padding: 12px;
  background: #FAFAFA;
}

.station-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-size: 13px;
  color: #666;
}
.station-no { color: #FFA029; font-weight: 600; }

.station-field {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 13px;
}
.field-label { color: #999; white-space: nowrap; }

.process-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-bottom: 10px;
}

.station-footer {
  display: flex;
  gap: 12px;
}
.footer-field {
  display: flex;
  align-items: center;
  gap: 4px;
  font-size: 12px;
  color: #999;
}

.result-summary {
  display: flex;
  gap: 40px;
  margin-top: 16px;
  padding-top: 12px;
  border-top: 1px solid #F0F0F0;
  font-size: 13px;
  color: #666;
}
</style>
