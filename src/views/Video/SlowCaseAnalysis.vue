<template>
  <div class="slow-case-page">
    <!-- 头部 -->
    <div class="page-header">
      <a-button type="link" size="small"><LeftOutlined /></a-button>
      <a-tag color="red">慢案例</a-tag>
      <span class="header-name">瞿磊 | 车缝袖口</span>
    </div>

    <div class="meta-bar">
      <span>来源：<strong>案例分析视频</strong></span>
      <span>款号：JK202623456</span>
      <span>品类：<strong>白鸭绒羽绒服</strong></span>
      <span>部件：<strong>里布</strong></span>
      <span>采集时间：<strong>今日10:29</strong></span>
    </div>

    <!-- 指标卡 -->
    <a-row :gutter="16" style="margin-bottom: 16px;">
      <a-col :span="6">
        <div class="metric-card">
          <span class="metric-label">标准 SMV</span>
          <span class="metric-value">21 s</span>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="metric-card">
          <span class="metric-label">案例用时</span>
          <span class="metric-value red">26.8 s</span>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="metric-card">
          <span class="metric-label">超出时间</span>
          <span class="metric-value red">5.8 s</span>
        </div>
      </a-col>
      <a-col :span="6">
        <div class="metric-card">
          <span class="metric-label">停顿次数</span>
          <span class="metric-value red">3 次</span>
        </div>
      </a-col>
    </a-row>

    <a-row :gutter="16" style="flex: 1; overflow: hidden;">
      <!-- 左侧视频 -->
      <a-col :span="12" style="height: 100%; overflow-y: auto;">
        <div class="section-title">标准 SMV</div>
        <div class="video-box">
          <img src="https://placehold.co/500x280/333/white?text=Standard+Video" style="width: 100%; height: 100%; object-fit: cover; border-radius: 8px;" />
          <div class="play-btn"><CaretRightOutlined style="font-size: 36px; color: #fff;" /></div>
          <div class="video-controls">
            <span>00:05 / 00:30</span>
            <span>1.0</span>
          </div>
        </div>
        <div class="video-actions">
          <a-button size="small">定位慢点 00:05 / 00:30</a-button>
          <a-button size="small">逐帧查看</a-button>
          <a-button size="small">与标准同步播放</a-button>
          <a-button size="small">导出片段</a-button>
        </div>
      </a-col>

      <!-- 右侧 AI 诊断 -->
      <a-col :span="12" style="height: 100%; overflow-y: auto;">
        <div class="section-title">AI 诊断结论</div>
        <div class="diagnosis-box">
          袖口整理阶段耗时偏长，起针前重复调整2次，转角处出现明显停顿，导致本次视频比标准多用 <span style="color: #FF4D4F;">5.8s</span>
        </div>

        <div class="sub-section-title">
          <span>慢因构成</span>
          <span style="color: #999; font-size: 12px;">按超时贡献</span>
        </div>

        <div class="cause-list">
          <div class="cause-item">
            <span>袖口整理</span>
            <div class="cause-bar">
              <div class="bar-fill" style="width: 70%; background: linear-gradient(90deg, #FFA029, #FF4D4F);"></div>
            </div>
            <span class="cause-value">+4.4s</span>
          </div>
          <div class="cause-item">
            <span>连续车缝</span>
            <div class="cause-bar">
              <div class="bar-fill" style="width: 40%; background: linear-gradient(90deg, #FFA029, #FF4D4F);"></div>
            </div>
            <span class="cause-value">+1.4s</span>
          </div>
          <div class="cause-item">
            <span>起针定位</span>
            <div class="cause-bar">
              <div class="bar-fill" style="width: 20%; background: linear-gradient(90deg, #FFA029, #FF4D4F);"></div>
            </div>
            <span class="cause-value">+0.8s</span>
          </div>
        </div>

        <div class="sub-section-title">
          <span>关键片段</span>
          <span style="color: #999; font-size: 12px;">点击可跳转</span>
        </div>

        <div class="clip-list">
          <div class="clip-item">
            <img src="https://placehold.co/80x50/333/white?text=Clip" class="clip-thumb" />
            <div class="clip-info">
              <div>袖口整理停顿</div>
              <div class="clip-time">00:06~00:14 比标准慢4.4s</div>
            </div>
            <a-button type="link" size="small">查看 <RightOutlined /></a-button>
          </div>
          <div class="clip-item">
            <img src="https://placehold.co/80x50/333/white?text=Clip" class="clip-thumb" />
            <div class="clip-info">
              <div>袖口整理停顿</div>
              <div class="clip-time">00:06~00:14 比标准慢4.4s</div>
            </div>
            <a-button type="link" size="small">查看 <RightOutlined /></a-button>
          </div>
        </div>
      </a-col>
    </a-row>

    <!-- 动作时间轴 -->
    <div class="timeline-section">
      <div class="section-title">动作时间轴</div>
      <div class="timeline-bar">
        <div class="timeline-segment blue">
          <div class="segment-title">起针定位</div>
          <div class="segment-meta">标准 3.0s/案例 3.8s</div>
        </div>
        <div class="timeline-segment orange">
          <div class="segment-title">袖口整理</div>
          <div class="segment-meta">标准 6.2s/案例 9.86s +4.4s</div>
        </div>
        <div class="timeline-segment yellow">
          <div class="segment-title">连续车缝</div>
          <div class="segment-meta">标准 9.8s/案例 11.2s +1.4s</div>
        </div>
        <div class="timeline-segment green">
          <div class="segment-title">收尾</div>
          <div class="segment-meta">标准 3.0s/案例 2.2s</div>
        </div>
      </div>
    </div>

    <!-- 底部分析 -->
    <a-row :gutter="16" style="margin-top: 16px;">
      <a-col :span="8">
        <div class="analysis-card">
          <div class="analysis-title">主要慢点</div>
          <div class="analysis-text">
            起针定位时左手扶料位置偏后，导致起针前二次校正。<br/>
            慢点集中在 00:06~00:14，贡献本次超时多 <span style="color: #FF4D4F;">76%</span>
          </div>
        </div>
      </a-col>
      <a-col :span="8">
        <div class="analysis-card">
          <div class="analysis-title">异常片段</div>
          <div class="analysis-text">
            1、00:06~00:14 袖口整理停顿<br/>
            2、00:15~00:21 转角速度偏慢<br/>
            3、00:22~00:24 收尾动作正常
          </div>
        </div>
      </a-col>
      <a-col :span="8">
        <div class="analysis-card">
          <div class="analysis-title">标杆对比</div>
          <div class="compare-videos">
            <div class="compare-item">
              <img src="https://placehold.co/100x60/333/white?text=Case" class="compare-thumb" />
              <div class="compare-label">案例：整理动作多2次</div>
            </div>
            <div class="compare-item">
              <img src="https://placehold.co/100x60/333/white?text=Std" class="compare-thumb" />
              <div class="compare-label">标杆：<br/>一次定位后连续车缝</div>
            </div>
          </div>
        </div>
      </a-col>
    </a-row>

    <div class="bottom-bar">
      <div class="suggestion">
        <strong>改善建议</strong>
        <span style="margin-left: 12px; color: #666;">
          1、复看标准视频 00:05~00:13，重点看左手扶料位置；2、训练起针前一次定位，减少二次整理动作；3、转角前提前压住袖口边缘，保持连续车缝节奏
        </span>
      </div>
      <div class="bottom-actions">
        <a-button>返回工序列表</a-button>
        <a-button type="primary" style="background: #FFA029; border-color: #FFA029;">生成改善建议</a-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {
  LeftOutlined,
  CaretRightOutlined,
  RightOutlined
} from '@ant-design/icons-vue'
</script>

<style scoped>
.slow-case-page {
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow-y: auto;
  gap: 12px;
}

.page-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.header-name {
  font-size: 16px;
  font-weight: 600;
}

.meta-bar {
  display: flex;
  gap: 24px;
  font-size: 13px;
  color: #666;
  background: #fff;
  padding: 10px 16px;
  border-radius: 8px;
}

.metric-card {
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.metric-label {
  font-size: 12px;
  color: #999;
}

.metric-value {
  font-size: 20px;
  font-weight: 600;
  color: #333;
}

.metric-value.red {
  color: #FF4D4F;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.video-box {
  position: relative;
  height: 240px;
  background: #000;
  border-radius: 8px;
  margin-bottom: 10px;
}

.play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 56px;
  height: 56px;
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
  padding: 10px;
  color: #fff;
  font-size: 12px;
  background: linear-gradient(transparent, rgba(0,0,0,0.5));
}

.video-actions {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.diagnosis-box {
  background: #FFF7E6;
  border: 1px solid #FFD8A6;
  border-radius: 8px;
  padding: 12px;
  font-size: 13px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 12px;
}

.sub-section-title {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  font-weight: 600;
  margin-bottom: 8px;
  margin-top: 12px;
}

.cause-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cause-item {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 13px;
}

.cause-item span:first-child {
  width: 70px;
  color: #666;
}

.cause-bar {
  flex: 1;
  height: 8px;
  background: #F0F0F0;
  border-radius: 4px;
  overflow: hidden;
}

.bar-fill {
  height: 100%;
  border-radius: 4px;
}

.cause-value {
  width: 50px;
  text-align: right;
  color: #FF4D4F;
  font-weight: 500;
}

.clip-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.clip-item {
  display: flex;
  align-items: center;
  gap: 10px;
  background: #FAFAFA;
  border-radius: 8px;
  padding: 10px;
}

.clip-thumb {
  width: 80px;
  height: 50px;
  border-radius: 4px;
  object-fit: cover;
}

.clip-info {
  flex: 1;
  font-size: 13px;
}

.clip-time {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.timeline-section {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}

.timeline-bar {
  display: flex;
  gap: 4px;
  height: 60px;
}

.timeline-segment {
  flex: 1;
  border-radius: 6px;
  padding: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.timeline-segment.blue { background: #F0F5FF; }
.timeline-segment.orange { background: #FFF7E6; }
.timeline-segment.yellow { background: #FFFBE6; }
.timeline-segment.green { background: #F6FFED; }

.segment-title {
  font-size: 13px;
  font-weight: 600;
}

.segment-meta {
  font-size: 11px;
  color: #999;
  margin-top: 2px;
}

.analysis-card {
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  height: 100%;
}

.analysis-title {
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 8px;
}

.analysis-text {
  font-size: 13px;
  color: #666;
  line-height: 1.6;
}

.compare-videos {
  display: flex;
  gap: 10px;
}

.compare-item {
  flex: 1;
}

.compare-thumb {
  width: 100%;
  height: 60px;
  border-radius: 4px;
  object-fit: cover;
  margin-bottom: 4px;
}

.compare-label {
  font-size: 12px;
  color: #666;
}

.bottom-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 14px 16px;
  border-radius: 8px;
  margin-top: 8px;
}

.suggestion {
  font-size: 13px;
  color: #333;
  flex: 1;
}

.bottom-actions {
  display: flex;
  gap: 10px;
}
</style>
