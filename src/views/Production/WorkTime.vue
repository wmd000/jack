<template>
  <div class="page">
    <div class="setting-card">
      <div class="setting-row">
        <span class="label">工作时间设置</span>
        <span class="value">08:00-17:00</span>
        <a-button type="link" size="small"><EditOutlined /></a-button>
      </div>
    </div>

    <div class="week-tabs">
      <div class="week-tab" v-for="(d, i) in days" :key="i" :class="{ active: i === 0 }">
        <div class="day-name">{{ d.name }}</div>
        <div class="day-hours">{{ d.hours }}</div>
      </div>
      <a-space style="margin-left: auto;">
        <a-button class="rest-btn">休息</a-button>
        <a-button type="primary" class="work-btn">工作</a-button>
      </a-space>
    </div>

    <div class="time-list">
      <div class="time-item" v-for="(t, i) in times" :key="i">
        <div class="time-tag" :class="t.type">
          <CalendarOutlined v-if="t.type === 'work'" />
          <CoffeeOutlined v-else />
          <span>{{ t.type === 'work' ? '工作' : '休息' }}</span>
        </div>
        <div class="time-range">{{ t.range }}</div>
        <div class="time-actions">
          <a-button type="link" size="small" v-if="t.type === 'work'">休息</a-button>
          <a-button type="link" size="small" v-else>工作</a-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { EditOutlined, CalendarOutlined, CoffeeOutlined } from '@ant-design/icons-vue'

const days = [
  { name: '周一', hours: '8 h' },
  { name: '周二', hours: '8 h' },
  { name: '周三', hours: '8 h' },
  { name: '周四', hours: '8 h' },
  { name: '周五', hours: '8 h' },
  { name: '周六', hours: '8 h' },
  { name: '周日', hours: '0 h' }
]

const times = [
  { type: 'work', range: '08:00-09:00' },
  { type: 'work', range: '09:00-10:00' },
  { type: 'work', range: '10:00-11:00' },
  { type: 'work', range: '11:00-12:00' },
  { type: 'rest', range: '12:00-13:00' },
  { type: 'work', range: '13:00-14:00' },
  { type: 'work', range: '14:00-15:00' },
  { type: 'work', range: '15:00-16:00' },
  { type: 'work', range: '16:00-17:00' }
]
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }

.setting-card {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
}

.setting-row {
  display: flex;
  align-items: center;
  gap: 12px;
}

.label {
  font-weight: 600;
}

.value {
  color: #333;
}

.week-tabs {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  gap: 4px;
  align-items: center;
}

.week-tab {
  padding: 8px 16px;
  border-radius: 4px;
  text-align: center;
  background: #F0F0F0;
  font-size: 13px;
  min-width: 80px;
  cursor: pointer;
}

.week-tab.active {
  background: #2f3033;
  color: #fff;
}

.week-tab .day-name {
  margin-bottom: 2px;
}

.week-tab .day-hours {
  font-size: 12px;
  color: inherit;
  opacity: 0.8;
}

.week-tab.active .day-hours {
  color: #FFA029;
}

.rest-btn {
  border: 1px solid #FFA029;
  color: #FFA029;
}

.work-btn {
  background: #FFA029;
  border-color: #FFA029;
}

.time-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.time-item {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  display: flex;
  align-items: center;
  gap: 16px;
}

.time-tag {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 4px;
  font-size: 13px;
  font-weight: 500;
  min-width: 80px;
  justify-content: center;
}

.time-tag.work {
  background: #52C41A;
  color: #fff;
}

.time-tag.rest {
  background: #999;
  color: #fff;
}

.time-range {
  font-size: 14px;
  color: #333;
  flex: 1;
}

.time-actions {
  margin-left: auto;
}
</style>
