<template>
  <div class="notify-log">
    <!-- 页面标题 -->
    <div class="page-header">
      <div>
        <h2 class="page-title">消息通知日志</h2>
        <div class="page-subtitle">记录所有推送通知的发送状态与详情</div>
      </div>
    </div>

    <!-- 统计卡片 -->
    <div class="stats-row">
      <div class="stat-card">
        <span class="stat-value">{{ stats.total }}</span>
        <span class="stat-label">总推送</span>
      </div>
      <div class="stat-card">
        <span class="stat-value" style="color: #52C41A;">{{ stats.success }}</span>
        <span class="stat-label">成功</span>
      </div>
      <div class="stat-card">
        <span class="stat-value" style="color: #FF4D4F;">{{ stats.fail }}</span>
        <span class="stat-label">失败</span>
      </div>
      <div class="stat-card">
        <span class="stat-value">{{ stats.filtered }}</span>
        <span class="stat-label">筛选结果</span>
      </div>
    </div>

    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-tabs">
        <a-button
          v-for="tab in typeTabs"
          :key="tab.key"
          :type="activeType === tab.key ? 'primary' : 'default'"
          size="small"
          @click="activeType = tab.key"
        >
          {{ tab.label }}
        </a-button>
      </div>
      <div class="filter-right">
        <a-select v-model:value="activeStatus" style="width: 100px;" size="small">
          <a-select-option value="all">全部状态</a-select-option>
          <a-select-option value="success">成功</a-select-option>
          <a-select-option value="fail">失败</a-select-option>
        </a-select>
        <a-input-search
          v-model:value="searchKeyword"
          placeholder="搜索消息内容或通知人..."
          style="width: 220px;"
          size="small"
          @search="handleSearch"
        />
      </div>
    </div>

    <!-- 数据表格 -->
    <div class="table-card">
      <a-table
        :columns="columns"
        :data-source="filteredData"
        :pagination="false"
        :row-key="(record: any) => record.id"
        size="middle"
      >
        <template #bodyCell="{ column, record }">
          <!-- 通知类型列 -->
          <template v-if="column.key === 'type'">
            <span class="type-dot" :style="{ background: getTypeColor(record.type) }"></span>
            <span>{{ record.typeLabel }}</span>
          </template>

          <!-- 通知渠道列 -->
          <template v-if="column.key === 'channel'">
            <div class="channel-list">
              <span v-for="ch in record.channels" :key="ch" class="channel-tag">{{ ch }}</span>
            </div>
          </template>

          <!-- 推送状态列 -->
          <template v-if="column.key === 'status'">
            <span class="status-text" :class="record.status">
              <CheckCircleOutlined v-if="record.status === 'success'" style="margin-right: 4px;" />
              <CloseCircleOutlined v-else style="margin-right: 4px;" />
              {{ record.status === 'success' ? '成功' : '失败' }}
            </span>
          </template>
        </template>
      </a-table>

      <!-- 分页 -->
      <div class="pagination-bar">
        <a-pagination
          v-model:current="pagination.current"
          v-model:page-size="pagination.pageSize"
          :total="pagination.total"
          show-size-changer
          show-quick-jumper
          :page-size-options="['10', '20', '50']"
          @change="handlePageChange"
          @show-size-change="handleSizeChange"
        />
      </div>
    </div>

    <!-- 底部统计 -->
    <div class="bottom-summary">
      共 {{ stats.total }} 条记录，成功 {{ stats.success }} 条，失败 {{ stats.fail }} 条
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, reactive } from 'vue'
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons-vue'

// 类型标签配置
const typeConfig: Record<string, { label: string; color: string }> = {
  leader: { label: '呼叫组长', color: '#1890FF' },
  mechanic: { label: '呼叫机修', color: '#722ED1' },
  warning: { label: '预警通知', color: '#FA541C' },
  occlusion: { label: '遮挡提醒', color: '#FAAD14' },
  aiDaily: { label: 'AI日报', color: '#13C2C2' }
}

// 筛选状态
const activeType = ref('all')
const activeStatus = ref('all')
const searchKeyword = ref('')

// 类型Tab
const typeTabs = [
  { key: 'all', label: '全部' },
  { key: 'leader', label: '呼叫组长' },
  { key: 'mechanic', label: '呼叫机修' },
  { key: 'warning', label: '预警通知' },
  { key: 'occlusion', label: '遮挡提醒' },
  { key: 'aiDaily', label: 'AI日报' }
]

// 表格列定义
const columns = [
  { title: '通知类型', key: 'type', dataIndex: 'type', width: 120 },
  { title: '推送消息内容', key: 'content', dataIndex: 'content', ellipsis: true },
  { title: '通知时间', key: 'time', dataIndex: 'time', width: 160 },
  { title: '通知人', key: 'notifier', dataIndex: 'notifier', width: 100 },
  { title: '通知渠道', key: 'channel', dataIndex: 'channel', width: 140 },
  { title: '推送状态', key: 'status', dataIndex: 'status', width: 100, align: 'center' as const }
]

// 模拟数据
const allData = ref([
  {
    id: 1,
    type: 'leader',
    typeLabel: '呼叫组长',
    content: '缝制乙工段员工张伟呼叫组长协助处理工艺问题',
    time: '2026-07-01 09:32:00',
    notifier: '李建国',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 2,
    type: 'leader',
    typeLabel: '呼叫组长',
    content: '缝制乙工段员工张伟呼叫组长协助处理工艺问题',
    time: '2026-07-01 09:15:00',
    notifier: '李建国',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 3,
    type: 'mechanic',
    typeLabel: '呼叫机修',
    content: '裁剪工段3号机台出现异响，请机修人员前往处理',
    time: '2026-07-01 08:55:00',
    notifier: '王师傅',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 4,
    type: 'occlusion',
    typeLabel: '遮挡提醒',
    content: '【摄像头遮挡】1组2位-95104521072摄像头遮挡，请尽快查看，以免影响工序视频准确度~',
    time: '2026-07-01 07:00:00',
    notifier: '赵管理员',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 5,
    type: 'aiDaily',
    typeLabel: 'AI日报',
    content: '2026-06-25 AI日报已生成，点击查看详情~',
    time: '2026-06-25 07:00:00',
    notifier: '全体管理员',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 6,
    type: 'warning',
    typeLabel: '预警通知',
    content: '整烫工段产量提升异常，当前119件/天，超出基准35%',
    time: '2026-02-03 07:02:00',
    notifier: '陈厂长',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  },
  {
    id: 7,
    type: 'mechanic',
    typeLabel: '呼叫机修',
    content: '锁边工段5号机台故障，需要机修人员紧急处理',
    time: '2026-07-01 10:12:00',
    notifier: '王师傅',
    channels: ['短信', 'app', 'pc'],
    status: 'fail'
  },
  {
    id: 8,
    type: 'occlusion',
    typeLabel: '遮挡提醒',
    content: '【摄像头遮挡】2组1位-95104521089摄像头遮挡，请尽快查看',
    time: '2026-07-01 11:30:00',
    notifier: '赵管理员',
    channels: ['短信', 'app', 'pc'],
    status: 'success'
  }
])

// 分页
const pagination = reactive({
  current: 1,
  pageSize: 10,
  total: 15
})

// 统计数据
const stats = computed(() => {
  const total = allData.value.length
  const success = allData.value.filter(d => d.status === 'success').length
  const fail = allData.value.filter(d => d.status === 'fail').length
  const filtered = filteredData.value.length
  return { total, success, fail, filtered }
})

// 筛选后的数据
const filteredData = computed(() => {
  let result = allData.value

  // 按类型筛选
  if (activeType.value !== 'all') {
    result = result.filter(d => d.type === activeType.value)
  }

  // 按状态筛选
  if (activeStatus.value !== 'all') {
    result = result.filter(d => d.status === activeStatus.value)
  }

  // 按关键词搜索
  if (searchKeyword.value.trim()) {
    const kw = searchKeyword.value.trim().toLowerCase()
    result = result.filter(d =>
      d.content.toLowerCase().includes(kw) ||
      d.notifier.toLowerCase().includes(kw)
    )
  }

  return result
})

// 获取类型颜色
function getTypeColor(type: string): string {
  return typeConfig[type]?.color || '#999'
}

// 搜索
function handleSearch() {
  pagination.current = 1
}

// 分页变化
function handlePageChange(page: number) {
  pagination.current = page
}

// 每页条数变化
function handleSizeChange(_current: number, size: number) {
  pagination.pageSize = size
  pagination.current = 1
}
</script>

<style scoped>
.notify-log {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #1A1A2E;
  margin: 0;
}

.page-subtitle {
  font-size: 13px;
  color: #999;
  margin-top: 4px;
}

.stats-row {
  display: flex;
  gap: 16px;
}

.stat-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  min-width: 100px;
}

.stat-value {
  font-size: 24px;
  font-weight: 700;
  color: #333;
}

.stat-label {
  font-size: 13px;
  color: #666;
}

.filter-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  border-radius: 12px;
  padding: 12px 16px;
}

.filter-tabs {
  display: flex;
  gap: 8px;
}

.filter-tabs .ant-btn-primary {
  background: #FFA029;
  border-color: #FFA029;
}

.filter-right {
  display: flex;
  gap: 12px;
  align-items: center;
}

.table-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
}

.type-dot {
  display: inline-block;
  width: 8px;
  height: 8px;
  border-radius: 50%;
  margin-right: 8px;
}

.channel-list {
  display: flex;
  gap: 6px;
}

.channel-tag {
  font-size: 12px;
  color: #5486D6;
  background: #F0F5FF;
  padding: 2px 8px;
  border-radius: 4px;
}

.status-text {
  display: inline-flex;
  align-items: center;
  font-size: 13px;
}

.status-text.success {
  color: #52C41A;
}

.status-text.fail {
  color: #FF4D4F;
}

.pagination-bar {
  display: flex;
  justify-content: flex-end;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}

.bottom-summary {
  font-size: 13px;
  color: #999;
  text-align: center;
  padding: 8px 0;
}
</style>
