<template>
  <div class="page">
    <div class="filter-card">
      <a-space>
        <a-input v-model:value="searchText" placeholder="角色名称" style="width: 200px;" />
        <a-button type="primary" class="btn-primary">查询</a-button>
        <a-button type="primary" class="btn-primary" @click="handleAdd">新增</a-button>
        <a-button @click="handleBatchDelete">删除</a-button>
      </a-space>
    </div>

    <a-table
      :columns="cols"
      :data-source="filteredData"
      :pagination="{
        total: filteredData.length,
        current: page,
        pageSize: pageSize,
        showSizeChanger: true,
        showTotal: (total: number) => `共 ${total} 条`,
        position: ['bottomCenter']
      }"
      size="middle"
      :row-selection="rowSelection"
      :row-key="(record: any) => record.id"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'action'">
          <a-button type="link" size="small" @click="handleEdit(record)">修改</a-button>
          <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:open="modalVisible"
      :title="editing ? '修改' : '新增'"
      :footer="null"
      :width="780"
      centered
      class="role-modal"
    >
      <div class="modal-body">
        <div class="form-row">
          <span class="form-label required">角色名称</span>
          <a-input v-model:value="form.name" placeholder="角色名称" style="width: 320px;" />
        </div>
        <div class="form-row">
          <span class="form-label">备注</span>
          <a-input v-model:value="form.remark" placeholder="备注" style="width: 320px;" />
        </div>

        <div class="auth-section">
          <div class="auth-row">
            <div class="auth-label">菜单授权  PC</div>
            <div class="auth-tree">
              <a-tree
                v-model:checkedKeys="checkedMenuKeys"
                checkable
                :tree-data="menuTreeData"
                :default-expand-all="true"
                :check-strictly="false"
              />
            </div>
            <div class="auth-label">数据授权</div>
            <div class="auth-tree">
              <a-tree
                v-model:checkedKeys="checkedDataKeys"
                checkable
                :tree-data="dataTreeData"
                :default-expand-all="true"
              />
            </div>
          </div>
          <div class="auth-row">
            <div class="auth-label">Phone</div>
            <div class="auth-tree">
              <a-tree
                v-model:checkedKeys="checkedPhoneKeys"
                checkable
                :tree-data="phoneTreeData"
                :default-expand-all="true"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="modal-footer">
        <a-button @click="modalVisible = false">取消</a-button>
        <a-button type="primary" @click="handleSubmit">确认</a-button>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { message, Modal } from 'ant-design-vue'

const searchText = ref('')
const page = ref(1)
const pageSize = ref(10)
const modalVisible = ref(false)
const editing = ref<any>(null)

const form = ref({
  name: '',
  remark: ''
})

const checkedMenuKeys = ref<string[]>([])
const checkedDataKeys = ref<string[]>([])
const checkedPhoneKeys = ref<string[]>([])

const roleData = ref([
  { id: 1, name: '管理员', remark: '', ctime: '2024-12-23 15:19:40', utime: '2026-01-12 10:38:36' },
  { id: 2, name: '车工', remark: '', ctime: '2026-03-16 22:12:42', utime: '2026-03-16 22:12:42' },
  { id: 3, name: '组长', remark: '', ctime: '2026-03-24 15:53:18', utime: '2026-03-24 15:53:18' },
  { id: 4, name: 'pad', remark: '', ctime: '2026-03-30 10:25:42', utime: '2026-03-30 10:25:59' },
  { id: 5, name: 'IE', remark: '', ctime: '2026-05-08 09:05:19', utime: '2026-05-08 09:05:19' },
  { id: 6, name: '主管', remark: '', ctime: '2026-05-12 09:45:04', utime: '2026-05-12 09:45:04' },
  { id: 7, name: '经理', remark: '', ctime: '2026-06-23 10:27:40', utime: '2026-06-23 10:27:40' }
])

const filteredData = computed(() => {
  if (!searchText.value) return roleData.value
  return roleData.value.filter(r =>
    r.name.includes(searchText.value)
  )
})

const cols = [
  { title: '', key: 'selection', width: 50 },
  { title: '角色名称', key: 'name', dataIndex: 'name', align: 'center' },
  { title: '备注', key: 'remark', dataIndex: 'remark', align: 'center' },
  { title: '创建时间', key: 'ctime', dataIndex: 'ctime', align: 'center' },
  { title: '更新时间', key: 'utime', dataIndex: 'utime', align: 'center' },
  { title: '操作', key: 'action', align: 'center', width: 150 }
]

const rowSelection = {
  onChange: () => {}
}

const menuTreeData = [
  { title: '首页', key: 'home' },
  {
    title: '基础数据',
    key: 'base',
    children: [
      { title: '部门管理', key: 'dept' },
      { title: '角色管理', key: 'role' },
      { title: '员工管理', key: 'employee' },
      { title: '设备管理', key: 'device' }
    ]
  },
  {
    title: '生产',
    key: 'production',
    children: [
      { title: '款式库', key: 'style' },
      { title: '生产单', key: 'order' },
      { title: '产线换款', key: 'line-change' },
      { title: '工作时断', key: 'work-time' },
      { title: '产量目标', key: 'target' },
      { title: '版房', key: 'pattern' }
    ]
  },
  {
    title: '视频',
    key: 'video',
    children: [
      { title: '工时视频库', key: 'video-lib' },
      { title: '视频预警', key: 'video-warning' },
      { title: '龙虎榜', key: 'video-rank' },
      { title: '视频PK', key: 'video-pk' },
      { title: '改善建议', key: 'video-improve' }
    ]
  },
  { title: '服装参数库', key: 'param' },
  {
    title: '报表',
    key: 'report',
    children: [
      { title: '员工工时报表', key: 'r-time' },
      { title: '员工技能', key: 'r-skill' },
      { title: '工序产量工时', key: 'r-process' },
      { title: 'AI报表', key: 'r-ai' },
      { title: '产中报表', key: 'r-mid' }
    ]
  }
]

const dataTreeData = [
  {
    title: '车间',
    key: 'dept-1',
    children: [
      { title: '缝制1线', key: 'dept-2' },
      { title: 'Line1', key: 'dept-3' }
    ]
  },
  {
    title: '生产部门',
    key: 'dept-5',
    children: [
      { title: '生产一组', key: 'dept-6' }
    ]
  }
]

const phoneTreeData = [
  { title: '首页', key: 'p-home' },
  { title: '参数库', key: 'p-param' },
  {
    title: '我的',
    key: 'p-mine',
    children: [
      { title: '个人信息', key: 'p-profile' },
      { title: '设置', key: 'p-settings' }
    ]
  }
]

function handleAdd() {
  editing.value = null
  form.value = { name: '', remark: '' }
  checkedMenuKeys.value = []
  checkedDataKeys.value = []
  checkedPhoneKeys.value = []
  modalVisible.value = true
}

function handleEdit(record: any) {
  editing.value = record
  form.value = { name: record.name, remark: record.remark }
  checkedMenuKeys.value = ['home']
  checkedDataKeys.value = []
  checkedPhoneKeys.value = []
  modalVisible.value = true
}

function handleDelete(record: any) {
  Modal.confirm({
    title: '确认删除',
    content: `确定要删除角色"${record.name}"吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      message.success('删除成功')
    }
  })
}

function handleBatchDelete() {
  message.info('请先选择要删除的角色')
}

function handleSubmit() {
  if (!form.value.name.trim()) {
    message.warning('请输入角色名称')
    return
  }
  message.success(editing.value ? '修改成功' : '新增成功')
  modalVisible.value = false
}
</script>

<style scoped>
.page {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.filter-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
}
.btn-primary {
  background: #2f3033 !important;
  border-color: #2f3033 !important;
}

:deep(.role-modal .ant-modal-body) {
  padding: 20px 24px 10px;
}

.modal-body {
  padding: 10px 0;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 16px;
  gap: 12px;
}
.form-label {
  width: 90px;
  text-align: right;
  font-size: 14px;
  color: #333;
  flex-shrink: 0;
}
.form-label.required::before {
  content: '*';
  color: #F5222D;
  margin-right: 4px;
}

.auth-section {
  margin-top: 20px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}
.auth-row {
  display: flex;
  gap: 24px;
  margin-bottom: 16px;
  align-items: flex-start;
}
.auth-label {
  width: 90px;
  text-align: right;
  font-size: 14px;
  color: #333;
  flex-shrink: 0;
  padding-top: 4px;
}
.auth-tree {
  flex: 1;
  min-width: 200px;
  border: 1px solid #E8E8E8;
  border-radius: 4px;
  padding: 8px;
  max-height: 220px;
  overflow-y: auto;
  background: #FAFAFA;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}
</style>
