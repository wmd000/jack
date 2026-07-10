<template>
  <a-drawer
    v-model:open="visible"
    :width="480"
    :closable="false"
    placement="right"
    class="notification-drawer"
    @close="handleClose"
  >
    <div class="notif-header">
      <div class="notif-title">
        <span>通知中心</span>
        <a-badge :count="unreadCount" size="small" :offset="[6, -2]">
          <span></span>
        </a-badge>
      </div>
      <div class="notif-actions">
        <a-button type="link" size="small" class="mark-all-btn" @click="markAllRead">
          <CheckOutlined /> 全部已读
        </a-button>
        <CloseOutlined class="close-icon" @click="handleClose" />
      </div>
    </div>

    <div class="notif-tabs">
      <div
        v-for="tab in tabs"
        :key="tab.key"
        class="notif-tab"
        :class="{ active: activeTab === tab.key }"
        @click="activeTab = tab.key"
      >
        {{ tab.label }}
        <span v-if="tab.key === 'unread'" class="tab-count">({{ unreadCount }})</span>
      </div>
    </div>

    <div class="notif-type-filter">
      <a-button
        v-for="t in typeFilters"
        :key="t.key"
        :type="activeType === t.key ? 'primary' : 'default'"
        size="small"
        class="type-btn"
        :class="t.key"
        :style="t.key !== 'all' && activeType !== t.key ? { borderColor: typeColors[t.key]?.color || '#d9d9d9', color: typeColors[t.key]?.color || '#666' } : {}"
        @click="activeType = t.key"
      >
        {{ t.label }}
      </a-button>
    </div>

    <div class="notif-list">
      <div
        v-for="item in filteredList"
        :key="item.id"
        class="notif-item"
        :class="{ unread: !item.isRead }"
        @click="handleItemClick(item)"
      >
        <div class="notif-row">
          <div class="notif-left">
            <span class="unread-dot" v-if="!item.isRead"></span>
            <span class="notif-type-tag" :style="{ background: typeColors[item.type].bg, color: typeColors[item.type].color }">
              <component :is="typeColors[item.type].icon" />
              {{ typeColors[item.type].label }}
            </span>
          </div>
          <div class="notif-time">{{ formatTime(item.time) }}</div>
        </div>
        <div class="notif-content">
          <div class="notif-desc">{{ item.content }}</div>
        </div>
      </div>

      <div v-if="filteredList.length === 0" class="notif-empty">
        暂无消息
      </div>
    </div>

    <!-- 消息详情抽屉 -->
    <a-drawer
      v-model:open="detailVisible"
      :width="450"
      :closable="false"
      placement="right"
      class="detail-drawer"
      @close="closeDetail"
    >
      <div v-if="currentDetail" class="detail-wrapper">
        <div class="detail-header">
          <LeftOutlined class="back-btn" @click="closeDetail" />
          <span class="detail-title-text">查看详情</span>
          <span class="detail-time">{{ currentDetail.time }}</span>
        </div>

        <div class="detail-body">
          <div class="detail-type-bar" :style="{ background: typeColors[currentDetail.type].bg }">
            <span class="detail-type-tag" :style="{ background: typeColors[currentDetail.type].bg, color: typeColors[currentDetail.type].color }">
              <component :is="typeColors[currentDetail.type].icon" />
              {{ typeColors[currentDetail.type].label }}
            </span>
            <span class="detail-main-title">{{ currentDetail.title }}</span>
          </div>

          <!-- 遮挡提醒详情 -->
          <template v-if="currentDetail.type === 'occlusion'">
            <div class="detail-section">
              <div class="detail-row">
                <span class="detail-label">设备名称</span>
                <span class="detail-value">{{ currentDetail.extra?.deviceName || '-' }}</span>
              </div>
              <div class="detail-row">
                <span class="detail-label">设备序列号</span>
                <span class="detail-value">{{ currentDetail.extra?.deviceSn || '-' }}</span>
                <span class="detail-value ml-8">{{ currentDetail.extra?.deviceGroup || '-' }}</span>
              </div>
            </div>
            <div class="detail-section">
              <div class="section-title">遮挡记录</div>
              <div class="record-list">
                <div
                  v-for="(record, idx) in currentDetail.extra?.records || []"
                  :key="idx"
                  class="record-item"
                >
                  <span class="record-time">[{{ record.time }}]</span>
                  <span class="record-desc">{{ record.desc }}</span>
                </div>
              </div>
            </div>
          </template>

          <!-- 其他类型详情 -->
          <template v-else>
            <div class="detail-section">
              <div class="detail-desc-full">{{ currentDetail.content }}</div>
            </div>
          </template>
        </div>
      </div>
    </a-drawer>
  </a-drawer>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import {
  CloseOutlined,
  CheckOutlined,
  LeftOutlined,
  TeamOutlined,
  ToolOutlined,
  WarningOutlined,
  EyeInvisibleOutlined,
  RobotOutlined
} from '@ant-design/icons-vue'

const props = defineProps<{
  open: boolean
}>()

const emit = defineEmits<{
  (e: 'update:open', val: boolean): void
}>()

const router = useRouter()

const visible = computed({
  get: () => props.open,
  set: (v) => emit('update:open', v)
})

// Tab
const tabs = [
  { key: 'all', label: '全部' },
  { key: 'unread', label: '未读' }
]
const activeTab = ref('all')
const activeType = ref('all')

// 类型颜色与图标配置
const typeColors: Record<string, { label: string; color: string; bg: string; icon: any }> = {
  leader: { label: '呼叫组长', color: '#1890FF', bg: '#E6F7FF', icon: TeamOutlined },
  mechanic: { label: '呼叫机修', color: '#722ED1', bg: '#F9F0FF', icon: ToolOutlined },
  warning: { label: '预警通知', color: '#FA541C', bg: '#FFF2E8', icon: WarningOutlined },
  occlusion: { label: '遮挡提醒', color: '#FAAD14', bg: '#FFFBE6', icon: EyeInvisibleOutlined },
  aiDaily: { label: 'AI日报', color: '#13C2C2', bg: '#E6FFFB', icon: RobotOutlined }
}

const typeFilters = [
  { key: 'all', label: '全部类型' },
  { key: 'leader', label: '呼叫组长' },
  { key: 'mechanic', label: '呼叫机修' },
  { key: 'warning', label: '预警通知' },
  { key: 'occlusion', label: '遮挡提醒' },
  { key: 'aiDaily', label: 'AI日报' }
]

// 消息数据
interface NotificationItem {
  id: number
  type: 'leader' | 'mechanic' | 'warning' | 'occlusion' | 'aiDaily'
  title: string
  content: string
  time: string
  isRead: boolean
  extra?: any
}

const notifList = ref<NotificationItem[]>([
  {
    id: 1,
    type: 'warning',
    title: '预警通知',
    content: '缝制乙工段员工张伟呼叫组长协助处理工艺问题',
    time: '09:32:00',
    isRead: false
  },
  {
    id: 2,
    type: 'mechanic',
    title: '呼叫机修',
    content: '缝制乙工段员工张伟呼叫组长协助处理工艺问题',
    time: '09:15:00',
    isRead: false
  },
  {
    id: 3,
    type: 'mechanic',
    title: '呼叫机修',
    content: '裁剪工段3号机台出现异响，请机修人员前往处理',
    time: '08:55:00',
    isRead: false
  },
  {
    id: 4,
    type: 'occlusion',
    title: '遮挡提醒',
    content: '【摄像头遮挡】1组2位-95104521072摄像头遮挡，请尽快查看，以免影响工序视频准确度~',
    time: '07:00:00',
    isRead: true,
    extra: {
      deviceName: '设备归属 1组',
      deviceSn: '9510451072',
      deviceGroup: '设备归属 1组',
      records: [
        { time: '2026-02-03 07:02:00', desc: '摄像头遮挡，请尽快查看~' },
        { time: '2026-02-03 07:02:00', desc: '摄像头遮挡，请尽快查看~' },
        { time: '2026-02-03 07:02:00', desc: '摄像头遮挡，请尽快查看~' },
        { time: '2026-02-03 07:02:00', desc: '摄像头遮挡，请尽快查看~' },
        { time: '2026-02-03 07:02:00', desc: '摄像头遮挡，请尽快查看~' }
      ]
    }
  },
  {
    id: 5,
    type: 'aiDaily',
    title: 'AI日报',
    content: '2026-06-25 AI日报已生成，点击查看详情~',
    time: '昨天',
    isRead: true,
    extra: { reportDate: '2026-06-25' }
  },
  {
    id: 7,
    type: 'aiDaily',
    title: 'AI日报',
    content: '2026-06-24 AI日报已生成，点击查看详情~',
    time: '前天',
    isRead: true,
    extra: { reportDate: '2026-06-24' }
  },
  {
    id: 8,
    type: 'aiDaily',
    title: 'AI日报',
    content: '2026-06-23 AI日报已生成，点击查看详情~',
    time: '3天前',
    isRead: true,
    extra: { reportDate: '2026-06-23' }
  },
  {
    id: 6,
    type: 'warning',
    title: '预警通知',
    content: '整烫工段产量提升异常，当前119件/天，超出基准35%',
    time: '2026-02-03 07:02:00',
    isRead: true
  }
])

// 未读数量
const unreadCount = computed(() => notifList.value.filter(n => !n.isRead).length)

// 筛选后的列表
const filteredList = computed(() => {
  let result = notifList.value
  if (activeTab.value === 'unread') {
    result = result.filter(n => !n.isRead)
  }
  if (activeType.value !== 'all') {
    result = result.filter(n => n.type === activeType.value)
  }
  return result
})

// 详情弹窗
const detailVisible = ref(false)
const currentDetail = ref<NotificationItem | null>(null)

// 点击消息项
function handleItemClick(item: NotificationItem) {
  if (item.type === 'aiDaily') {
    const reportDate = item.extra?.reportDate || 'today'
    if (!item.isRead) {
      item.isRead = true
    }
    router.push(`/report/ai-detail/${reportDate}`)
    visible.value = false
    return
  }

  if (!item.isRead) {
    item.isRead = true
  }
  currentDetail.value = item
  detailVisible.value = true
}

// 关闭详情
function closeDetail() {
  detailVisible.value = false
  currentDetail.value = null
}

// 全部已读
function markAllRead() {
  notifList.value.forEach(n => { n.isRead = true })
}

// 关闭抽屉
function handleClose() {
  visible.value = false
}

// 时间格式化
function formatTime(t: string): string {
  return t
}
</script>

<style scoped>
:deep(.ant-drawer-body) {
  padding: 0;
}

:deep(.ant-drawer-header) {
  display: none;
}

.notification-drawer {
  background: #fff;
}

.notif-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid #F0F0F0;
}

.notif-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.notif-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.mark-all-btn {
  color: #5486D6;
  padding: 0;
}

.close-icon {
  font-size: 16px;
  color: #999;
  cursor: pointer;
}

.notif-tabs {
  display: flex;
  gap: 20px;
  padding: 12px 20px 0;
  border-bottom: 1px solid #F0F0F0;
}

.notif-tab {
  padding-bottom: 10px;
  font-size: 14px;
  color: #666;
  cursor: pointer;
  position: relative;
}

.notif-tab.active {
  color: #FFA029;
  font-weight: 500;
}

.notif-tab.active::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: #FFA029;
  border-radius: 2px;
}

.tab-count {
  color: #FFA029;
  font-size: 13px;
}

.notif-type-filter {
  display: flex;
  gap: 6px;
  padding: 12px 20px;
  border-bottom: 1px solid #F5F5F5;
  overflow-x: auto;
}

.notif-type-filter::-webkit-scrollbar {
  display: none;
}

.type-btn {
  font-size: 12px;
  border-radius: 4px;
  flex-shrink: 0;
}

.type-btn.ant-btn-primary {
  background: #FFA029;
  border-color: #FFA029;
}

.notif-list {
  max-height: calc(100vh - 200px);
  overflow-y: auto;
  padding: 4px 0;
}

.notif-item {
  padding: 12px 20px;
  cursor: pointer;
  border-bottom: 1px solid #F5F5F5;
  transition: background 0.2s;
}

.notif-item:hover {
  background: #FAFAFA;
}

.notif-item.unread {
  background: #F0F7FF;
}

.notif-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.notif-left {
  display: flex;
  align-items: center;
  gap: 6px;
}

.unread-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #1890FF;
  flex-shrink: 0;
}

.notif-type-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
}

.notif-content {
  margin-left: 12px;
}

.notif-desc {
  font-size: 13px;
  color: #666;
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.notif-item.unread .notif-desc {
  color: #333;
}

.notif-time {
  font-size: 12px;
  color: #999;
}

.notif-empty {
  padding: 60px 0;
  text-align: center;
  color: #999;
  font-size: 13px;
}

/* 详情抽屉 */
:deep(.detail-drawer .ant-drawer-body) {
  padding: 0;
}

:deep(.detail-drawer .ant-drawer-header) {
  display: none;
}

.detail-wrapper {
  display: flex;
  flex-direction: column;
  height: 100%;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 16px;
  border-bottom: 1px solid #F0F0F0;
}

.back-btn {
  font-size: 16px;
  color: #666;
  cursor: pointer;
}

.detail-title-text {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  flex: 1;
}

.detail-time {
  font-size: 12px;
  color: #999;
}

.detail-body {
  flex: 1;
  overflow-y: auto;
}

.detail-type-bar {
  padding: 16px;
  border-radius: 8px 8px 0 0;
}

.detail-type-tag {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 12px;
  font-weight: 500;
  margin-right: 12px;
}

.detail-main-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.detail-section {
  padding: 16px;
  border-bottom: 1px solid #F5F5F5;
}

.detail-section:last-child {
  border-bottom: none;
}

.detail-row {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
  font-size: 13px;
}

.detail-row:last-child {
  margin-bottom: 0;
}

.detail-label {
  color: #999;
  min-width: 70px;
}

.detail-value {
  color: #333;
}

.ml-8 {
  margin-left: 8px;
}

.section-title {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 10px;
}

.record-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.record-item {
  font-size: 12px;
  color: #666;
  line-height: 1.6;
}

.record-time {
  color: #999;
}

.record-desc {
  margin-left: 4px;
}

.detail-desc-full {
  font-size: 14px;
  color: #333;
  line-height: 1.6;
}
</style>
