<template>
  <div class="page">
    <div class="filter-card">
      <a-row :gutter="12" align="middle">
        <a-col :span="6">
          <a-input-search v-model:value="searchText" placeholder="工号/姓名/部门/角色" @search="handleSearch" />
        </a-col>
        <a-col :span="18" style="text-align: right;">
          <a-space :size="8">
            <a-button type="primary" class="btn-primary" @click="handleAdd">新增</a-button>
            <a-button @click="handleBatchDelete">删除</a-button>
            <a-button @click="handleTemplateDownload">模板下载</a-button>
            <a-button @click="handleImport">导入</a-button>
            <a-button @click="handleExport">导出</a-button>
            <a-button @click="handlePrint">打印</a-button>
          </a-space>
        </a-col>
      </a-row>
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
      :row-selection="rowSelection"
      size="middle"
      :row-key="(record: any) => record.id"
      :scroll="{ x: 1200 }"
    >
      <template #bodyCell="{ column, record }">
        <template v-if="column.key === 'phone'">
          {{ maskPhone(record.phone) }}
        </template>
        <template v-if="column.key === 'face'">
          <a v-if="record.face" @click.stop="viewFace(record)">查看</a>
          <span v-else style="color: #999;">{{ record.face || '-' }}</span>
        </template>
        <template v-if="column.key === 'sysUser' || column.key === 'status'">
          <a-tag :color="record[column.key] === '启用' ? 'orange' : 'default'">
            {{ record[column.key] }}
          </a-tag>
        </template>
        <template v-if="column.key === 'action'">
          <a-button type="link" size="small" @click="handleEdit(record)">修改</a-button>
          <a-button type="link" size="small" danger @click="handleDelete(record)">删除</a-button>
        </template>
      </template>
    </a-table>

    <a-modal
      v-model:open="modalVisible"
      :title="editing ? '修改员工' : '新增'"
      :footer="null"
      :width="760"
      centered
    >
      <div class="modal-form">
        <a-form layout="vertical">
          <a-row :gutter="32">
            <a-col :span="8">
              <a-form-item label="姓名" required>
                <a-input v-model:value="form.name" placeholder="姓名" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="工号" required>
                <a-input v-model:value="form.no" placeholder="请输入数字、字母或_" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="所属部门" required>
                <a-select
                  v-model:value="form.dept"
                  placeholder="选择部门"
                  show-search
                  style="width: 100%;"
                >
                  <a-select-option value="车间">车间</a-select-option>
                  <a-select-option value="缝制1线">缝制1线</a-select-option>
                  <a-select-option value="Line1">Line1</a-select-option>
                  <a-select-option value="生产部门">生产部门</a-select-option>
                  <a-select-option value="生产一组">生产一组</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row :gutter="32">
            <a-col :span="8">
              <a-form-item label="角色配置" required>
                <a-select
                  v-model:value="form.role"
                  placeholder="角色配置"
                  style="width: 100%;"
                >
                  <a-select-option value="管理员">管理员</a-select-option>
                  <a-select-option value="车工">车工</a-select-option>
                  <a-select-option value="组长">组长</a-select-option>
                  <a-select-option value="pad">pad</a-select-option>
                  <a-select-option value="IE">IE</a-select-option>
                  <a-select-option value="主管">主管</a-select-option>
                  <a-select-option value="经理">经理</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="岗位" required>
                <a-select
                  v-model:value="form.job"
                  placeholder="请选择"
                  style="width: 100%;"
                >
                  <a-select-option value="车工">车工</a-select-option>
                  <a-select-option value="组长">组长</a-select-option>
                  <a-select-option value="主管">主管</a-select-option>
                  <a-select-option value="经理">经理</a-select-option>
                </a-select>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="系统用户">
                <a-radio-group v-model:value="form.sysUser">
                  <a-radio value="启用">启用</a-radio>
                  <a-radio value="禁用">停用</a-radio>
                </a-radio-group>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row :gutter="32">
            <a-col :span="8">
              <a-form-item label="密码">
                <a-input-password v-model:value="form.password" placeholder="密码" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="状态">
                <a-radio-group v-model:value="form.status">
                  <a-radio value="启用">启用</a-radio>
                  <a-radio value="禁用">停用</a-radio>
                </a-radio-group>
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="性别">
                <a-radio-group v-model:value="form.gender">
                  <a-radio value="男">男</a-radio>
                  <a-radio value="女">女</a-radio>
                  <a-radio value="保密">保密</a-radio>
                </a-radio-group>
              </a-form-item>
            </a-col>
          </a-row>

          <a-row :gutter="32">
            <a-col :span="8">
              <a-form-item label="确认密码">
                <a-input-password v-model:value="form.confirmPassword" placeholder="确认密码" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="手机号">
                <a-input v-model:value="form.phone" placeholder="请输入手机号" />
              </a-form-item>
            </a-col>
            <a-col :span="8">
              <a-form-item label="上传人脸照片">
                <a-upload
                  :show-upload-list="false"
                  accept="image/*"
                  :before-upload="beforeUpload"
                >
                  <div class="face-upload-box">
                    <PlusOutlined />
                    <div class="upload-text">上传照片</div>
                  </div>
                </a-upload>
                <div class="face-tip">需要正面、肩部及其以上的照片，需要露出五官</div>
              </a-form-item>
            </a-col>
          </a-row>
        </a-form>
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
import { PlusOutlined } from '@ant-design/icons-vue'

const searchText = ref('')
const page = ref(1)
const pageSize = ref(10)
const modalVisible = ref(false)
const editing = ref<any>(null)

const form = ref({
  name: '',
  no: '',
  dept: '',
  role: '',
  job: '',
  sysUser: '启用',
  status: '启用',
  gender: '男',
  password: '',
  confirmPassword: '',
  phone: ''
})

const employeeData = ref([
  { id: 1, name: 'Steven', no: '202560', face: '', dept: 'Line1', role: '管理员', job: '车工', sysUser: '启用', status: '启用', phone: '13812345678', ctime: '2025-12-30 16:17:21', utime: '2026-07-08 23:01:29' },
  { id: 2, name: 'aitu', no: 'aitu', face: '-', dept: '', role: '正式版', job: '主管', sysUser: '启用', status: '启用', phone: '13987654321', ctime: '2024-12-24 16:38:00', utime: '2026-06-10 09:47:34' },
  { id: 3, name: 'coats', no: 'coats', face: '', dept: '车间', role: 'pad', job: '主管', sysUser: '启用', status: '启用', phone: '13700001111', ctime: '2026-03-30 10:28:20', utime: '2026-05-19 13:52:04' },
  { id: 4, name: 'Kevin', no: '202539', face: '', dept: 'Line1', role: '管理员', job: '车工', sysUser: '启用', status: '启用', phone: '13622223333', ctime: '2025-12-30 16:17:20', utime: '2026-05-19 13:52:02' },
  { id: 5, name: 'Mike', no: '202555', face: '', dept: 'Line1', role: '管理员', job: '车工', sysUser: '启用', status: '启用', phone: '13555556666', ctime: '2025-12-30 16:17:21', utime: '2026-05-19 13:51:58' },
  { id: 6, name: 'Sunny', no: '202512', face: '', dept: 'Line1', role: '管理员', job: '车工', sysUser: '启用', status: '启用', phone: '13477778888', ctime: '2025-12-30 16:17:18', utime: '2026-05-19 13:51:53' },
  { id: 7, name: 'Jimmy', no: '202545', face: '', dept: 'Line1', role: '管理员', job: '车工', sysUser: '启用', status: '启用', phone: '13399990000', ctime: '2025-12-30 16:17:20', utime: '2026-05-19 13:51:49' },
  { id: 8, name: '李四', no: '01234', face: '', dept: '缝制1线', role: '组长', job: '组长', sysUser: '启用', status: '启用', phone: '13811112222', ctime: '2026-05-12 10:00:00', utime: '2026-05-12 10:00:00' },
  { id: 9, name: '张三', no: '202501', face: '', dept: '缝制1线', role: '车工', job: '车工', sysUser: '启用', status: '启用', phone: '13933334444', ctime: '2025-12-30 16:17:17', utime: '2026-05-19 13:50:00' },
  { id: 10, name: '王五', no: '202502', face: '', dept: '缝制1线', role: '车工', job: '车工', sysUser: '启用', status: '启用', phone: '13655556666', ctime: '2025-12-30 16:17:18', utime: '2026-05-19 13:50:10' },
  { id: 11, name: '赵六', no: '202503', face: '', dept: 'Line1', role: '车工', job: '车工', sysUser: '启用', status: '禁用', phone: '13777778888', ctime: '2025-12-30 16:17:19', utime: '2026-05-19 13:50:20' },
  { id: 12, name: '钱七', no: '202504', face: '', dept: 'Line1', role: '车工', job: '车工', sysUser: '禁用', status: '启用', phone: '13899990000', ctime: '2025-12-30 16:17:20', utime: '2026-05-19 13:50:30' },
  { id: 13, name: '孙八', no: '202505', face: '', dept: '生产一组', role: '组长', job: '组长', sysUser: '启用', status: '启用', phone: '13511112222', ctime: '2026-06-23 10:28:00', utime: '2026-06-23 10:28:00' },
  { id: 14, name: '周九', no: '202506', face: '', dept: '生产一组', role: '车工', job: '车工', sysUser: '启用', status: '启用', phone: '13633334444', ctime: '2026-06-23 10:29:00', utime: '2026-06-23 10:29:00' },
  { id: 15, name: '吴十', no: '202507', face: '', dept: '缝纫一组', role: '车工', job: '车工', sysUser: '启用', status: '启用', phone: '13755556666', ctime: '2026-06-23 10:30:00', utime: '2026-06-23 10:30:00' },
  { id: 16, name: '郑十一', no: '202508', face: '', dept: '缝纫一组', role: '车工', job: '车工', sysUser: '启用', status: '启用', phone: '13877778888', ctime: '2026-06-23 10:31:00', utime: '2026-06-23 10:31:00' },
  { id: 17, name: '王十二', no: '202509', face: '', dept: '车间', role: 'IE', job: 'IE工程师', sysUser: '启用', status: '启用', phone: '13999990000', ctime: '2026-05-08 09:05:19', utime: '2026-05-08 09:05:19' },
  { id: 18, name: '李经理', no: '202510', face: '', dept: '生产部门', role: '经理', job: '经理', sysUser: '启用', status: '启用', phone: '13811114444', ctime: '2026-06-23 10:27:40', utime: '2026-06-23 10:27:40' },
  { id: 19, name: '陈主管', no: '202511', face: '', dept: '生产部门', role: '主管', job: '主管', sysUser: '启用', status: '启用', phone: '13922223333', ctime: '2026-05-12 09:45:04', utime: '2026-05-12 09:45:04' }
])

const filteredData = computed(() => {
  if (!searchText.value) return employeeData.value
  const s = searchText.value.toLowerCase()
  return employeeData.value.filter(e =>
    e.name.toLowerCase().includes(s) ||
    e.no.toLowerCase().includes(s) ||
    e.dept.includes(s) ||
    e.role.includes(s)
  )
})

const cols = [
  { title: '', key: 'selection', width: 50 },
  { title: '姓名', key: 'name', dataIndex: 'name', width: 90, fixed: 'left' },
  { title: '工号', key: 'no', dataIndex: 'no', width: 90 },
  { title: '手机号', key: 'phone', dataIndex: 'phone', width: 130 },
  { title: '人脸识别', key: 'face', dataIndex: 'face', width: 100 },
  { title: '所属部门', key: 'dept', dataIndex: 'dept', width: 110 },
  { title: '角色', key: 'role', dataIndex: 'role', width: 100 },
  { title: '岗位', key: 'job', dataIndex: 'job', width: 100 },
  { title: '系统用户', key: 'sysUser', dataIndex: 'sysUser', width: 100 },
  { title: '状态', key: 'status', dataIndex: 'status', width: 90 },
  { title: '创建时间', key: 'ctime', dataIndex: 'ctime', width: 170 },
  { title: '更新时间', key: 'utime', dataIndex: 'utime', width: 170 },
  { title: '操作', key: 'action', width: 130, fixed: 'right' }
]

const rowSelection = {
  onChange: () => {}
}

function handleSearch() {
  page.value = 1
}

function maskPhone(phone: string) {
  if (!phone || phone.length < 7) return phone || '-'
  return phone.substring(0, 3) + '****' + phone.substring(7)
}

function handleAdd() {
  editing.value = null
  form.value = {
    name: '',
    no: '',
    dept: '',
    role: '',
    job: '',
    sysUser: '启用',
    status: '启用',
    gender: '男',
    password: '',
    confirmPassword: '',
    phone: ''
  }
  modalVisible.value = true
}

function handleEdit(record: any) {
  editing.value = record
  form.value = {
    name: record.name,
    no: record.no,
    dept: record.dept,
    role: record.role,
    job: record.job,
    sysUser: record.sysUser,
    status: record.status,
    gender: '男',
    password: '',
    confirmPassword: '',
    phone: record.phone || ''
  }
  modalVisible.value = true
}

function handleDelete(record: any) {
  Modal.confirm({
    title: '确认删除',
    content: `确定要删除员工"${record.name}"吗？`,
    okText: '确定',
    cancelText: '取消',
    onOk: () => {
      message.success('删除成功')
    }
  })
}

function handleBatchDelete() {
  message.info('请先选择要删除的员工')
}

function handleTemplateDownload() {
  message.success('模板下载成功')
}

function handleImport() {
  message.info('请选择要导入的Excel文件')
}

function handleExport() {
  message.success('导出成功')
}

function handlePrint() {
  message.info('正在准备打印...')
}

function viewFace(_record: any) {
  message.info('查看人脸照片')
}

function beforeUpload() {
  message.success('人脸照片上传成功')
  return false
}

function handleSubmit() {
  if (!form.value.name.trim()) {
    message.warning('请输入姓名')
    return
  }
  if (!form.value.no.trim()) {
    message.warning('请输入工号')
    return
  }
  if (!form.value.dept) {
    message.warning('请选择所属部门')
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

.modal-form {
  padding: 10px 0;
}
.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}

.face-upload-box {
  width: 100px;
  height: 100px;
  border: 1px dashed #D9D9D9;
  border-radius: 4px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: #999;
  background: #FAFAFA;
  transition: border-color 0.2s;
}

.face-upload-box:hover {
  border-color: #1890FF;
  color: #1890FF;
}

.face-upload-box :deep(.anticon) {
  font-size: 24px;
  margin-bottom: 4px;
}

.upload-text {
  font-size: 13px;
}

.face-tip {
  font-size: 12px;
  color: #999;
  margin-top: 8px;
  line-height: 1.5;
}
</style>
