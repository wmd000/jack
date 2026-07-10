<template>
  <div class="warning-video-page">
    <!-- 顶部用户信息 + Tab -->
    <div class="page-header">
      <div class="user-bar">
        <a-avatar :size="36" style="background: #FFA029;">黄</a-avatar>
        <div class="user-info">
          <div class="name">黄玉华</div>
          <div class="level">高级技工</div>
        </div>
        <a-badge :count="3" style="margin-left: 16px;">
          <BellOutlined style="font-size: 18px;" />
        </a-badge>
      </div>
      <div class="tab-bar">
        <div class="tab-item" @click="$router.push('/video/process')">工序视频</div>
        <div class="tab-item active">预警视频</div>
      </div>
      <div class="header-actions">
        <a-dropdown>
          <a-button type="link">角色 厂长 <DownOutlined /></a-button>
          <template #overlay>
            <a-menu><a-menu-item>厂长</a-menu-item><a-menu-item>技工</a-menu-item></a-menu>
          </template>
        </a-dropdown>
      </div>
    </div>

    <a-row :gutter="16" style="flex: 1; overflow: hidden;">
      <!-- 左侧预警列表 -->
      <a-col :span="7" style="height: 100%;">
        <div class="left-panel">
          <div class="panel-header">
            <span class="panel-title">今日预警列表</span>
            <span class="panel-count">共12</span>
          </div>

          <div class="risk-tabs">
            <a-select v-model:value="riskFilter" style="width: 100px;" size="small">
              <a-select-option value="all">全部风险</a-select-option>
            </a-select>
            <a-input-search placeholder="搜索员工/工序" size="small" style="flex: 1; margin-left: 8px;" />
          </div>

          <div class="risk-stats">
            <div class="stat-box">
              <div class="stat-label">高风险</div>
              <div class="stat-value red">2</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">平均超标</div>
              <div class="stat-value">+16.4%</div>
            </div>
            <div class="stat-box">
              <div class="stat-label">已闭环</div>
              <div class="stat-value">8</div>
            </div>
          </div>

          <div class="warning-list">
            <div
              v-for="item in warningList"
              :key="item.id"
              class="warning-item"
              :class="{ active: selectedWarning?.id === item.id }"
              @click="selectedWarning = item"
            >
              <div class="warning-top">
                <div class="warning-user">
                  <a-avatar :size="28">{{ item.name[0] }}</a-avatar>
                  <span class="name">{{ item.name }}</span>
                  <span class="process">{{ item.process }}</span>
                </div>
                <a-tag :color="item.risk === '高风险' ? 'red' : item.risk === '中风险' ? 'orange' : 'green'" size="small">
                  {{ item.risk }}
                </a-tag>
              </div>
              <div class="warning-mid">
                <span class="code">{{ item.code }}</span>
                <span class="group">{{ item.group }}</span>
              </div>
              <div class="warning-bottom">
                <span class="reason" :class="{ red: item.risk === '高风险' }">{{ item.reason }}</span>
              </div>
            </div>
          </div>

          <div class="pagination">
            <span>共 12 条</span>
            <a-pagination :current="1" :total="12" :pageSize="10" size="small" />
            <span>跳至 <a-input-number :min="1" :max="2" :value="1" size="small" style="width: 50px;" /> 页</span>
          </div>
        </div>
      </a-col>

      <!-- 右侧详情 -->
      <a-col :span="17" style="height: 100%; overflow-y: auto;">
        <div class="right-panel">
          <div class="detail-header">
            <a-tag color="red">高风险</a-tag>
            <span class="user-name">瞿磊</span>
            <span class="sep">|</span>
            <span class="process-name">领圈贴边止口</span>
          </div>

          <div class="detail-meta">
            <span>款号：JK202623456</span>
            <span>设备：平缝机</span>
            <span>标准SMV：32.8s</span>
            <span>实际平均：39.6s</span>
            <span style="color: #FF4D4F;">超标：+20.7%</span>
            <span>3 组</span>
          </div>

          <div class="suggestion-box">
            <div class="suggestion-title">先复盘动作</div>
            <div class="suggestion-text">主要慢点集中在起针定位和转角整理，建议班组长现场示范后复拍</div>
          </div>

          <a-row :gutter="16" style="margin-bottom: 16px;">
            <a-col :span="12">
              <div class="video-card">
                <div class="video-header">
                  <span>员工实拍视频</span>
                  <a-tag color="red">用时 39.6s</a-tag>
                </div>
                <div class="video-player">
                  <img src="https://placehold.co/400x220/333/white?text=Video" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
                  <div class="play-btn"><CaretRightOutlined style="font-size: 32px; color: #fff;" /></div>
                  <div class="video-controls">
                    <span>00:05 / 00:30</span>
                    <span>1.0</span>
                  </div>
                </div>
              </div>
            </a-col>
            <a-col :span="12">
              <div class="video-card">
                <div class="video-header">
                  <span style="opacity: 0;">占位</span>
                </div>
                <div class="video-player">
                  <img src="https://placehold.co/400x220/333/white?text=Video" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
                  <div class="play-btn"><CaretRightOutlined style="font-size: 32px; color: #fff;" /></div>
                  <div class="video-controls">
                    <span>00:05 / 00:30</span>
                    <span>1.0</span>
                  </div>
                </div>
              </div>
            </a-col>
          </a-row>

          <div class="ai-section">
            <div class="ai-header">
              <span class="ai-title">AI分析</span>
              <a-button type="link" size="small">查看分析详情 <RightOutlined /></a-button>
            </div>
            <a-row :gutter="16">
              <a-col :span="12">
                <div class="ai-card">
                  <div class="ai-item">
                    <BugOutlined style="color: #FFA029; font-size: 20px;" />
                    <div class="ai-text">
                      起针定位和转角整理耗时偏长，导致整体用时超出标准 <span style="color: #FF4D4F;">20.7%</span>
                    </div>
                  </div>
                  <div class="ai-label">主要问题</div>
                </div>
                <div class="ai-card">
                  <div class="ai-item">
                    <FileTextOutlined style="color: #FFA029; font-size: 20px;" />
                    <div class="ai-text">1、重复标杆视频 2、减少二次整理 3、先慢速练习再提速</div>
                  </div>
                  <div class="ai-label">改善建议</div>
                </div>
              </a-col>
              <a-col :span="12">
                <div class="ai-card">
                  <div class="ai-item">
                    <BugOutlined style="color: #FFA029; font-size: 20px;" />
                    <div class="ai-text">
                      起针定位和转角整理耗时偏长，导致整体用时超出标准 <span style="color: #FF4D4F;">20.7%</span>
                    </div>
                  </div>
                  <div class="ai-label">主要问题</div>
                </div>
                <div class="ai-card">
                  <div class="ai-item">
                    <CheckCircleOutlined style="color: #FFA029; font-size: 20px;" />
                    <div class="ai-text">1、目标用时 ≤34s 2、停顿次数 ≤1次 3、复查时间 16:30</div>
                  </div>
                  <div class="ai-label">改善目标</div>
                </div>
              </a-col>
            </a-row>
          </div>

          <a-button type="primary" block size="large" style="background: #FFA029; border-color: #FFA029; margin-top: 16px;">
            生成改善建议
          </a-button>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import {
  DownOutlined,
  BellOutlined,
  RightOutlined,
  CaretRightOutlined,
  BugOutlined,
  FileTextOutlined,
  CheckCircleOutlined
} from '@ant-design/icons-vue'

const riskFilter = ref('all')
const selectedWarning = ref<any>(null)

const warningList = [
  { id: 1, name: '瞿磊', process: '领圈贴边止口', risk: '高风险', code: 'JK202623456', group: '3组', reason: '用时超标 20.7%' },
  { id: 2, name: '陈芳', process: '下摆压线', risk: '高风险', code: 'JK202623456', group: '3组', reason: '断线频繁' },
  { id: 3, name: '尹清蓉', process: '下摆压线', risk: '中风险', code: 'JK202623456', group: '3组', reason: '动作偏差' },
  { id: 4, name: '陈芳', process: '下摆压线', risk: '高风险', code: 'JK202623456', group: '3组', reason: '断线频繁' },
  { id: 5, name: '费苑菲', process: '下摆压线', risk: '中风险', code: 'JK202623456', group: '3组', reason: '动作偏差' },
  { id: 6, name: '成磊炎', process: '下摆压线', risk: '中风险', code: 'JK202623456', group: '3组', reason: '动作偏差' }
]
</script>

<style scoped>
.warning-video-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  gap: 16px;
}

.page-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  padding: 12px 16px;
  border-radius: 12px;
}

.user-bar {
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-info .name {
  font-size: 14px;
  font-weight: 500;
}
.user-info .level {
  font-size: 12px;
  color: #999;
}

.tab-bar {
  display: flex;
  gap: 0;
  background: #F5F5F5;
  border-radius: 8px;
  padding: 3px;
}

.tab-item {
  padding: 6px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.tab-item.active {
  background: #FFA029;
  color: #fff;
}

.left-panel, .right-panel {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
}

.panel-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.panel-title {
  font-size: 15px;
  font-weight: 600;
}

.panel-count {
  font-size: 13px;
  color: #999;
}

.risk-tabs {
  display: flex;
  margin-bottom: 12px;
}

.risk-stats {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.stat-box {
  flex: 1;
  border: 1px solid #F0F0F0;
  border-radius: 8px;
  padding: 10px;
  text-align: center;
}

.stat-label {
  font-size: 12px;
  color: #999;
  margin-bottom: 4px;
}

.stat-value {
  font-size: 14px;
  font-weight: 600;
  color: #333;
}

.stat-value.red {
  color: #FF4D4F;
}

.warning-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.warning-item {
  border: 1px solid #F0F0F0;
  border-radius: 8px;
  padding: 12px;
  cursor: pointer;
}

.warning-item.active {
  border-color: #FFA029;
  background: #FFF7E6;
}

.warning-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 6px;
}

.warning-user {
  display: flex;
  align-items: center;
  gap: 8px;
}

.warning-user .name {
  font-weight: 500;
  font-size: 14px;
}

.warning-user .process {
  font-size: 13px;
  color: #666;
}

.warning-mid {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
  color: #999;
  margin-bottom: 6px;
}

.warning-bottom {
  font-size: 12px;
}

.reason.red {
  color: #FF4D4F;
}

.pagination {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-top: 12px;
  font-size: 12px;
  color: #666;
}

.detail-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.user-name {
  font-size: 16px;
  font-weight: 600;
}

.sep {
  color: #ccc;
}

.process-name {
  font-size: 16px;
  color: #333;
}

.detail-meta {
  display: flex;
  gap: 24px;
  font-size: 13px;
  color: #666;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #F0F0F0;
}

.suggestion-box {
  background: #FFF7E6;
  border: 1px solid #FFD8A6;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 16px;
}

.suggestion-title {
  color: #FF4D4F;
  font-weight: 600;
  margin-bottom: 4px;
}

.suggestion-text {
  font-size: 13px;
  color: #666;
}

.video-card {
  background: #FAFAFA;
  border-radius: 8px;
  padding: 12px;
}

.video-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 8px;
  font-size: 13px;
}

.video-player {
  position: relative;
  height: 180px;
  background: #000;
  border-radius: 8px;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 50px;
  height: 50px;
  background: rgba(255,255,255,0.3);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.video-controls {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  display: flex;
  justify-content: space-between;
  padding: 8px;
  color: #fff;
  font-size: 12px;
  background: linear-gradient(transparent, rgba(0,0,0,0.5));
}

.ai-section {
  margin-top: 8px;
}

.ai-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.ai-title {
  font-weight: 600;
}

.ai-card {
  background: #FAFAFA;
  border-radius: 8px;
  padding: 12px;
  margin-bottom: 12px;
}

.ai-item {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin-bottom: 8px;
}

.ai-text {
  font-size: 13px;
  color: #333;
  line-height: 1.5;
}

.ai-label {
  font-size: 12px;
  color: #999;
  padding-left: 30px;
}
</style>
