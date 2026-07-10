<template>
  <div class="notify-preview-page">
    <div class="page-header">
      <h2 class="page-title">消息通知短信预览</h2>
      <div class="type-tabs">
        <a-radio-group v-model:value="activeType" button-style="solid">
          <a-radio-button v-for="t in notifyTypes" :key="t.key" :value="t.key">
            <component :is="t.icon" class="tab-icon" />
            {{ t.label }}
          </a-radio-button>
        </a-radio-group>
      </div>
    </div>

    <div class="phone-wrap">
      <div class="phone">
        <div class="phone-notch"></div>

        <div class="phone-status-bar">
          <span class="status-time">9:41</span>
          <div class="status-right">
            <span class="status-signal">●●●●</span>
            <span class="status-wifi">📶</span>
            <span class="status-battery">🔋</span>
          </div>
        </div>

        <div class="sms-app">
          <div class="sms-header">
            <div class="sms-header-left">
              <LeftOutlined />
            </div>
            <div class="sms-header-title">短信</div>
            <div class="sms-header-right">
              <MoreOutlined />
            </div>
          </div>

          <div class="sms-list">
            <div
              v-for="(msg, idx) in currentMessages"
              :key="idx"
              class="sms-item"
              :class="{ 'sms-received': msg.from === 'sys', 'sms-sent': msg.from === 'me' }"
            >
              <template v-if="msg.from === 'sys'">
                <div class="sms-bubble">
                  <div class="sms-content">{{ msg.content }}</div>
                  <div v-if="msg.link" class="sms-link">{{ msg.link }}</div>
                  <div class="sms-time">{{ msg.time }}</div>
                </div>
              </template>
              <template v-else>
                <div class="sms-bubble">
                  <div class="sms-content">{{ msg.content }}</div>
                  <div class="sms-time">{{ msg.time }}</div>
                </div>
              </template>
            </div>
          </div>

          <div class="sms-input-bar">
            <div class="input-field">
              <span class="input-placeholder">iMessage 信息</span>
            </div>
            <div class="input-icon">
              <AudioOutlined />
            </div>
          </div>
        </div>

        <div class="phone-home-bar"></div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import {
  LeftOutlined,
  MoreOutlined,
  AudioOutlined,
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

interface SmsMessage {
  from: 'sys' | 'me'
  content: string
  link?: string
  time: string
}

const messagesMap: Record<string, SmsMessage[]> = {
  leader: [
    {
      from: 'sys',
      content: '【杰克科技】呼叫组长：一组工位A3赵伍娇呼叫组长协助处理问题，请您尽快前往处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午8:42'
    },
    {
      from: 'sys',
      content: '【杰克科技】呼叫组长：E30组工位B5李明呼叫组长协助处理物料问题，请您尽快前往处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午9:15'
    }
  ],
  mechanic: [
    {
      from: 'sys',
      content: '【杰克科技】呼叫机修：E30组工位A3赵伍娇呼叫机修处理问题，请您尽快前往处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午8:30'
    },
    {
      from: 'sys',
      content: '【杰克科技】呼叫机修：缝制2线工位C2张平呼叫机修处理缝纫机故障，请尽快处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午10:22'
    }
  ],
  warning: [
    {
      from: 'sys',
      content: '【杰克科技】预警通知：检测到缝制e1产线工位A3赵伍娇效率较低，请及时关注处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午9:05'
    },
    {
      from: 'sys',
      content: '【杰克科技】预警通知：缝制1线整体效率低于目标值42%，建议关注产线状态，详情请查看',
      link: 'http://aitu.d.com',
      time: '下午2:30'
    }
  ],
  occlusion: [
    {
      from: 'sys',
      content: '【杰克科技】遮挡提醒：E30组工位A3在2026年2月3日7时2分0秒时时画面出现遮挡，可能影响识别准确率，请尽快检查处理，详情请查看',
      link: 'http://aitu.d.com',
      time: '上午7:02'
    }
  ],
  aiDaily: [
    {
      from: 'sys',
      content: '【杰克科技】2026年2月3日的AI日报已生成，点击查看生产分析与关键数据',
      link: 'http://aitu.d.com',
      time: '上午7:00'
    },
    {
      from: 'sys',
      content: '【杰克科技】2026年2月2日的AI日报已生成，点击查看生产分析与关键数据',
      link: 'http://aitu.d.com',
      time: '昨天 上午7:00'
    }
  ]
}

const currentMessages = computed(() => messagesMap[activeType.value] || [])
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

.phone-wrap {
  display: flex;
  justify-content: center;
  padding: 20px;
}

.phone {
  width: 340px;
  height: 680px;
  background: #fff;
  border-radius: 44px;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border: 10px solid #1A1A2E;
}

.phone-notch {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 130px;
  height: 28px;
  background: #1A1A2E;
  border-radius: 0 0 18px 18px;
  z-index: 10;
}

.phone-status-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 24px 4px;
  background: #fff;
  font-size: 12px;
  font-weight: 600;
  color: #1A1A2E;
  flex-shrink: 0;
  padding-top: 32px;
}

.status-time {
  font-weight: 700;
  font-size: 13px;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
}

.sms-app {
  flex: 1;
  display: flex;
  flex-direction: column;
  background: #fff;
}

.sms-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 8px 16px;
  background: #fff;
  flex-shrink: 0;
}

.sms-header-left,
.sms-header-right {
  width: 32px;
  color: #007AFF;
  font-size: 18px;
}

.sms-header-title {
  font-size: 17px;
  font-weight: 600;
  color: #1A1A2E;
}

.sms-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  background: #fff;
}

.sms-item {
  display: flex;
  max-width: 80%;
}

.sms-received {
  align-self: flex-start;
}

.sms-sent {
  align-self: flex-end;
}

.sms-bubble {
  padding: 10px 14px;
  border-radius: 18px;
  font-size: 14px;
  line-height: 1.5;
  position: relative;
  word-break: break-all;
}

.sms-received .sms-bubble {
  background: #E9E9EB;
  color: #1A1A2E;
  border-top-left-radius: 4px;
}

.sms-sent .sms-bubble {
  background: #007AFF;
  color: #fff;
  border-top-right-radius: 4px;
}

.sms-content {
  font-size: 14px;
  line-height: 1.6;
}

.sms-link {
  margin-top: 6px;
  font-size: 12px;
  color: #007AFF;
  word-break: break-all;
  text-decoration: underline;
}

.sms-sent .sms-link {
  color: rgba(255, 255, 255, 0.9);
}

.sms-time {
  margin-top: 4px;
  font-size: 10px;
  color: rgba(0, 0, 0, 0.4);
  text-align: right;
}

.sms-sent .sms-time {
  color: rgba(255, 255, 255, 0.7);
}

.sms-input-bar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  background: #fff;
  border-top: 1px solid #F0F0F0;
  flex-shrink: 0;
}

.input-field {
  flex: 1;
  padding: 8px 14px;
  background: #F0F0F0;
  border-radius: 18px;
}

.input-placeholder {
  font-size: 14px;
  color: #999;
}

.input-icon {
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #007AFF;
  font-size: 20px;
}

.phone-home-bar {
  width: 130px;
  height: 5px;
  background: #1A1A2E;
  border-radius: 3px;
  margin: 8px auto;
  flex-shrink: 0;
}
</style>
