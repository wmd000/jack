<template>
  <div class="notify-settings">
    <div class="page-header">
      <h2 class="page-title">通知功能设置</h2>
    </div>

    <div class="setting-card">
      <div class="setting-row master-switch-row">
        <div class="setting-info">
          <div class="setting-label">通知总开关</div>
          <div class="setting-desc">开启后将通知消息和预警等，关闭后通知将停止推送。</div>
        </div>
        <a-switch v-model:checked="masterSwitch" />
      </div>
    </div>

    <div class="setting-card channel-card">
      <div class="channel-row">
        <div class="channel-info">
          <div class="setting-label">推送渠道</div>
        </div>
        <a-radio-group v-model:value="globalChannel">
          <a-radio value="sms">短信</a-radio>
          <a-radio value="email">邮件</a-radio>
        </a-radio-group>
      </div>
    </div>

    <div class="steps-container">
      <div class="steps-bar">
        <div
          v-for="(step, index) in notifyTypes"
          :key="step.key"
          class="step-item"
          :class="{
            active: currentStep === index,
            completed: currentStep > index,
            disabled: !masterSwitch
          }"
          @click="masterSwitch && setStep(index)"
        >
          <div class="step-number">
            <CheckCircleOutlined v-if="currentStep > index" />
            <span v-else>{{ index + 1 }}</span>
          </div>
          <div class="step-label">{{ step.label }}</div>
          <div v-if="index < notifyTypes.length - 1" class="step-line"></div>
        </div>
      </div>
    </div>

    <div class="type-content-card" v-if="masterSwitch">
      <div class="type-header">
        <div class="type-info">
          <span class="type-icon" :style="{ background: activeType?.bgColor, color: activeType?.color }">
            <component :is="activeType?.icon" />
          </span>
          <span class="type-label">{{ activeType?.label }}</span>
          <span v-if="activeType?.extra" class="type-extra">{{ activeType?.extra }}</span>
        </div>
        <a-switch v-model:checked="activeType!.enabled" />
      </div>

      <div v-if="activeType?.enabled" class="type-content">
        <div v-if="activeType.key === 'leader'" class="type-hint">
          <span>📋 建议推送给组长，请选择需要接收的人员</span>
        </div>

        <div v-if="activeType.key === 'mechanic'" class="type-hint">
          <span>🔧 建议推送给机修、组长，请选择需要接收的人员</span>
        </div>

        <div v-if="activeType.key === 'warning'" class="type-hint">
          <span>⚠️ 建议推送给组长、管理，请选择需要接收的人员</span>
        </div>

        <div v-if="activeType.key === 'occlusion'" class="type-hint">
          <span>📷 建议推送给组长、管理，请选择需要接收的人员</span>
        </div>

        <div v-if="activeType.key === 'aiDaily'" class="type-hint">
          <span>🤖 建议推送给管理，请选择需要接收日报的人员</span>
        </div>

        <div class="recipient-section">
          <div class="section-header">
            <span class="field-label required">推送对象</span>
            <a-button type="primary" size="small" @click="showQuickSelect(activeType!)">批量添加</a-button>
          </div>

          <div class="recipient-list">
            <div class="recipient-header">
              <div class="col-name">姓名</div>
              <div class="col-contact">{{ globalChannel === 'sms' ? '手机号' : '邮箱' }}</div>
              <div class="col-role">角色</div>
              <div class="col-dept">所在部门</div>
              <div class="col-action">操作</div>
            </div>
            <div v-for="(item, index) in activeType!.recipients" :key="index" class="recipient-row">
              <div class="col-name">
                <span class="cell-text gray-text">{{ item.name }}</span>
              </div>
              <div class="col-contact">
                <a-input
                  v-if="globalChannel === 'sms'"
                  v-model:value="item.phone"
                />
                <a-input
                  v-else
                  v-model:value="item.email"
                />
              </div>
              <div class="col-role">
                <span class="cell-text gray-text">{{ item.role }}</span>
              </div>
              <div class="col-dept">
                <span class="cell-text gray-text">{{ item.department }}</span>
              </div>
              <div class="col-action">
                <DeleteOutlined class="delete-icon" @click="removeRecipient(activeType!, index)" />
              </div>
            </div>
            <div v-if="activeType!.recipients.length === 0" class="recipient-row empty-row">
              <div class="empty-hint">请点击"批量添加"按钮进行添加</div>
            </div>

          </div>
        </div>
      </div>
    </div>

    <div class="nav-footer">
      <a-button
        :disabled="currentStep === 0"
        class="nav-btn prev-btn"
        @click="prevStep"
      >
        上一步
      </a-button>
      <a-button
        v-if="currentStep < notifyTypes.length - 1"
        type="primary"
        class="nav-btn next-btn"
        @click="nextStep"
      >
        下一步
      </a-button>
      <a-button
        v-else
        type="primary"
        class="nav-btn save-btn"
        @click="handleSave"
      >
        保存
      </a-button>
    </div>

    <a-modal
      v-model:open="quickSelectVisible"
      :title="`批量添加 - ${currentType?.label}`"
      :footer="null"
      :width="600"
      centered
    >
      <div class="quick-select-modal">
        <div class="select-section">
          <div class="search-row">
            <a-input
              v-model:value="searchKeyword"
              placeholder="搜索姓名、角色、部门"
              allow-clear
              style="width: 100%"
            />
          </div>
          <div class="section-title">
            <span v-if="currentType?.key === 'leader'">组长列表</span>
            <span v-else-if="currentType?.key === 'mechanic'">机修、组长列表</span>
            <span v-else-if="currentType?.key === 'warning' || currentType?.key === 'occlusion'">组长、管理列表</span>
            <span v-else>管理人员列表</span>
          </div>
          <div class="select-list" :class="{ 'list-leader': currentType?.key === 'leader', 'list-mechanic': currentType?.key === 'mechanic', 'list-warning': currentType?.key !== 'leader' && currentType?.key !== 'mechanic' }">
            <div class="select-item-header">
              <div class="col-check"></div>
              <div class="col-name">姓名</div>
              <div class="col-contact">{{ globalChannel === 'sms' ? '手机号' : '邮箱' }}</div>
              <div class="col-role">角色</div>
              <div class="col-dept">所在部门</div>
            </div>
            <div
              v-for="emp in getFilteredList()"
              :key="emp.id"
              class="select-item"
              :class="{ selected: currentType ? isSelected(currentType, emp) : false }"
              @click="currentType && toggleSelect(currentType, emp)"
            >
              <div class="col-check">
                <div class="item-check" :class="{ checked: currentType && isSelected(currentType, emp) }">
                  <CheckCircleOutlined v-if="currentType && isSelected(currentType, emp)" />
                </div>
              </div>
              <div class="col-name">{{ emp.name }}</div>
              <div class="col-contact">{{ globalChannel === 'sms' ? emp.phone : emp.email }}</div>
              <div class="col-role">{{ emp.role }}</div>
              <div class="col-dept">{{ emp.dept }}</div>
            </div>
            <div v-if="getFilteredList().length === 0" class="empty-tip">
              未找到匹配的人员
            </div>
          </div>
          <div class="add-person-hint">
            如列表中无要添加的人员，请<a @click="goToEmployee">点击此处</a>，在人员管理增加人员之后，再添加该人员。
          </div>
        </div>

        <div class="modal-footer">
          <a-button @click="quickSelectVisible = false">取消</a-button>
          <a-button type="primary" @click="confirmQuickSelect">确认添加</a-button>
        </div>
      </div>
    </a-modal>
  </div>
</template>

<script setup lang="ts">
import { reactive, ref, computed } from 'vue'
import { message } from 'ant-design-vue'
import { useRouter } from 'vue-router'
import {
  CheckCircleOutlined,
  DeleteOutlined,
  TeamOutlined,
  ToolOutlined,
  WarningOutlined,
  EyeInvisibleOutlined,
  RobotOutlined
} from '@ant-design/icons-vue'

interface Recipient {
  name: string
  role: string
  department: string
  phone: string
  email: string
}

interface NotifyType {
  key: string
  label: string
  icon: any
  bgColor: string
  color: string
  extra?: string
  enabled: boolean
  recipients: Recipient[]
}

const router = useRouter()

const masterSwitch = ref(true)
const globalChannel = ref<'sms' | 'email'>('sms')
const currentStep = ref(0)
const quickSelectVisible = ref(false)
const currentType = ref<NotifyType | null>(null)

const searchKeyword = ref('')

const employees = [
  { id: 1, name: '张三', dept: '缝制1线', role: '组长', phone: '13801201111', email: 'zhangsan@example.com' },
  { id: 2, name: '李四', dept: 'Line1', role: '组长', phone: '15901201111', email: 'lisi@example.com' },
  { id: 3, name: '王五', dept: '车间', role: '组长', phone: '13601201111', email: 'wangwu@example.com' },
  { id: 4, name: '赵六', dept: '生产一组', role: '组长', phone: '13701201111', email: 'zhaoliu@example.com' },
  { id: 5, name: '钱七', dept: '缝纫一组', role: '组长', phone: '13501201111', email: 'qianqi@example.com' },
  { id: 6, name: '孙八', dept: '缝制2线', role: '组长', phone: '13401201111', email: 'sunba@example.com' },
  { id: 7, name: '周九', dept: 'Line2', role: '组长', phone: '13301201111', email: 'zhoujiu@example.com' },
  { id: 8, name: '吴十', dept: '缝制3线', role: '组长', phone: '13201201111', email: 'wushi@example.com' },
  { id: 9, name: '郑十一', dept: '生产一组', role: '组长', phone: '18801201111', email: '' },
  { id: 10, name: '陈十二', dept: '生产二组', role: '组长', phone: '18701201111', email: 'chenshier@example.com' },
  { id: 11, name: '刘十三', dept: '车间', role: '机修', phone: '13101201111', email: 'liushisan@example.com' },
  { id: 12, name: '杨十四', dept: '缝制1线', role: '机修', phone: '13001201111', email: 'yangshisi@example.com' },
  { id: 13, name: '黄十五', dept: 'Line1', role: '机修', phone: '15801201111', email: 'huangshiwu@example.com' },
  { id: 14, name: '徐十六', dept: '生产一组', role: '机修', phone: '15701201111', email: '' },
  { id: 15, name: '朱十七', dept: '缝纫一组', role: '机修', phone: '15601201111', email: 'zhushiqi@example.com' },
  { id: 16, name: '何十八', dept: '缝制2线', role: '机修', phone: '', email: 'heshiba@example.com' },
  { id: 17, name: '高十九', dept: 'Line2', role: '机修', phone: '15501201111', email: 'gaoshijiu@example.com' },
  { id: 18, name: '林二十', dept: '缝制3线', role: '机修', phone: '15401201111', email: 'linershi@example.com' },
  { id: 19, name: '马二一', dept: '生产二组', role: '机修', phone: '15301201111', email: 'maeryi@example.com' },
  { id: 20, name: '罗二二', dept: '车间', role: '机修', phone: '15201201111', email: 'luoerer@example.com' },
  { id: 21, name: '周经理', dept: '生产部门', role: '经理', phone: '13901201111', email: 'zhoumgr@example.com' },
  { id: 22, name: '吴主管', dept: '生产部门', role: '主管', phone: '13501201111', email: 'wuzhuguan@example.com' },
  { id: 23, name: '陈主管', dept: '生产部门', role: '主管', phone: '', email: 'chenzhuguan@example.com' },
  { id: 24, name: '刘经理', dept: '生产部门', role: '经理', phone: '13801202222', email: 'liumgr@example.com' },
  { id: 25, name: '赵主管', dept: '生产部门', role: '主管', phone: '13601202222', email: 'zhaozhuguan@example.com' }
]

const leaders = employees.filter(e => e.role === '组长')
const mechanics = employees.filter(e => e.role === '机修')
const managers = employees.filter(e => ['主管', '经理'].includes(e.role))

const notifyTypes = reactive<NotifyType[]>([
  {
    key: 'leader',
    label: '呼叫组长',
    icon: TeamOutlined,
    bgColor: '#E6F7FF',
    color: '#1890FF',
    enabled: true,
    recipients: []
  },
  {
    key: 'mechanic',
    label: '呼叫机修',
    icon: ToolOutlined,
    bgColor: '#F9F0FF',
    color: '#722ED1',
    enabled: true,
    recipients: []
  },
  {
    key: 'warning',
    label: '预警通知',
    icon: WarningOutlined,
    bgColor: '#FFF2E8',
    color: '#FA541C',
    enabled: true,
    recipients: []
  },
  {
    key: 'occlusion',
    label: '遮挡提醒',
    icon: EyeInvisibleOutlined,
    bgColor: '#FFFBE6',
    color: '#FAAD14',
    enabled: true,
    recipients: []
  },
  {
    key: 'aiDaily',
    label: 'AI日报',
    icon: RobotOutlined,
    bgColor: '#E6FFFB',
    color: '#13C2C2',
    extra: '每日07:00定时推送',
    enabled: true,
    recipients: []
  }
])

const activeType = computed(() => notifyTypes[currentStep.value])

function setStep(index: number) {
  currentStep.value = index
}

function prevStep() {
  if (currentStep.value > 0) {
    currentStep.value--
  }
}

function nextStep() {
  if (currentStep.value < notifyTypes.length - 1) {
    currentStep.value++
  }
}

function showQuickSelect(type: NotifyType) {
  currentType.value = type
  searchKeyword.value = ''
  quickSelectVisible.value = true
}

function getCurrentList(): any[] {
  if (!currentType.value) return []
  const key = currentType.value.key
  if (key === 'leader') return leaders
  if (key === 'mechanic') return [...mechanics, ...leaders]
  if (key === 'warning' || key === 'occlusion') return [...leaders, ...managers]
  return managers
}

function getFilteredList(): any[] {
  const list = getCurrentList()
  const kw = searchKeyword.value.trim()
  if (!kw) return list
  return list.filter(emp => {
    return emp.name.includes(kw) || emp.role.includes(kw) || emp.dept.includes(kw)
  })
}

function isSelected(type: NotifyType, emp: any): boolean {
  return type.recipients.some(r => r.name === emp.name)
}

function toggleSelect(type: NotifyType, emp: any) {
  const idx = type.recipients.findIndex(r => r.name === emp.name)
  if (idx > -1) {
    type.recipients.splice(idx, 1)
  } else {
    type.recipients.push({
      name: emp.name,
      role: emp.role,
      department: emp.dept,
      phone: emp.phone,
      email: emp.email
    })
  }
}

function confirmQuickSelect() {
  quickSelectVisible.value = false
  searchKeyword.value = ''
}

function goToEmployee() {
  quickSelectVisible.value = false
  searchKeyword.value = ''
  router.push('/base/employee')
}

function removeRecipient(type: NotifyType, index: number) {
  type.recipients.splice(index, 1)
}

function handleSave() {
  const errors: string[] = []
  const label = globalChannel.value === 'email' ? '邮箱' : '手机号'

  notifyTypes.forEach(type => {
    if (!type.enabled) return

    const validRecipients = type.recipients.filter(r => {
      if (globalChannel.value === 'sms') {
        return r.phone.trim() !== ''
      }
      return r.email.trim() !== ''
    })

    if (validRecipients.length === 0) {
      errors.push(`${type.label}请填写至少一个${label}`)
    }

    if (type.key === 'mechanic') {
      const validDept = type.recipients.filter(r => r.department.trim() !== '')
      if (validDept.length === 0) {
        errors.push(`${type.label}请为机修人员选择负责部门`)
      }
    }
  })

  if (errors.length > 0) {
    errors.forEach(e => message.warning(e))
    return
  }

  message.success('保存成功')
}
</script>

<style scoped>
.notify-settings {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.page-title {
  font-size: 20px;
  font-weight: 600;
  color: #1A1A2E;
  margin: 0;
}

.setting-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px 24px;
}

.channel-card {
  background: #F5F7FA;
  border: 1px solid #E8E8E8;
}

.setting-row, .channel-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.master-switch-row {
  padding-bottom: 16px;
}

.setting-info, .channel-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.setting-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.setting-desc {
  font-size: 13px;
  color: #999;
}

.steps-container {
  background: #fff;
  border-radius: 12px;
  padding: 24px;
}

.steps-bar {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
}

.step-item {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.step-item.disabled {
  cursor: not-allowed;
  opacity: 0.5;
}

.step-number {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: #E8E8E8;
  color: #999;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-weight: 600;
  transition: all 0.3s;
}

.step-item.active .step-number {
  background: #52C41A;
  color: #fff;
}

.step-item.completed .step-number {
  background: #1890FF;
  color: #fff;
}

.step-label {
  font-size: 14px;
  color: #999;
  white-space: nowrap;
  transition: all 0.3s;
}

.step-item.active .step-label {
  color: #52C41A;
  font-weight: 600;
}

.step-item.completed .step-label {
  color: #1890FF;
}

.step-line {
  width: 60px;
  height: 2px;
  background: #E8E8E8;
  margin: 0 12px;
  transition: all 0.3s;
}

.step-item.completed + .step-line {
  background: #1890FF;
}

.type-content-card {
  background: #fff;
  border-radius: 12px;
  padding: 20px 24px;
}

.type-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.type-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.type-icon {
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 16px;
}

.type-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.type-extra {
  font-size: 13px;
  color: #999;
  margin-left: 8px;
}

.type-content {
  margin-top: 20px;
  padding-top: 20px;
  border-top: 1px solid #F0F0F0;
}

.type-hint {
  padding: 8px 12px;
  background: #FFFBE6;
  border-radius: 6px;
  font-size: 13px;
  color: #FA8C16;
  margin-bottom: 12px;
}

.recipient-section {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.section-header {
  display: flex;
  align-items: center;
  gap: 12px;
}

.field-label {
  font-size: 14px;
  color: #666;
  width: 80px;
}

.field-label.required::before {
  content: '*';
  color: #FF4D4F;
  margin-right: 4px;
}

.recipient-list {
  display: flex;
  flex-direction: column;
  gap: 0;
  border: 1px solid #E8E8E8;
  border-radius: 6px;
  overflow: hidden;
}

.recipient-header {
  display: flex;
  align-items: center;
  padding: 10px 0;
  background: #FAFAFA;
  font-weight: 600;
  font-size: 13px;
  color: #666;
  border-bottom: 1px solid #E8E8E8;
  text-align: center;
}

.recipient-header > div {
  text-align: center;
}

.recipient-row {
  display: flex;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid #F5F5F5;
}

.recipient-row:hover {
  background: #FAFAFA;
}

.recipient-row.add-row {
  background: #FFF;
}

.recipient-list .col-name {
  width: 20%;
  flex-shrink: 0;
  padding: 0 8px;
  text-align: center;
}

.recipient-list .col-name :deep(.ant-input) {
  width: 100%;
}

.recipient-list .col-contact {
  width: 25%;
  flex-shrink: 0;
  padding: 0 8px;
  text-align: center;
}

.recipient-list .col-contact :deep(.ant-input) {
  width: 100%;
}

.recipient-list .col-role {
  width: 15%;
  flex-shrink: 0;
  padding: 0 8px;
  text-align: center;
}

.recipient-list .col-role :deep(.ant-input) {
  width: 100%;
}

.recipient-list .col-dept {
  width: 25%;
  flex-shrink: 0;
  padding: 0 8px;
  text-align: center;
}

.recipient-list .col-dept :deep(.ant-input) {
  width: 100%;
}

.recipient-list .col-action {
  width: 15%;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
}

.delete-icon {
  color: #FF4D4F;
  cursor: pointer;
  font-size: 16px;
}

.delete-icon:hover {
  opacity: 0.8;
}

.add-btn {
  background: #52C41A;
  border-color: #52C41A;
}

.cell-text {
  display: block;
  text-align: center;
  font-size: 14px;
  color: #333;
  line-height: 32px;
}

.gray-text {
  color: #999;
}

.empty-row {
  justify-content: center;
  padding: 20px 0;
}

.empty-hint {
  font-size: 13px;
  color: #999;
  text-align: center;
}

.nav-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding: 20px;
  background: #fff;
  border-radius: 12px;
  margin-top: auto;
}

.nav-btn {
  width: 100px;
  height: 40px;
  font-size: 14px;
  border-radius: 8px;
}

.save-btn {
  background: #52C41A;
  border-color: #52C41A;
}

.quick-select-modal {
  padding: 10px 0;
}

.search-row {
  margin-bottom: 12px;
}

.empty-tip {
  padding: 20px;
  text-align: center;
  color: #999;
  font-size: 13px;
}

.add-person-hint {
  margin-top: 12px;
  padding: 8px 12px;
  background: #F5F7FA;
  border-radius: 6px;
  font-size: 13px;
  color: #666;
  text-align: center;
}

.add-person-hint a {
  color: #1890FF;
  cursor: pointer;
}

.add-person-hint a:hover {
  text-decoration: underline;
}

.select-section {
  margin-bottom: 16px;
}

.section-title {
  font-size: 14px;
  font-weight: 600;
  color: #333;
  margin-bottom: 12px;
}

.select-list {
  overflow-y: auto;
  border: 1px solid #E8E8E8;
  border-radius: 6px;
}

.list-leader {
  max-height: 384px;
}

.list-mechanic {
  max-height: 480px;
}

.list-warning {
  max-height: 384px;
}

.select-item {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  cursor: pointer;
  transition: background 0.2s;
  border-top: 1px solid #F5F5F5;
}

.select-item:hover {
  background: #FAFAFA;
}

.select-item.selected {
  background: #E6F7FF;
}

.select-item-header {
  display: flex;
  align-items: center;
  padding: 10px 12px;
  background: #FAFAFA;
  font-weight: 600;
  font-size: 13px;
  color: #666;
  border-bottom: 1px solid #E8E8E8;
}

.col-name {
  width: 80px;
  flex-shrink: 0;
}

.col-contact {
  flex: 1;
  min-width: 140px;
}

.col-role {
  width: 60px;
  flex-shrink: 0;
  text-align: center;
}

.col-dept {
  width: 100px;
  flex-shrink: 0;
}

.col-check {
  width: 40px;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item-check {
  width: 20px;
  height: 20px;
  border: 2px solid #D9D9D9;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #1890FF;
  flex-shrink: 0;
  transition: all 0.2s;
}

.item-check.checked {
  border-color: #1890FF;
  background: #1890FF;
  color: #fff;
}

.item-info {
  flex: 1;
}

.item-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.item-detail {
  font-size: 12px;
  color: #999;
  margin-top: 2px;
}

.item-contact {
  color: #1890FF;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 16px;
  border-top: 1px solid #F0F0F0;
}
</style>
