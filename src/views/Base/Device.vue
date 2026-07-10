<template>
  <div class="page">
    <div class="filter-card">
      <a-row :gutter="12" align="middle">
        <a-col :span="6"><a-input-search placeholder="序列号/名称" /></a-col>
        <a-col :span="6"><a-select placeholder="请选择 设备状态" style="width: 100%;"></a-select></a-col>
        <a-col :span="6"><a-select placeholder="请选择 呼叫类型" style="width: 100%;"></a-select></a-col>
        <a-col :span="6" style="text-align: right;">
          <a-space>
            <a-button>锁机记录</a-button>
            <a-button type="primary" style="background: #2f3033; border-color: #2f3033;">一键解锁</a-button>
            <a-button type="primary" style="background: #2f3033; border-color: #2f3033;">一键锁机</a-button>
            <a-button>新增</a-button>
          </a-space>
        </a-col>
      </a-row>
    </div>

    <a-row :gutter="16">
      <a-col :span="4">
        <div class="tree-card">
          <div class="tree-header">
            <span>组织架构</span>
            <a-button type="link" size="small">切换类型</a-button>
          </div>
          <div class="tree-row">
            <FolderOutlined /> <span>车间</span>
            <span class="count"><span class="red">0</span> / 4</span>
          </div>
          <div class="tree-row">
            <FolderOutlined /> <span>生产部门</span>
            <span class="count"><span class="red">0</span> / 0</span>
          </div>
        </div>
      </a-col>
      <a-col :span="20">
        <div class="device-grid">
          <div class="device-card" v-for="d in devices" :key="d.sn">
            <div class="device-header">
              <div class="device-thumb">
                <img src="https://placehold.co/40x40/333/white?text=AI" />
              </div>
              <div class="device-info">
                <div class="device-name">{{ d.name }} <span class="status" :class="d.status === '在线' ? 'online' : 'offline'">● {{ d.status }}</span></div>
                <div class="device-sn">{{ d.sn }}</div>
              </div>
            </div>
            <div class="device-body">
              <div class="device-row">
                <span>设备归属</span>
                <span>{{ d.dept }}</span>
              </div>
              <div class="device-row">
                <span>设备类型</span>
                <span>{{ d.type }}</span>
              </div>
              <div class="device-row">
                <span>app版本</span>
                <span>{{ d.appVer }}</span>
              </div>
              <div class="device-row">
                <span>算法版本</span>
                <span>{{ d.algVer }}</span>
              </div>
            </div>
            <div class="device-actions">
              <a-button type="text" size="small"><DeleteOutlined /></a-button>
              <a-button type="text" size="small"><ExportOutlined /></a-button>
              <a-button type="text" size="small"><UnlockOutlined /></a-button>
            </div>
          </div>
        </div>

        <div class="pagination-bar">
          <a-pagination :total="6" :current="1" :pageSize="10" simple />
          <span>共 6 条</span>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { FolderOutlined, DeleteOutlined, ExportOutlined, UnlockOutlined } from '@ant-design/icons-vue'

const devices = [
  { name: 'AI10', sn: '95104521072', status: '离线', dept: '缝制1线', type: 'X1', appVer: '2026-03-16 11:00:00', algVer: 'V2.0.5-260206-11:10:59' },
  { name: 'AI10', sn: '2512455547', status: '离线', dept: '缝制1线', type: 'X1', appVer: '2025-11-03 17:00:00', algVer: 'V0.10.11-251029-13:07:02' },
  { name: 'AI10', sn: '26014501623', status: '离线', dept: 'Line1', type: 'X1', appVer: '2025-11-03 17:00:00', algVer: 'V2.0.5.3-260515-14:28:34' },
  { name: 'AI 10', sn: '20261229110', status: '离线', dept: 'Line1', type: 'X1', appVer: '2026-05-26 15:10:00', algVer: 'V2.1.2-260521-19:17:03' },
  { name: 'ai10-1', sn: '26014526098', status: '在线', dept: '-', type: 'X1', appVer: '2026-01-22 15:30:00', algVer: 'V2.0.5-260307-09:27:06' },
  { name: 'ai10-2', sn: '2512455569', status: '离线', dept: '-', type: 'X1', appVer: '2026-01-22 15:30:00', algVer: 'V2.0.5-260307-09:27:06' }
]
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }
.filter-card { background: #fff; border-radius: 8px; padding: 16px; }

.tree-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  min-height: 600px;
}
.tree-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-weight: 600;
}
.tree-row {
  display: flex;
  align-items: center;
  padding: 10px 8px;
  font-size: 13px;
  border-radius: 4px;
  margin-bottom: 4px;
  gap: 6px;
}
.tree-row:hover { background: #F5F5F5; }
.count { margin-left: auto; }
.red { color: #FF4D4F; }

.device-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
}

.device-card {
  background: #fff;
  border-radius: 8px;
  padding: 14px;
  border: 1px solid #F0F0F0;
}

.device-header {
  display: flex;
  gap: 10px;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #F0F0F0;
}

.device-thumb img {
  width: 40px;
  height: 40px;
  border-radius: 4px;
}

.device-name {
  font-size: 14px;
  font-weight: 500;
}

.status {
  font-size: 12px;
  margin-left: 4px;
}

.status.online { color: #52C41A; }
.status.offline { color: #999; }

.device-sn {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.device-body {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.device-row {
  display: flex;
  justify-content: space-between;
  font-size: 12px;
}

.device-row > span:first-child {
  color: #999;
}

.device-row > span:last-child {
  color: #333;
}

.device-actions {
  display: flex;
  justify-content: flex-end;
  gap: 4px;
  margin-top: 10px;
  padding-top: 10px;
  border-top: 1px solid #F0F0F0;
}

.pagination-bar {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 16px;
  font-size: 13px;
  color: #666;
}
</style>
