<template>
  <a-layout style="height: 100vh; background: #F0F2F5;">
    <a-layout-sider width="200" style="background: #fff;">
      <Sidebar />
    </a-layout-sider>
    <a-layout>
      <a-layout-header style="padding: 0; height: auto; background: transparent; line-height: normal;">
        <TopHeader />
      </a-layout-header>
      <a-layout-content style="padding: 20px; overflow-y: auto;">
        <router-view />
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import Sidebar from './Sidebar.vue'
import TopHeader from './TopHeader.vue'
</script>
