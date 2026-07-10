<template>
  <div class="page">
    <div class="filter-card">
      <a-row :gutter="12" align="middle">
        <a-col :span="6"><a-input placeholder="关键字" /></a-col>
        <a-col :span="6"><a-select placeholder="交货日期" style="width: 100%;"></a-select></a-col>
        <a-col :span="6"><a-range-picker style="width: 100%;"></a-range-picker></a-col>
        <a-col :span="6" style="text-align: right;">
          <a-space>
            <a-button type="primary" style="background: #2f3033; border-color: #2f3033;">查询</a-button>
            <a-button>新增</a-button>
          </a-space>
        </a-col>
      </a-row>
    </div>

    <div class="content-card">
      <a-row :gutter="16">
        <a-col :span="8" v-for="o in orders" :key="o.id">
          <div class="order-card">
            <div class="order-header">
              <span class="order-no">{{ o.no }}</span>
              <a-button type="link" size="small">生产单详情 &gt;</a-button>
            </div>
            <div class="order-body">
              <img :src="o.image" class="order-img" />
              <div class="order-info">
                <div class="info-row"><span>款名</span> <span>{{ o.name }}</span></div>
                <div class="info-row"><span>款号</span> <span>{{ o.styleNo }}</span></div>
                <div class="info-row"><span>工序</span> <span>{{ o.process }}</span></div>
                <div class="info-row"><span>创建人</span> <span>{{ o.creator }}</span></div>
                <div class="info-row"><span>交货日期</span> <span></span></div>
              </div>
            </div>
            <div class="order-colors">
              <span>颜色</span>
              <a-tag color="error">red</a-tag>
              <a-tag color="success">green</a-tag>
            </div>
            <div class="order-sizes">
              <span>尺码</span>
              <a-tag color="success">S</a-tag>
              <a-tag color="success">M</a-tag>
              <a-tag color="success">L</a-tag>
              <a-tag color="success">XL</a-tag>
            </div>
            <div class="order-actions">
              <a-button type="text" size="small"><CopyOutlined /></a-button>
              <a-button type="text" size="small"><EditOutlined /></a-button>
              <a-button type="text" size="small" danger><DeleteOutlined /></a-button>
              <a-button type="text" size="small"><UploadOutlined /></a-button>
            </div>
          </div>
        </a-col>
      </a-row>

      <div class="pagination-bar">
        <a-pagination :total="1" :current="1" simple />
        <span>共 1 条</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { CopyOutlined, EditOutlined, DeleteOutlined, UploadOutlined } from '@ant-design/icons-vue'

const orders = [
  { id: 1, no: '103-RSTB8618-1', name: '103-RSTB8618-EN', styleNo: '103-RSTB8618-EN', process: 7, creator: 'aitu', image: 'https://placehold.co/80x80/333/white?text=EN' }
]
</script>

<style scoped>
.page { display: flex; flex-direction: column; gap: 16px; }

.filter-card { background: #fff; border-radius: 8px; padding: 16px; }
.content-card { background: #fff; border-radius: 8px; padding: 16px; }

.order-card {
  border: 1px solid #F0F0F0;
  border-radius: 8px;
  padding: 16px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  font-size: 14px;
  font-weight: 500;
}

.order-body {
  display: flex;
  gap: 16px;
  margin-bottom: 12px;
}

.order-img {
  width: 80px;
  height: 80px;
  border-radius: 4px;
}

.order-info {
  flex: 1;
  font-size: 12px;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.info-row {
  display: flex;
  gap: 8px;
}

.info-row > span:first-child {
  color: #999;
  width: 60px;
}

.order-colors, .order-sizes {
  display: flex;
  align-items: center;
  gap: 6px;
  margin-bottom: 8px;
  font-size: 12px;
}

.order-colors > span:first-child, .order-sizes > span:first-child {
  color: #999;
  width: 30px;
}

.order-actions {
  display: flex;
  justify-content: flex-end;
  border-top: 1px solid #F0F0F0;
  padding-top: 8px;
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
