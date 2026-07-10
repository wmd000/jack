<template>
  <div class="project-selector">
    <a-dropdown trigger="click" placement="bottomLeft">
      <div class="project-current">
        <FolderOutlined class="project-icon" />
        <span class="project-name">{{ currentProject.name }}</span>
        <DownOutlined class="project-arrow" />
      </div>
      <template #overlay>
        <a-menu class="project-menu" @click="handleSelect">
          <a-menu-item
            v-for="p in projects"
            :key="p.key"
            :disabled="p.key === currentProject.key"
          >
            <span class="menu-project-icon">
              <component :is="p.icon" />
            </span>
            <span>{{ p.name }}</span>
            <CheckOutlined v-if="p.key === currentProject.key" class="menu-check" />
          </a-menu-item>
        </a-menu>
      </template>
    </a-dropdown>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue'
import { useRouter } from 'vue-router'
import {
  FolderOutlined,
  DesktopOutlined,
  MessageOutlined,
  DownOutlined,
  CheckOutlined
} from '@ant-design/icons-vue'

interface Project {
  key: string
  name: string
  icon: any
  path: string
}

const router = useRouter()

const projects: Project[] = [
  { key: 'aitu', name: '艾图pc端', icon: DesktopOutlined, path: '/home' },
  { key: 'notify', name: '消息通知短信和邮箱', icon: MessageOutlined, path: '/notify-preview/sms' }
]

const currentProject = ref<Project>(projects[0])

watch(() => router.currentRoute.value.path, (path) => {
  if (path.startsWith('/notify-preview')) {
    currentProject.value = projects[1]
  } else {
    currentProject.value = projects[0]
  }
}, { immediate: true })

function handleSelect({ key }: { key: string }) {
  const p = projects.find(x => x.key === key)
  if (p) {
    router.push(p.path)
  }
}
</script>

<style scoped>
.project-selector {
  flex-shrink: 0;
}

.project-current {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 14px;
  background: #F5F5F5;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  user-select: none;
}

.project-current:hover {
  background: #EBEBEB;
}

.project-icon {
  color: #FFA029;
  font-size: 16px;
}

.project-name {
  font-size: 14px;
  font-weight: 500;
  color: #333;
}

.project-arrow {
  font-size: 11px;
  color: #999;
}

:deep(.project-menu) {
  min-width: 220px;
  padding: 4px 0;
}

:deep(.project-menu .ant-dropdown-menu-item) {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 10px 16px;
  font-size: 14px;
}

.menu-project-icon {
  color: #FFA029;
  font-size: 16px;
}

.menu-check {
  margin-left: auto;
  color: #52C41A;
  font-size: 14px;
}
</style>
