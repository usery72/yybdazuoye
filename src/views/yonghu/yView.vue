<template>
  <el-container class="outer-container">
    <!-- 顶部 Header -->
    <el-header class="header-wrapper">
      <div class="header-left">
        <span class="header-title">饱了吗</span>
      </div>
      <div class="header-right">
        <el-tag type="danger" size="small">饿饿饿</el-tag>
        <span class="header-divider"></span>
        <el-button link type="primary" size="small">我的状态</el-button>
      </div>
    </el-header>

    <el-container>
      <!-- 左侧侧边栏：使用路由模式 -->
      <el-aside width="200px" class="aside-wrapper">
        <el-menu
          :router="true"
          default-active="/b/p3"
          class="aside-menu"
          background-color="#b8c8ed"
          text-color="#397fe0"
          active-text-color="#397fe0"
        >
          <el-menu-item index="/b/p3">
            <el-icon><HomeFilled /></el-icon>
            <span>首页</span>
          </el-menu-item>
          <el-menu-item index="/b/p4">
            <el-icon><ShoppingCart /></el-icon>
            <span>购物车</span>
          </el-menu-item>
          <el-menu-item index="/b/p5">
            <el-icon><User /></el-icon>
            <span>我的</span>
          </el-menu-item>
        </el-menu>
      </el-aside>

      <!-- 主内容区 -->
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { HomeFilled, ShoppingCart, User } from '@element-plus/icons-vue'
</script>

<style scoped>
.outer-container {
  height: 100vh;
}
.header-wrapper {
  background-color: #397fe0;
  color: #333;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 20px;
  line-height: 60px;
}
.header-left {
  display: flex;
  align-items: center;
  gap: 8px;
}
.header-logo {
  height: 30px;
}
.header-title {
  font-size: 30px;
  font-weight: bold;
}
.header-right {
  display: flex;
  align-items: center;
  gap: 16px;
}
.header-divider {
  width: 1px;
  height: 20px;
  background-color: rgba(0, 0, 0, 0.1);
}
.admin-dropdown {
  cursor: pointer;
}
.aside-wrapper {
  background-color: #b8c8ed;
  color: #bfcbd9;
}
.aside-menu {
  border: none;
}

.el-menu-item {
  display: flex;
  align-items: center;
  gap: 8px;
}

.main-wrapper {
  background-color: #f5f5f5;
  color: #333;
  padding: 20px;
}
</style>