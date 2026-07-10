<template>
  <div class="sidebar">
    <div class="project-section">
      <ProjectSelector />
    </div>

    <div class="user-info">
      <a-avatar :size="36" style="background: #FFA029; flex-shrink: 0;">aitu</a-avatar>
      <div class="user-meta">
        <div class="username">aitu</div>
        <div class="user-level">etc4</div>
      </div>
    </div>

    <div class="menu-list">
      <template v-if="isNotifyProject">
        <div
          v-for="item in notifyMenuItems"
          :key="item.key"
          class="menu-group"
        >
          <div
            class="menu-item"
            :class="{ active: isSubItemActive(item) }"
            @click="handleSubClick(item)"
          >
            <component :is="item.icon" class="menu-icon" />
            <span class="menu-title">{{ item.label }}</span>
          </div>
        </div>
      </template>
      <template v-else>
        <div
          v-for="item in menuItems"
          :key="item.key"
          class="menu-group"
        >
        <div
          class="menu-item"
          :class="{ active: isItemActive(item) }"
          @click="handleClick(item)"
        >
          <component :is="item.icon" class="menu-icon" />
          <span class="menu-title">{{ item.label }}</span>
          <DownOutlined
            v-if="item.children"
            class="menu-arrow"
            :class="{ rotated: openKeys.includes(item.key) }"
            @click.stop="toggleExpand(item.key)"
          />
        </div>

        <div
          v-if="item.children && openKeys.includes(item.key)"
          class="sub-menu"
        >
          <template v-for="sub in item.children" :key="sub.key">
            <div
              v-if="!sub.children"
              class="menu-sub-item"
              :class="{ active: isSubItemActive(sub) }"
              @click.stop="handleSubClick(sub)"
            >
              <span class="sub-dot"></span>
              <span>{{ sub.label }}</span>
            </div>
            <div v-else class="menu-group-sub">
              <div
                class="menu-sub-item parent"
                :class="{ active: openKeys.includes(sub.key) }"
                @click.stop="toggleExpand(sub.key)"
              >
                <span class="sub-dot"></span>
                <span>{{ sub.label }}</span>
                <DownOutlined
                  class="menu-arrow-sm"
                  :class="{ rotated: openKeys.includes(sub.key) }"
                />
              </div>
              <div
                v-if="openKeys.includes(sub.key)"
                class="sub-menu-deep"
              >
                <template v-for="leaf in sub.children" :key="leaf.key">
                  <div
                    v-if="!leaf.children"
                    class="menu-leaf-item"
                    :class="{ active: isSubItemActive(leaf) }"
                    @click.stop="handleSubClick(leaf)"
                  >
                    <span class="sub-dot"></span>
                    <span>{{ leaf.label }}</span>
                  </div>
                  <div v-else class="menu-group-deep">
                    <div
                      class="menu-leaf-item parent"
                      :class="{ active: openKeys.includes(leaf.key) }"
                      @click.stop="toggleExpand(leaf.key)"
                    >
                      <span class="sub-dot"></span>
                      <span>{{ leaf.label }}</span>
                      <DownOutlined
                        class="menu-arrow-xs"
                        :class="{ rotated: openKeys.includes(leaf.key) }"
                      />
                    </div>
                    <div
                      v-if="openKeys.includes(leaf.key)"
                      class="sub-menu-level4"
                    >
                      <div
                        v-for="final in leaf.children"
                        :key="final.key"
                        class="menu-final-item"
                        :class="{ active: isSubItemActive(final) }"
                        @click.stop="handleSubClick(final)"
                      >
                        <span class="sub-dot"></span>
                        <span>{{ final.label }}</span>
                      </div>
                    </div>
                  </div>
                </template>
              </div>
            </div>
          </template>
        </div>
        </div>
      </template>
    </div>

    <div class="sidebar-footer">
      <div class="brand">
        <span class="brand-name">Aitu</span>
        <span class="brand-icon">A</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import {
  HomeOutlined,
  DatabaseOutlined,
  AppstoreOutlined,
  PlaySquareOutlined,
  SkinOutlined,
  FileTextOutlined,
  DownOutlined,
  MessageOutlined,
  MailOutlined
} from '@ant-design/icons-vue'
import ProjectSelector from './ProjectSelector.vue'

interface MenuItem {
  key: string
  label: string
  icon?: any
  path?: string
  children?: MenuItem[]
}

const route = useRoute()
const router = useRouter()

// 根据 AI_DESIGN_RULES.md 第 6 节构建菜单
const menuItems: MenuItem[] = [
  {
    key: 'home',
    label: '首页',
    icon: HomeOutlined,
    path: '/home'
  },
  {
    key: 'base',
    label: '基础数据',
    icon: DatabaseOutlined,
    children: [
      { key: 'dept', label: '部门管理', path: '/base/department' },
      { key: 'role', label: '角色管理', path: '/base/role' },
      { key: 'employee', label: '员工管理', path: '/base/employee' },
      { key: 'device', label: '设备管理', path: '/base/device' }
    ]
  },
  {
    key: 'production',
    label: '生产',
    icon: AppstoreOutlined,
    children: [
      { key: 'style', label: '款式库', path: '/production/style' },
      { key: 'order', label: '生产单', path: '/production/order' },
      { key: 'line-change', label: '产线换款', path: '/production/line-change' },
      { key: 'work-time', label: '工作时断', path: '/production/work-time' },
      { key: 'target', label: '产量目标', path: '/production/target' },
      { key: 'pattern', label: '版房', path: '/production/pattern' }
    ]
  },
  {
    key: 'video',
    label: '视频',
    icon: PlaySquareOutlined,
    children: [
      { key: 'video-lib', label: '工时视频库', path: '/video/library' },
      { key: 'video-warning', label: '视频预警', path: '/video/warning' },
      { key: 'video-rank', label: '龙虎榜', path: '/video/rank' },
      { key: 'video-pk', label: '视频PK', path: '/video/pk' },
      { key: 'video-improve', label: '改善建议', path: '/video/improve' }
    ]
  },
  {
    key: 'param',
    label: '服装参数库',
    icon: SkinOutlined
  },
  {
    key: 'report',
    label: '报表',
    icon: FileTextOutlined,
    children: [
      { key: 'r-time', label: '员工工时报表', path: '/report/time' },
      { key: 'r-skill', label: '员工技能', path: '/report/skill' },
      { key: 'r-process', label: '工序产量工时', path: '/report/process' },
      { key: 'r-ai', label: 'AI报表', path: '/report/ai' },
      { key: 'r-mid', label: '产中报表', path: '/report/mid' }
    ]
  },
  {
    key: 'settings',
    label: '设置',
    icon: FileTextOutlined,
    children: [
      { key: 's-notify', label: '消息通知设置', path: '/settings/notify' },
      { key: 's-log', label: '消息通知日志', path: '/settings/log' }
    ]
  }
]

const notifyMenuItems: MenuItem[] = [
  { key: 'sms', label: '短信通知', icon: MessageOutlined, path: '/notify-preview/sms' },
  { key: 'email', label: '邮件通知', icon: MailOutlined, path: '/notify-preview/email' }
]

const isNotifyProject = computed(() => {
  return route.path.startsWith('/notify-preview')
})

const openKeys = ref<string[]>([])

// 初始化：根据当前路由自动展开对应父菜单
watch(
  () => route.path,
  (path) => {
    if (path.includes('/base/')) openKeys.value = Array.from(new Set([...openKeys.value, 'base']))
    if (path.includes('/production/')) openKeys.value = Array.from(new Set([...openKeys.value, 'production']))
    if (path.startsWith('/video') && !path.includes('/video/process') && !path.includes('/video/warning') && !path.includes('/video/slow-case')) openKeys.value = Array.from(new Set([...openKeys.value, 'video']))
    if (path.includes('/report/')) openKeys.value = Array.from(new Set([...openKeys.value, 'report']))
    if (path.startsWith('/ai/') || path.includes('/video/process') || path.includes('/video/warning') || path.includes('/video/slow-case') || path.includes('/pre-production/')) {
      openKeys.value = Array.from(new Set([...openKeys.value, 'pre', 'pre-config']))
    }
    if (path.includes('/settings/')) openKeys.value = Array.from(new Set([...openKeys.value, 'settings']))
  },
  { immediate: true }
)

function isItemActive(item: any): boolean {
  if (!item.path) return false
  return route.path === item.path || route.path.startsWith(item.path + '/')
}

function isSubItemActive(sub: any): boolean {
  if (!sub.path) return false
  return route.path === sub.path
}

function handleClick(item: any) {
  if (item.path) {
    router.push(item.path)
  } else if (item.children) {
    toggleExpand(item.key)
  }
}

function handleSubClick(sub: any) {
  if (sub.path) router.push(sub.path)
}

function toggleExpand(key: string) {
  const idx = openKeys.value.indexOf(key)
  if (idx > -1) openKeys.value.splice(idx, 1)
  else openKeys.value.push(key)
}
</script>

<style scoped>
.sidebar {
  width: 200px;
  height: 100%;
  background: #fff;
  border-right: 1px solid #E8E8E8;
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.project-section {
  padding: 12px 12px 8px;
  border-bottom: 1px solid #F0F0F0;
  flex-shrink: 0;
}

.user-info {
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid #F0F0F0;
  flex-shrink: 0;
}

.user-meta {
  display: flex;
  flex-direction: column;
  line-height: 1.4;
}
.username {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}
.user-level {
  font-size: 12px;
  color: #999;
}

.menu-list {
  flex: 1;
  overflow-y: auto;
  padding: 8px 0;
}

.menu-group {
  display: flex;
  flex-direction: column;
}

.menu-item {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  cursor: pointer;
  transition: all 0.2s;
  position: relative;
  gap: 10px;
  font-size: 14px;
  color: #333;
  user-select: none;
}

.menu-item:hover {
  background: #F5F5F5;
}

.menu-item.active {
  background: #F6FFED;
  color: #52C41A;
}

.menu-item.active::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: #52C41A;
}

.menu-icon {
  font-size: 16px;
  flex-shrink: 0;
}

.menu-title {
  flex: 1;
}

.menu-arrow {
  font-size: 12px;
  color: #999;
  transition: transform 0.2s;
}

.menu-arrow.rotated {
  transform: rotate(180deg);
}

.sub-menu {
  display: flex;
  flex-direction: column;
  background: #FAFAFA;
}

.menu-sub-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 16px 8px 42px;
  font-size: 13px;
  color: #666;
  cursor: pointer;
  position: relative;
}

.menu-sub-item:hover {
  color: #52C41A;
}

.menu-sub-item.active {
  color: #52C41A;
  font-weight: 500;
  background: #F6FFED;
}

.sub-dot {
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #ccc;
  flex-shrink: 0;
}

.menu-sub-item.active .sub-dot {
  background: #52C41A;
}

.menu-group-sub {
  display: flex;
  flex-direction: column;
}

.menu-sub-item.parent {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
}

.menu-arrow-sm {
  font-size: 10px;
  color: #999;
  transition: transform 0.2s;
  margin-right: 4px;
}

.menu-arrow-sm.rotated {
  transform: rotate(180deg);
}

.sub-menu-deep {
  display: flex;
  flex-direction: column;
  background: #F5F5F5;
}

.menu-leaf-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px 7px 56px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
}

.menu-leaf-item:hover {
  color: #52C41A;
}

.menu-leaf-item.active {
  color: #52C41A;
  font-weight: 500;
  background: #F6FFED;
}

.menu-leaf-item .sub-dot {
  width: 3px;
  height: 3px;
  background: #ccc;
}

.menu-leaf-item.active .sub-dot {
  background: #52C41A;
}

.menu-group-deep {
  display: flex;
  flex-direction: column;
}

.menu-leaf-item.parent {
  display: flex;
  align-items: center;
  gap: 8px;
  justify-content: space-between;
}

.menu-arrow-xs {
  font-size: 8px;
  color: #999;
  transition: transform 0.2s;
  margin-right: 4px;
}

.menu-arrow-xs.rotated {
  transform: rotate(180deg);
}

.sub-menu-level4 {
  display: flex;
  flex-direction: column;
  background: #EFEFEF;
}

.menu-final-item {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 16px 6px 70px;
  font-size: 12px;
  color: #666;
  cursor: pointer;
}

.menu-final-item:hover {
  color: #52C41A;
}

.menu-final-item.active {
  color: #52C41A;
  font-weight: 500;
  background: #F6FFED;
}

.menu-final-item .sub-dot {
  width: 2px;
  height: 2px;
  background: #ccc;
}

.menu-final-item.active .sub-dot {
  background: #52C41A;
}

.sidebar-footer {
  padding: 16px;
  border-top: 1px solid #F0F0F0;
  flex-shrink: 0;
}

.brand {
  display: flex;
  align-items: center;
  gap: 6px;
}
.brand-name {
  font-size: 18px;
  font-weight: 700;
  color: #FFA029;
}
.brand-icon {
  width: 20px;
  height: 20px;
  background: #FFA029;
  color: #fff;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
}
</style>
