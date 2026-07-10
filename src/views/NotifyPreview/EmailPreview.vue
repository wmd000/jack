<template>
  <div class="notify-preview-page">
    <div class="page-header">
      <h2 class="page-title">消息通知邮件预览</h2>
      <div class="type-tabs">
        <a-radio-group v-model:value="activeType" button-style="solid">
          <a-radio-button v-for="t in notifyTypes" :key="t.key" :value="t.key">
            <component :is="t.icon" class="tab-icon" />
            {{ t.label }}
          </a-radio-button>
        </a-radio-group>
      </div>
    </div>

    <div class="email-wrap">
      <div class="email-box">
        <div class="email-header">
          <div class="email-subject">
            <span class="subject-tag" :style="{ background: currentTypeInfo.color }">
              <component :is="currentTypeInfo.icon" />
            </span>
            <span class="subject-text">{{ currentTypeInfo.label }}通知</span>
          </div>
          <div class="email-meta">
            <div class="meta-row">
              <span class="meta-label">发件人</span>
              <span class="meta-value">杰克科技 &lt;noreply@jacktech.com&gt;</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">收件人</span>
              <span class="meta-value">{{ recipientEmail }}</span>
            </div>
            <div class="meta-row">
              <span class="meta-label">时&nbsp;&nbsp;&nbsp;&nbsp;间</span>
              <span class="meta-value">{{ currentEmailData.time }}</span>
            </div>
          </div>
        </div>

        <div class="email-body">
          <div class="email-greeting">您好，</div>

          <div class="email-content">
            <div class="content-title">{{ currentEmailData.title }}</div>
            <div class="content-desc">{{ currentEmailData.description }}</div>

            <div class="info-table">
              <div
                v-for="(item, idx) in currentEmailData.infoList"
                :key="idx"
                class="info-row"
              >
                <span class="info-label">{{ item.label }}</span>
                <span class="info-value">{{ item.value }}</span>
              </div>
            </div>
          </div>

          <div class="email-cta">
            <a
              :href="currentEmailData.link"
              class="cta-btn"
              :style="{ background: currentTypeInfo.color }"
              target="_blank"
            >
              查看详情
            </a>
          </div>

          <div class="email-footer">
            <p>此邮件由系统自动发送，请勿直接回复。</p>
            <p class="footer-company">杰克科技股份有限公司</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  TeamOutlined,
  ToolOutlined,
  WarningOutlined,
  EyeOutlined,
  BarChartOutlined
} from '@ant-design/icons-vue'

interface NotifyType {
  key: string
  label: string
  color: string
  icon: any
}

const notifyTypes: NotifyType[] = [
  { key: 'leader', label: '呼叫组长', color: '#1890FF', icon: TeamOutlined },
  { key: 'mechanic', label: '呼叫机修', color: '#722ED1', icon: ToolOutlined },
  { key: 'warning', label: '预警通知', color: '#FA541C', icon: WarningOutlined },
  { key: 'occlusion', label: '遮挡提醒', color: '#13C2C2', icon: EyeOutlined },
  { key: 'aiDaily', label: 'AI日报', color: '#52C41A', icon: BarChartOutlined }
]

const activeType = ref('leader')
const recipientEmail = ref('zhangsan@example.com')

const currentTypeInfo = computed(() => {
  return notifyTypes.find(t => t.key === activeType.value) || notifyTypes[0]
})

interface EmailData {
  time: string
  title: string
  description: string
  infoList: { label: string; value: string }[]
  link: string
}

const emailDataMap: Record<string, EmailData> = {
  leader: {
    time: '2026-02-03 08:42:15',
    title: '呼叫组长协助',
    description: '您有一条新的呼叫组长请求，请及时前往处理：',
    infoList: [
      { label: '呼叫工位', value: '一组 · 工位A3' },
      { label: '呼叫人员', value: '赵伍娇' },
      { label: '问题类型', value: '物料问题协助' },
      { label: '呼叫时间', value: '2026-02-03 08:42:10' }
    ],
    link: 'http://aitu.d.com'
  },
  mechanic: {
    time: '2026-02-03 08:30:22',
    title: '呼叫机修处理',
    description: '您有一条新的机修呼叫请求，请及时前往处理：',
    infoList: [
      { label: '所属组别', value: 'E30组' },
      { label: '工位编号', value: '工位A3' },
      { label: '呼叫人员', value: '赵伍娇' },
      { label: '设备类型', value: '缝纫机' },
      { label: '问题描述', value: '设备故障，无法正常运行' }
    ],
    link: 'http://aitu.d.com'
  },
  warning: {
    time: '2026-02-03 09:05:33',
    title: '效率异常预警',
    description: '系统检测到以下效率异常情况，请及时关注处理：',
    infoList: [
      { label: '所属产线', value: '缝制E1产线' },
      { label: '工位编号', value: '工位A3' },
      { label: '员工姓名', value: '赵伍娇' },
      { label: '当前效率', value: '45%（低于目标值55%）' },
      { label: '持续时长', value: '32分钟' },
      { label: '建议措施', value: '及时查看并进行现场指导' }
    ],
    link: 'http://aitu.d.com'
  },
  occlusion: {
    time: '2026-02-03 07:02:05',
    title: '摄像头遮挡提醒',
    description: '系统检测到摄像头画面出现遮挡，可能影响AI识别准确率，请尽快检查处理：',
    infoList: [
      { label: '所属组别', value: 'E30组' },
      { label: '工位编号', value: '工位A3' },
      { label: '遮挡时间', value: '2026年2月3日 7时2分0秒' },
      { label: '影响范围', value: '工序视频识别、动作分析' },
      { label: '处理建议', value: '前往现场检查摄像头位置及遮挡物' }
    ],
    link: 'http://aitu.d.com'
  },
  aiDaily: {
    time: '2026-02-03 07:00:00',
    title: 'AI日报已生成',
    description: '2026年2月3日的AI日报已生成，以下是关键数据摘要：',
    infoList: [
      { label: '统计日期', value: '2026-02-03' },
      { label: '整体效率', value: '48%（↓9%）' },
      { label: 'UPH', value: '7件/小时（↓18）' },
      { label: 'AI评分', value: '40分（较昨日下降22分）' },
      { label: '产线健康度', value: '高风险' },
      { label: '最关注事件', value: '平车定位/退口位+缝制并固定袖口效率异常' }
    ],
    link: 'http://aitu.d.com'
  }
}

const currentEmailData = computed(() => emailDataMap[activeType.value] || emailDataMap.leader)
</script>

<style scoped>
.notify-preview-page {
  min-height: calc(100vh - 80px);
  background: #F0F2F5;
  padding: 24px;
  border-radius: 8px;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #1A1A2E;
  margin: 0 0 16px 0;
}

.type-tabs {
  display: flex;
  gap: 8px;
}

.tab-icon {
  margin-right: 4px;
  font-size: 14px;
}

.email-wrap {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.email-box {
  width: 100%;
  max-width: 720px;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  overflow: hidden;
}

.email-header {
  padding: 20px 28px;
  border-bottom: 1px solid #F0F0F0;
  background: #FAFAFA;
}

.email-subject {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
}

.subject-tag {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  font-size: 18px;
}

.subject-text {
  font-size: 18px;
  font-weight: 600;
  color: #1A1A2E;
}

.email-meta {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.meta-row {
  display: flex;
  align-items: center;
  gap: 12px;
  font-size: 13px;
}

.meta-label {
  color: #999;
  width: 60px;
  flex-shrink: 0;
}

.meta-value {
  color: #333;
}

.email-body {
  padding: 28px;
}

.email-greeting {
  font-size: 14px;
  color: #333;
  margin-bottom: 16px;
}

.email-content {
  background: #F9F9F9;
  border-radius: 8px;
  padding: 20px;
  margin-bottom: 24px;
}

.content-title {
  font-size: 16px;
  font-weight: 600;
  color: #1A1A2E;
  margin-bottom: 8px;
}

.content-desc {
  font-size: 13px;
  color: #666;
  margin-bottom: 16px;
  line-height: 1.6;
}

.info-table {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  font-size: 13px;
}

.info-label {
  color: #999;
  width: 90px;
  flex-shrink: 0;
}

.info-value {
  color: #333;
  flex: 1;
  line-height: 1.5;
}

.email-cta {
  text-align: center;
  margin-bottom: 32px;
}

.cta-btn {
  display: inline-block;
  padding: 10px 32px;
  color: #fff;
  text-decoration: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 500;
  transition: opacity 0.2s;
}

.cta-btn:hover {
  opacity: 0.9;
}

.email-footer {
  border-top: 1px solid #F0F0F0;
  padding-top: 20px;
  text-align: center;
}

.email-footer p {
  margin: 4px 0;
  font-size: 12px;
  color: #999;
}

.footer-company {
  font-weight: 500;
  color: #666 !important;
}
</style>
