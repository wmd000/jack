<template>
  <div class="process-video-page">
    <!-- Tab 切换 -->
    <div class="tab-bar">
      <div class="tab-item active">工序视频</div>
      <div class="tab-item" @click="$router.push('/video/warning')">预警视频</div>
    </div>

    <!-- 筛选区 -->
    <div class="filter-bar">
      <div class="filter-item">
        <label>品类选择</label>
        <a-dropdown>
          <a-button style="width: 200px; text-align: left;">
            <img src="https://placehold.co/24x24/5486D6/white?text=Y" style="width: 24px; height: 24px; border-radius: 4px; margin-right: 8px;" />
            羽绒服
            <DownOutlined style="float: right; margin-top: 4px;" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item v-for="c in categoryOptions" :key="c.value">
                <img :src="c.image" style="width: 24px; height: 24px; border-radius: 4px; margin-right: 8px;" />
                {{ c.label }}
              </a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
      <div class="filter-item">
        <label>款式选择</label>
        <a-dropdown>
          <a-button style="width: 280px; text-align: left;">
            <img src="https://placehold.co/24x24/5486D6/white?text=Y" style="width: 24px; height: 24px; border-radius: 4px; margin-right: 8px;" />
            JK202623456-白鸭绒羽绒服
            <DownOutlined style="float: right; margin-top: 4px;" />
          </a-button>
          <template #overlay>
            <a-menu>
              <a-menu-item>JK202623456-白鸭绒羽绒服</a-menu-item>
              <a-menu-item>JK202623321-夏季背心</a-menu-item>
            </a-menu>
          </template>
        </a-dropdown>
      </div>
      <div style="flex: 1;"></div>
      <a-button>重置</a-button>
      <a-button type="primary" style="background: #FFA029; border-color: #FFA029;">搜索</a-button>
    </div>

    <!-- 数据区 -->
    <div class="content-card">
      <div class="content-header">
        <div>
          <span class="style-code">JK202623456</span>
          <span class="style-name">白鸭绒羽绒服</span>
        </div>
        <span class="total-count">共 326 道工序</span>
      </div>

      <div class="sub-filter">
        <a-select placeholder="部件名称" style="width: 160px;">
          <a-select-option value="1">里布</a-select-option>
          <a-select-option value="2">后片</a-select-option>
        </a-select>
        <a-select placeholder="工序名称" style="width: 160px; margin-left: 8px;">
          <a-select-option value="1">车缝袖口</a-select-option>
        </a-select>
        <a-select placeholder="工序等级" style="width: 160px; margin-left: 8px;">
          <a-select-option value="B">B</a-select-option>
        </a-select>
        <a-input-search placeholder="输入关键词搜索" style="width: 240px; margin-left: auto;" />
      </div>

      <a-table
        :columns="columns"
        :dataSource="tableData"
        :pagination="false"
        size="small"
      >
        <template #bodyCell="{ column }">
          <template v-if="column.key === 'benchmark' || column.key === 'standard' || column.key === 'case'">
            <PlayCircleOutlined style="color: #5486D6; font-size: 16px; cursor: pointer;" />
          </template>
          <template v-if="column.key === 'action'">
            <a-button type="link" style="color: #FFA029; padding: 0;">查看</a-button>
          </template>
        </template>
      </a-table>

      <div class="table-footer">
        <span>共 326 条</span>
        <a-pagination :current="1" :total="326" :pageSize="10" showSizeChanger />
        <span>跳至 <a-input-number :min="1" :max="33" :value="1" style="width: 50px;" /> 页</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { DownOutlined, PlayCircleOutlined } from '@ant-design/icons-vue'

const categoryOptions = [
  { label: '夏季背心', value: '1', image: 'https://placehold.co/24x24/FFA029/white?text=V' },
  { label: '牛仔外套A20品', value: '2', image: 'https://placehold.co/24x24/5486D6/white?text=J' },
  { label: '羽绒服', value: '3', image: 'https://placehold.co/24x24/52C41A/white?text=Y' }
]

const columns = [
  { title: '序号', dataIndex: 'seq', width: 60 },
  { title: '工序名称', dataIndex: 'name', width: 240 },
  { title: '部件', dataIndex: 'part', width: 100 },
  { title: 'SMV', dataIndex: 'smv', width: 80 },
  { title: '等级', dataIndex: 'level', width: 80 },
  { title: '标杆', key: 'benchmark', width: 80, align: 'center' },
  { title: '标准', key: 'standard', width: 80, align: 'center' },
  { title: '案例分析', key: 'case', width: 80, align: 'center' },
  { title: '操作', key: 'action', width: 80 }
]

const tableData = [
  { seq: 1, name: '车缝袖口', part: '里布', smv: 21, level: 'B' },
  { seq: 2, name: '车前省', part: '后片', smv: 35, level: 'B' },
  { seq: 3, name: '订标，接挂面', part: '标牌', smv: 30, level: 'B' },
  { seq: 4, name: '拼面后中、做拼面后中、做.拼面后中...', part: '袖子', smv: 91, level: 'B' },
  { seq: 5, name: '拼里布后中、肩侧缝肩侧缝肩侧缝肩侧缝肩...', part: '标牌', smv: 21, level: 'B' },
  { seq: 6, name: '拼面袖、做叉、套叉', part: '袖子', smv: 17, level: 'B' },
  { seq: 7, name: '拼面里袖底缝、接袖口', part: '右缝口袋', smv: 68, level: 'B' },
  { seq: 8, name: '车前省', part: '口袋20', smv: 22, level: 'B' },
  { seq: 9, name: '拼面后中肩侧缝肩侧缝肩侧缝肩侧缝侧缝...', part: '袖子', smv: 91, level: 'B' },
  { seq: 10, name: '拼里布后中、肩侧缝拼面里袖底袖口...', part: '标牌', smv: 21, level: 'B' },
  { seq: 11, name: '拼面袖、做叉、套叉', part: '袖子', smv: 17, level: 'B' },
  { seq: 12, name: '拼面里袖底缝、接袖口', part: '右缝口袋', smv: 68, level: 'B' },
  { seq: 13, name: '车前省', part: '口袋20', smv: 22, level: 'B' },
  { seq: 14, name: '车前省', part: '口袋20', smv: 22, level: 'B' }
]
</script>

<style scoped>
.process-video-page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.tab-bar {
  display: flex;
  gap: 0;
  background: #fff;
  border-radius: 8px;
  padding: 4px;
  width: fit-content;
}

.tab-item {
  padding: 8px 24px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #666;
}

.tab-item.active {
  background: #FFA029;
  color: #fff;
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
}

.content-card {
  background: #fff;
  border-radius: 12px;
  padding: 16px;
  flex: 1;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.style-code {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-right: 16px;
}

.style-name {
  font-size: 14px;
  color: #666;
}

.total-count {
  font-size: 13px;
  color: #999;
}

.sub-filter {
  display: flex;
  align-items: center;
  margin-bottom: 12px;
}

.table-footer {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;
  margin-top: 12px;
  font-size: 13px;
  color: #666;
}
</style>
