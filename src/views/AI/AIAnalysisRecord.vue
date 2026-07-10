<template>
  <div class="ai-record-page">
    <!-- 筛选栏 -->
    <div class="filter-bar">
      <div class="filter-item">
        <label>款式</label>
        <a-dropdown>
          <a-button style="width: 160px; text-align: left;">
            全部款式 <DownOutlined style="float: right; margin-top: 4px;" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item>全部</a-menu-item>
              <a-menu-item>JK202690276-羽绒服</a-menu-item>
              <a-menu-item>女款羽绒服</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
      <div class="filter-item">
        <label>工序</label>
        <a-dropdown>
          <a-button style="width: 160px; text-align: left;">
            全部工序 <DownOutlined style="float: right; margin-top: 4px;" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item>全部工序</a-menu-item>
              <a-menu-item>领口缝合</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
      <div class="filter-item">
        <label>员工</label>
        <a-dropdown>
          <a-button style="width: 160px; text-align: left;">
            全部员工 <DownOutlined style="float: right; margin-top: 4px;" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item>全部员工</a-menu-item>
              <a-menu-item>田山</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
      <div class="filter-item">
        <label>时间范围</label>
        <a-range-picker size="small" style="width: 220px;" />
      </div>
      <a-input-search placeholder="搜索记录关键词" style="width: 240px; margin-left: auto;" />
    </div>

    <!-- 列表标题 -->
    <div class="list-title">分析列表 (28)</div>

    <!-- 双列卡片列表 -->
    <div class="record-grid">
      <div
        v-for="item in recordList"
        :key="item.id"
        class="record-card"
      >
        <div class="record-seq">{{ item.id }}</div>
        <div class="record-date">
          <div class="date">{{ item.date }}</div>
          <div class="time">{{ item.time }}</div>
        </div>
        <div class="record-info">
          <div class="process-name">{{ item.process }}</div>
          <div class="style-name">{{ item.style }}</div>
        </div>
        <div class="record-stats">
          <div>异常动作 <span class="red">{{ item.abnormal }}</span> 个</div>
          <div class="user">
            <UserOutlined /> {{ item.user }}
          </div>
        </div>
        <RightOutlined class="record-arrow" />
      </div>
    </div>

    <div class="pagination">
      <span>共 28 条</span>
      <a-pagination :current="1" :total="28" :pageSize="14" showSizeChanger size="small" />
      <span>跳至 <a-input-number :min="1" :max="2" :value="1" style="width: 50px;" size="small" /> 页</span>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DownOutlined, RightOutlined, UserOutlined } from '@ant-design/icons-vue'

const recordList = [
  { id: 1, date: '2026-05-21', time: '10:31', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 2, date: '2026-05-21', time: '08:22', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 3, date: '2026-05-21', time: '08:22', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 4, date: '2026-05-21', time: '08:22', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 5, date: '2026-05-20', time: '10:31', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 6, date: '2026-05-20', time: '10:00', process: '门襟缝制', style: '工装裤', abnormal: 8, user: '田山' },
  { id: 7, date: '2026-05-19', time: '09:18', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 8, date: '2026-05-18', time: '12:58', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 9, date: '2026-05-18', time: '11:20', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 10, date: '2026-05-17', time: '10:31', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 11, date: '2026-05-17', time: '09:21', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 12, date: '2026-05-16', time: '08:30', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 13, date: '2026-05-15', time: '15:20', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' },
  { id: 14, date: '2026-05-14', time: '10:30', process: '领口缝合', style: '男士衬衫', abnormal: 8, user: '田山' }
]
</script>

<style scoped>
.ai-record-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filter-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  background: #fff;
  padding: 16px;
  border-radius: 12px;
}

.filter-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.filter-item label {
  font-size: 13px;
  color: #666;
  font-weight: 500;
  white-space: nowrap;
}

.list-title {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.record-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
}

.record-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 12px;
  cursor: pointer;
  transition: all 0.2s;
}

.record-card:hover {
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
}

.record-seq {
  width: 28px;
  font-size: 14px;
  color: #999;
}

.record-date {
  width: 80px;
}

.record-date .date {
  font-size: 13px;
  color: #999;
}

.record-date .time {
  font-size: 15px;
  font-weight: 600;
  color: #333;
}

.record-info {
  flex: 1;
}

.process-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
  margin-bottom: 2px;
}

.style-name {
  font-size: 12px;
  color: #999;
}

.record-stats {
  text-align: right;
  font-size: 13px;
  color: #666;
}

.record-stats .red {
  color: #FF4D4F;
  font-weight: 600;
}

.record-stats .user {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.record-arrow {
  color: #ccc;
  font-size: 12px;
}

.pagination {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  font-size: 13px;
  color: #666;
}
</style>
