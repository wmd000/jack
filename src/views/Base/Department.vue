<template>
  <div class="page">
    <a-row :gutter="16">
      <a-col :span="8">
        <div class="left-card">
          <div class="left-header">
            <span class="left-title">组织架构</span>
            <a-button type="link" size="small" @click="handleAddRoot"><PlusOutlined /> 新增</a-button>
          </div>
          <div class="tree">
            <template v-for="item in treeData" :key="item.id">
              <div
                class="tree-item"
                :class="{ 'is-sewing-line': item.isSewingLine, active: selectedId === item.id }"
                :style="{ paddingLeft: 16 + item.level * 20 + 'px' }"
                @click="selectNode(item)"
              >
                <span v-if="item.children && item.children.length > 0" class="tree-expand" @click.stop="toggleExpand(item.id)">
                  {{ expandedKeys.includes(item.id) ? '-' : '+' }}
                </span>
                <span v-else class="tree-expand placeholder"></span>
                <FileOutlined v-if="item.isSewingLine" />
                <FolderOutlined v-else />
                <span class="tree-label">{{ item.name }}</span>
              </div>
              <template v-if="item.children && item.children.length > 0 && expandedKeys.includes(item.id)">
                <template v-for="child in item.children" :key="child.id">
                  <div
                    class="tree-item"
                    :class="{ 'is-sewing-line': child.isSewingLine, active: selectedId === child.id }"
                    :style="{ paddingLeft: 16 + child.level * 20 + 'px' }"
                    @click="selectNode(child)"
                  >
                    <span v-if="child.children && child.children.length > 0" class="tree-expand" @click.stop="toggleExpand(child.id)">
                      {{ expandedKeys.includes(child.id) ? '-' : '+' }}
                    </span>
                    <span v-else class="tree-expand placeholder"></span>
                    <FileOutlined v-if="child.isSewingLine" />
                    <FolderOutlined v-else />
                    <span class="tree-label">{{ child.name }}</span>
                  </div>
                  <template v-if="child.children && child.children.length > 0 && expandedKeys.includes(child.id)">
                    <div
                      v-for="leaf in child.children"
                      :key="leaf.id"
                      class="tree-item"
                      :class="{ 'is-sewing-line': leaf.isSewingLine, active: selectedId === leaf.id }"
                      :style="{ paddingLeft: 16 + leaf.level * 20 + 'px' }"
                      @click="selectNode(leaf)"
                    >
                      <span class="tree-expand placeholder"></span>
                      <FileOutlined v-if="leaf.isSewingLine" />
                      <UserOutlined v-else />
                      <span class="tree-label">{{ leaf.name }}</span>
                    </div>
                  </template>
                </template>
              </template>
            </template>
          </div>
        </div>
      </a-col>
      <a-col :span="16">
        <a-table
          :columns="cols"
          :data-source="tableData"
          :pagination="false"
          size="middle"
          :row-key="(record: any) => record.id"
        >
          <template #bodyCell="{ column, record }">
            <template v-if="column.key === 'name'">
              <span :style="{ paddingLeft: record.level * 20 + 'px' }">
                <span v-if="record.level > 0" style="opacity: 0.4;">
                  {{ record.children && record.children.length > 0 ? '-' : '-' }}
                </span>
                <span style="margin-left: 4px;">{{ record.name }}</span>
              </span>
            </template>
            <template v-if="column.key === 'action'">
              <a-button type="link" size="small" @click="handleEdit(record)">修改</a-button>
              <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
            </template>
          </template>
        </a-table>
      </a-col>
    </a-row>

    <a-modal
      v-model:open="modalVisible"
      :title="editing ? '修改' : '新增'"
      :footer="null"
      :width="420"
      centered
    >
      <div class="modal-body">
        <div class="form-row">
          <span class="form-label">是否为缝制线：</span>
          <a-switch v-model:checked="form.isSewingLine" />
        </div>
        <div class="form-row">
          <span class="form-label required">名称：</span>
          <a-input v-model:value="form.name" placeholder="请输入名称" style="width: 200px;" />
        </div>
        <div class="form-row">
          <span class="form-label">排序：</span>
          <a-input-number v-model:value="form.sort" :min="0" style="width: 200px;" />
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
import {
  PlusOutlined,
  FolderOutlined,
  FileOutlined,
  UserOutlined
} from '@ant-design/icons-vue'
import { message, Modal } from 'ant-design-vue'

interface DeptNode {
  id: number
  name: string
  parentId: number | null
  parentName: string
  sort: number
  isSewingLine: boolean
  level: number
  ctime: string
  utime: string
  children?: DeptNode[]
}

const expandedKeys = ref<number[]>([1, 5])
const selectedId = ref<number | null>(null)
const modalVisible = ref(false)
const editing = ref<DeptNode | null>(null)
const form = ref({
  name: '',
  sort: 0,
  isSewingLine: false
})

const deptList: DeptNode[] = [
  { id: 1, name: '车间', parentId: null, parentName: '', sort: 0, isSewingLine: false, level: 0, ctime: '2025-12-30 16:17:17', utime: '2026-03-24 13:02:01' },
  { id: 2, name: '缝制1线', parentId: 1, parentName: '车间', sort: 1, isSewingLine: true, level: 1, ctime: '2025-12-30 16:17:17', utime: '2026-03-24 13:57:51' },
  { id: 3, name: 'Line1', parentId: 1, parentName: '车间', sort: 2, isSewingLine: true, level: 1, ctime: '2025-12-30 16:17:17', utime: '2026-03-24 13:58:00' },
  { id: 5, name: '生产部门', parentId: null, parentName: '', sort: 0, isSewingLine: false, level: 0, ctime: '2026-06-23 10:25:49', utime: '2026-06-23 10:25:49' },
  { id: 6, name: '生产一组', parentId: 5, parentName: '生产部门', sort: 0, isSewingLine: false, level: 1, ctime: '2026-06-23 10:26:07', utime: '2026-06-23 10:26:07' },
  { id: 7, name: '缝纫一组', parentId: 6, parentName: '生产一组', sort: 0, isSewingLine: false, level: 2, ctime: '2026-06-23 10:26:25', utime: '2026-06-23 10:26:25' },
  { id: 8, name: '王梦娣', parentId: 6, parentName: '生产一组', sort: 0, isSewingLine: false, level: 2, ctime: '2026-06-23 10:27:00', utime: '2026-06-23 10:27:00' }
]

const treeData = computed(() => {
  const map = new Map<number, DeptNode>()
  deptList.forEach(d => map.set(d.id, { ...d, children: [] }))
  const roots: DeptNode[] = []
  map.forEach(node => {
    if (node.parentId === null) {
      roots.push(node)
    } else {
      const parent = map.get(node.parentId)
      if (parent) {
        parent.children!.push(node)
      }
    }
  })
  return roots
})

const tableData = computed(() => {
  const flatten = (nodes: DeptNode[]): DeptNode[] => {
    let result: DeptNode[] = []
    nodes.forEach(n => {
      result.push(n)
      if (n.children && n.children.length > 0) {
        result = result.concat(flatten(n.children))
      }
    })
    return result
  }
  return flatten(treeData.value)
})

const cols = [
  { title: '名称', key: 'name', dataIndex: 'name', width: '25%' },
  { title: '上级部门', key: 'parentName', dataIndex: 'parentName', width: '15%' },
  { title: '排序', key: 'sort', dataIndex: 'sort', width: '10%' },
  { title: '创建时间', key: 'ctime', dataIndex: 'ctime', width: '20%' },
  { title: '更新时间', key: 'utime', dataIndex: 'utime', width: '20%' },
  { title: '操作', key: 'action', width: '10%' }
]

function toggleExpand(id: number) {
  const idx = expandedKeys.value.indexOf(id)
  if (idx > -1) expandedKeys.value.splice(idx, 1)
  else expandedKeys.value.push(id)
}

function selectNode(node: DeptNode) {
  selectedId.value = node.id
}

function handleAddRoot() {
  editing.value = null
  form.value = { name: '', sort: 0, isSewingLine: false }
  modalVisible.value = true
}

function handleEdit(record: DeptNode) {
  editing.value = record
  form.value = {
    name: record.name,
    sort: record.sort,
    isSewingLine: record.isSewingLine
  }
  modalVisible.value = true
}

function handleDelete(record: DeptNode) {
  Modal.confirm({
    title: '确认删除',
    content: `确定要删除"${record.name}"吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      message.success('删除成功')
    }
  })
}

function handleSubmit() {
  if (!form.value.name.trim()) {
    message.warning('请输入名称')
    return
  }
  message.success(editing.value ? '修改成功' : '新增成功')
  modalVisible.value = false
}
</script>

<style scoped>
.page { padding: 0; }
.left-card {
  background: #fff;
  border-radius: 8px;
  padding: 16px;
  min-height: 500px;
}
.left-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
  padding-bottom: 12px;
  border-bottom: 1px solid #F0F0F0;
}
.left-title {
  font-weight: 600;
  font-size: 15px;
}
.tree {
  user-select: none;
}
.tree-item {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 6px 8px;
  font-size: 13px;
  color: #333;
  border-radius: 4px;
  cursor: pointer;
}
.tree-item:hover {
  background: #F5F5F5;
}
.tree-item.active {
  background: #E6F7FF;
  color: #1890FF;
}
.tree-expand {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 16px;
  height: 16px;
  font-size: 12px;
  color: #666;
}
.tree-expand.placeholder {
  visibility: hidden;
}
.tree-label {
  flex: 1;
}
.is-sewing-line {
  color: #1890FF;
}

.modal-body {
  padding: 20px 0 10px;
}
.form-row {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 12px;
}
.form-label {
  width: 120px;
  text-align: right;
  font-size: 14px;
  color: #333;
}
.form-label.required::before {
  content: '*';
  color: #F5222D;
  margin-right: 4px;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}
</style>
