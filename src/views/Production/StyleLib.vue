<template>
  <div class="page">
    <a-row :gutter="16" style="height: calc(100vh - 140px);">
      <a-col :span="5" style="height: 100%;">
        <div class="left-card">
          <a-input-search v-model:value="search" placeholder="款名/款号" />
          <a-button type="primary" block style="background: #2f3033; border-color: #2f3033; margin: 12px 0;">
            <PlusOutlined /> 新增款式
          </a-button>
          <div class="style-list">
            <div v-for="(s, i) in styles" :key="i" class="style-item" :class="{ active: selected === i }" @click="selected = i">
              <img :src="s.image" />
              <div class="style-info">
                <div class="style-name">{{ s.name }}</div>
                <div class="style-sn">{{ s.sn }}</div>
              </div>
              <MoreOutlined class="more" />
            </div>
          </div>
          <div class="pagination-bar">
            <a-pagination :total="1" :current="1" simple size="small" />
          </div>
        </div>
      </a-col>

      <a-col :span="19" style="height: 100%;">
        <div class="right-card">
          <div class="right-toolbar">
            <a-space>
              <a-button>导入</a-button>
              <a-button>模板下载</a-button>
              <a-button type="primary" style="background: #2f3033; border-color: #2f3033;">工位排布</a-button>
              <a-button>»</a-button>
            </a-space>
            <a-button type="primary" style="background: #2f3033; border-color: #2f3033;">保存</a-button>
          </div>

          <a-table :columns="cols" :data-source="data" :pagination="false" size="small" bordered>
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'seq'">
                <a-checkbox />
                <span style="margin-left: 4px;">{{ record.seq }}</span>
              </template>
              <template v-if="column.key === 'part'">
                <span class="part-num">{{ record.part }}</span>
              </template>
              <template v-if="column.key === 'process'">
                <a-input v-model:value="record.process" size="small" :style="{ border: record.highlight ? '1px solid #5486D6' : '1px solid #D9D9D9' }" />
              </template>
              <template v-if="column.key === 'time'">
                <a-input-number v-model:value="record.time" size="small" />
              </template>
              <template v-if="column.key === 'cut'">
                <a-input-number v-model:value="record.cut" size="small" />
              </template>
              <template v-if="column.key === 'level'">
                <a-select v-model:value="record.level" size="small" style="width: 100%;">
                  <a-select-option v-for="lv in ['A', 'B', 'C']" :key="lv" :value="lv">{{ lv }}</a-select-option>
                </a-select>
              </template>
              <template v-if="column.key === 'machine'">
                <a-input v-model:value="record.machine" size="small" />
              </template>
              <template v-if="column.key === 'sym'">
                <a-select v-model:value="record.sym" size="small" style="width: 100%;">
                  <a-select-option value="否">否</a-select-option>
                  <a-select-option value="是">是</a-select-option>
                </a-select>
              </template>
              <template v-if="column.key === 'params'">
                <a-button type="link" size="small">定义参数 &gt;</a-button>
              </template>
              <template v-if="column.key === 'guide'">
                <div class="add-box"><PlusOutlined /></div>
              </template>
              <template v-if="column.key === 'action'">
                <a-button type="link" size="small" danger>删除</a-button>
                <a-button type="link" size="small">新增</a-button>
              </template>
            </template>
          </a-table>
        </div>
      </a-col>
    </a-row>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { PlusOutlined, MoreOutlined } from '@ant-design/icons-vue'

const search = ref('')
const selected = ref(0)

const styles = [
  { name: 'KS-20260623-2', sn: '1', image: 'https://placehold.co/40x40/eee/333?text=KS' },
  { name: '001', sn: '卫衣', image: 'https://placehold.co/40x40/eee/333?text=001' },
  { name: 'TS-20260108', sn: 'TS-20260108', image: 'https://placehold.co/40x40/eee/333?text=TS' },
  { name: '103-RSTB8618-EN', sn: '103-RSTB8618-EN', image: 'https://placehold.co/40x40/eee/333?text=EN' },
  { name: '103-RSTB8618-CH', sn: '103-RSTB8618-CH', image: 'https://placehold.co/40x40/eee/333?text=CH' }
]

const cols = [
  { title: '', key: 'seq', width: 80 },
  { title: '部件名称', key: 'part', width: 100 },
  { title: '工序名称', key: 'process', width: 140 },
  { title: '标准工时(s)', key: 'time', width: 100 },
  { title: '剪线次数', key: 'cut', width: 90 },
  { title: '工序等级', key: 'level', width: 90 },
  { title: '机器类型', key: 'machine', width: 90 },
  { title: '对称工序', key: 'sym', width: 90 },
  { title: '参数', key: 'params', width: 100 },
  { title: '工艺指导', key: 'guide', width: 80 },
  { title: '操作', key: 'action', width: 120 }
]

const data = [
  { seq: 1, part: 101, process: '画上领、剪角', time: 900, cut: 0, level: 'B', machine: '手工', sym: '否', highlight: false },
  { seq: 2, part: 102, process: '上领衬定位', time: 900, cut: 0, level: 'C', machine: '熨斗', sym: '否', highlight: false },
  { seq: 3, part: 103, process: '下领衬定位', time: 900, cut: 0, level: 'C', machine: '熨斗', sym: '否', highlight: false },
  { seq: 4, part: 104, process: '平烫上领', time: 1080, cut: 0, level: 'A', machine: '熨斗', sym: '否', highlight: false },
  { seq: 5, part: 105, process: '平烫三夹领', time: 1080, cut: 0, level: 'A', machine: '熨斗', sym: '否', highlight: true },
  { seq: 6, part: 106, process: '门巾粘衬', time: 600, cut: 0, level: 'C', machine: '熨斗', sym: '否', highlight: false },
  { seq: 7, part: 107, process: '样板烫门巾', time: 1200, cut: 0, level: 'B', machine: '熨斗', sym: '否', highlight: false }
]
</script>

<style scoped>
.page { padding: 0; }

.left-card {
  background: #fff;
  border-radius: 8px;
  padding: 12px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.style-list {
  flex: 1;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.style-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  border: 1px solid transparent;
}

.style-item:hover {
  background: #FAFAFA;
}

.style-item.active {
  background: #FFF7E6;
  border-color: #FFA029;
}

.style-item img {
  width: 40px;
  height: 40px;
  border-radius: 4px;
}

.style-info {
  flex: 1;
  min-width: 0;
}

.style-name {
  font-size: 13px;
  font-weight: 500;
  color: #333;
}

.style-sn {
  font-size: 12px;
  color: #999;
}

.more {
  color: #ccc;
}

.right-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  height: 100%;
  overflow-y: auto;
}

.right-toolbar {
  display: flex;
  justify-content: space-between;
  margin-bottom: 12px;
}

.part-num {
  display: inline-block;
  padding: 0 8px;
  border: 1px solid #D9D9D9;
  border-radius: 4px;
  font-size: 12px;
}

.add-box {
  width: 32px;
  height: 32px;
  border: 1px dashed #D9D9D9;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
}

.pagination-bar {
  margin-top: 8px;
  display: flex;
  justify-content: center;
}
</style>
