<template>
  <div class="page">
    <div class="filter-card">
      <a-select default-value="缝制线" style="width: 200px;"></a-select>
    </div>

    <div class="line-block">
      <div class="line-header">
        <a-tag color="orange">缝制1线</a-tag>
        <MoreOutlined class="more" />
      </div>
      <div class="timeline">
        <div class="time-dot active" v-for="(t, i) in times1" :key="i" :style="{ left: (i * 25 + 5) + '%' }">
          <div class="time-text">{{ t.time }}</div>
          <div class="dot" :class="{ active: t.active }"></div>
        </div>
      </div>
      <div class="line-cards">
        <div class="line-card" v-for="(c, i) in cards1" :key="i" :class="{ active: i === 0 }">
          <div class="card-row"><span>款名：</span><span>{{ c.name }}</span></div>
          <div class="card-row"><span>款号：</span><span>{{ c.no }}</span></div>
          <div class="card-row"><span>生产单号：</span><span>-</span></div>
          <div class="card-row"><span>工位：</span><span>{{ c.station }}</span></div>
        </div>
      </div>
    </div>

    <div class="line-block">
      <div class="line-header">
        <a-tag color="blue">Line1</a-tag>
        <MoreOutlined class="more" />
      </div>
      <div class="empty-station">
        <PlusOutlined />
        <span>换款</span>
      </div>
    </div>

    <div class="line-block">
      <div class="line-header">
        <a-tag color="orange">缝纫一组</a-tag>
        <MoreOutlined class="more" />
      </div>
      <div class="timeline">
        <div class="time-dot" v-for="(t, i) in times2" :key="i" :style="{ left: (i * 25 + 5) + '%' }">
          <div class="time-text">{{ t.time }}</div>
          <div class="dot" :class="{ active: t.active }"></div>
        </div>
      </div>
      <div class="line-cards">
        <div class="line-card" v-for="(c, i) in cards2" :key="i">
          <div class="card-row"><span>款名：</span><span>{{ c.name }}</span></div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { MoreOutlined, PlusOutlined } from '@ant-design/icons-vue'

const times1 = [
  { time: '2026-06-22 12:49:37', active: true },
  { time: '2026-06-22 12:35:33', active: false },
  { time: '2026-06-22 12:29:53', active: false },
  { time: '2026-06-22 12:25:31', active: false }
]

const cards1 = [
  { name: '卫衣', no: '001', station: '1-17' },
  { name: '卫衣', no: '001', station: '1-17' },
  { name: '卫衣', no: '001', station: '1-17' },
  { name: '衬衫', no: '002', station: '1-0' }
]

const times2 = [
  { time: '2026-06-26 13:35:46', active: true },
  { time: '2026-06-26 13:35:34', active: false }
]

const cards2 = [
  { name: '1' },
  { name: '1' }
]
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }

.filter-card {
  background: #fff;
  border-radius: 8px;
  padding: 12px 16px;
}

.line-block {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

.line-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
}

.more {
  margin-left: auto;
  color: #999;
}

.timeline {
  position: relative;
  height: 50px;
  border-bottom: 1px dashed #E8E8E8;
  margin-bottom: 16px;
}

.time-dot {
  position: absolute;
  transform: translateX(-50%);
  text-align: center;
}

.time-text {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #999;
  margin: 0 auto;
}

.dot.active {
  background: #FFA029;
  box-shadow: 0 0 0 4px #FFE4C0;
}

.line-cards {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.line-card {
  background: #F0F5FF;
  border-radius: 6px;
  padding: 12px;
  font-size: 12px;
}

.line-card.active {
  background: #FFF7E6;
  border: 1px solid #FFA029;
}

.card-row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 4px;
}

.card-row > span:first-child {
  color: #999;
}

.empty-station {
  border: 1px dashed #D9D9D9;
  border-radius: 8px;
  height: 120px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: #999;
  cursor: pointer;
  font-size: 14px;
}
</style>
