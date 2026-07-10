<template>
  <div class="top-header">
    <div class="breadcrumb">
      <span
        v-for="(item, index) in breadcrumbs"
        :key="index"
        class="breadcrumb-item"
        :class="{ active: index === breadcrumbs.length - 1 }"
      >
        {{ item }}
        <span v-if="index < breadcrumbs.length - 1" class="sep">/</span>
      </span>
    </div>

    <div class="header-actions">
      <span class="brand-text">Aitu</span>
      <a-button type="link" size="small">App 二维码</a-button>
      <a-dropdown>
        <a-button type="link" size="small">简体中文 <DownOutlined /></a-button>
        <template #overlay>
          <a-menu>
            <a-menu-item>简体中文</a-menu-item>
            <a-menu-item>English</a-menu-item>
          </a-menu>
        </template>
      </a-dropdown>
      <a-badge :count="notifUnreadCount" size="small">
        <BellOutlined style="font-size: 16px; cursor: pointer;" @click="notifDrawerVisible = true" />
      </a-badge>
      <a-button type="link" size="small">修改密码</a-button>
      <a-button type="link" size="small">退出登录</a-button>
    </div>
  </div>

  <NotificationDrawer v-model:open="notifDrawerVisible" />
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { DownOutlined, BellOutlined } from '@ant-design/icons-vue'
import NotificationDrawer from '../common/NotificationDrawer.vue'

const route = useRoute()
const notifDrawerVisible = ref(false)
const notifUnreadCount = ref(3)

const breadcrumbs = computed(() => {
  return (route.meta.breadcrumb as string[]) || ['首页']
})
</script>

<style scoped>
.top-header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #E8E8E8;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 24px;
}

.breadcrumb {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
}

.breadcrumb-item {
  color: #666;
}

.breadcrumb-item.active {
  color: #FFA029;
  font-weight: 500;
}

.sep {
  margin-left: 8px;
  color: #ccc;
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.brand-text {
  font-weight: 600;
  color: #333;
}
</style>
