<template>
  <div class="page">
    <a-row :gutter="16">
      <a-col :span="5">
        <div class="line-list">
          <div class="line-item" v-for="(l, i) in lines" :key="i" :class="{ active: l.active }">
            {{ l.name }}
          </div>
        </div>
      </a-col>
      <a-col :span="19">
        <div class="target-card">
          <div class="target-header">
            <span class="title">目标产量</span>
            <a-space>
              <a-button shape="circle" size="small"><LeftOutlined /></a-button>
              <span>2026 年 7 月</span>
              <a-button shape="circle" size="small"><RightOutlined /></a-button>
              <a-button>回到今天</a-button>
            </a-space>
          </div>
          <div class="calendar-grid">
            <div class="cal-header" v-for="d in ['一', '二', '三', '四', '五', '六', '日']" :key="d">{{ d }}</div>
            <div v-for="(d, i) in days" :key="i" class="cal-cell" :class="{ today: d.today }">
              <div class="cal-date">{{ d.date }}</div>
              <div v-if="d.value !== null" class="cal-value" :class="{ highlight: d.highlight }">{{ d.value }}</div>
            </div>
          </div>
        </div>

        <div class="hourly-card">
          <div class="hourly-header">
            <span class="title">小时目标产量</span>
            <a-button>新增时段</a-button>
          </div>
          <div class="hourly-grid">
            <div v-for="(h, i) in hours" :key="i" class="hourly-item">
              <div class="hourly-time">{{ h.time }}</div>
              <a-input-number v-model:value="h.value" />
            </div>
          </div>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { LeftOutlined, RightOutlined } from '@ant-design/icons-vue'

const lines = [
  { name: '缝制1线', active: true },
  { name: 'Line1', active: false },
  { name: '缝纫一组', active: false }
]

const days = [
  { date: 29, value: null, today: false },
  { date: 30, value: null, today: false },
  { date: 1, value: 300, today: false },
  { date: 2, value: 300, today: false },
  { date: 3, value: 300, today: false },
  { date: 4, value: 300, today: false },
  { date: 5, value: 300, today: false },
  { date: 6, value: 300, today: false },
  { date: 7, value: 300, today: true, highlight: true },
  { date: 8, value: 0, today: false },
  { date: 9, value: 0, today: false },
  { date: 10, value: 0, today: false },
  { date: 11, value: 0, today: false },
  { date: 12, value: 0, today: false },
  { date: 13, value: 0, today: false },
  { date: 14, value: 0, today: false },
  { date: 15, value: 0, today: false },
  { date: 16, value: 0, today: false },
  { date: 17, value: 0, today: false },
  { date: 18, value: 0, today: false },
  { date: 19, value: 0, today: false },
  { date: 20, value: 0, today: false },
  { date: 21, value: 0, today: false },
  { date: 22, value: 0, today: false },
  { date: 23, value: 0, today: false },
  { date: 24, value: 0, today: false },
  { date: 25, value: 0, today: false },
  { date: 26, value: 0, today: false },
  { date: 27, value: 0, today: false },
  { date: 28, value: 0, today: false },
  { date: 29, value: 0, today: false },
  { date: 30, value: 0, today: false },
  { date: 31, value: 0, today: false },
  { date: 1, value: null, today: false },
  { date: 2, value: null, today: false }
]

const hours = ref([
  { time: '08:00-09:00', value: 37 },
  { time: '09:00-10:00', value: 37 },
  { time: '10:00-11:00', value: 37 },
  { time: '11:00-12:00', value: 37 },
  { time: '13:00-14:00', value: 37 },
  { time: '14:00-15:00', value: 37 },
  { time: '15:00-16:00', value: 37 },
  { time: '16:00-17:00', value: 37 }
])
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }

.line-list {
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.line-item {
  padding: 10px 12px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 13px;
}

.line-item:hover {
  background: #F5F5F5;
}

.line-item.active {
  color: #FFA029;
  background: #FFF7E6;
  font-weight: 500;
}

.target-card, .hourly-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  margin-bottom: 16px;
}

.target-header, .hourly-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.title {
  font-weight: 600;
  font-size: 16px;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 4px;
}

.cal-header {
  text-align: center;
  font-size: 13px;
  font-weight: 500;
  color: #666;
  padding: 8px 0;
}

.cal-cell {
  background: #F0F5FF;
  border-radius: 4px;
  padding: 8px 12px;
  min-height: 56px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.cal-date {
  font-size: 12px;
  color: #999;
}

.cal-value {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.cal-value.highlight {
  background: #FFD8A6;
  border-radius: 4px;
  padding: 2px 6px;
  align-self: flex-start;
}

.cal-cell.today {
  background: #FFF7E6;
}

.hourly-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.hourly-item {
  background: #F0F5FF;
  border-radius: 6px;
  padding: 12px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.hourly-time {
  font-size: 13px;
  color: #999;
}
</style>
