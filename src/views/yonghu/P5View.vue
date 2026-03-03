<template>
  <div class="p5-view">
    <h2>用户中心</h2>

    <el-tabs v-model="activeTab" class="demo-tabs">
     
      <el-tab-pane label="登录" name="login">
        <el-form :model="loginForm" label-width="60px">
          <el-form-item label="用户名">
            <el-input v-model="loginForm.username" placeholder="用户名" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="loginForm.password" type="password" placeholder="密码" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="login">登录</el-button>
          </el-form-item>
        </el-form>
        <p v-if="loginMessage" :class="loginSuccess ? 'success' : 'error'">{{ loginMessage }}</p >
      </el-tab-pane>

      <el-tab-pane label="注册" name="register">
        <el-form :model="registerForm" label-width="70px">
          <el-form-item label="用户名">
            <el-input v-model="registerForm.username" placeholder="用户名" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="registerForm.password" type="password" placeholder="密码" show-password />
          </el-form-item>
          <el-form-item label="确认密码">
            <el-input v-model="registerForm.confirmPassword" type="password" placeholder="确认密码" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="register">注册</el-button>
          </el-form-item>
        </el-form>
        <p v-if="registerMessage" :class="registerSuccess ? 'success' : 'error'">{{ registerMessage }}</p >
      </el-tab-pane>

      <el-tab-pane label="修改密码" name="changePwd">
        <div v-if="!isLoggedIn">
          <p class="error">请先登录</p >
        </div>
        <el-form v-else :model="changePwdForm" label-width="80px">
          <el-form-item label="旧密码">
            <el-input v-model="changePwdForm.oldPassword" type="password" placeholder="旧密码" show-password />
          </el-form-item>
          <el-form-item label="新密码">
            <el-input v-model="changePwdForm.newPassword" type="password" placeholder="新密码" show-password />
          </el-form-item>
          <el-form-item label="确认新密码">
            <el-input v-model="changePwdForm.confirmNewPassword" type="password" placeholder="确认新密码" show-password />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="changePassword">确认修改</el-button>
          </el-form-item>
        </el-form>
        <p v-if="changePwdMessage" :class="changePwdSuccess ? 'success' : 'error'">{{ changePwdMessage }}</p >
      </el-tab-pane>
    </el-tabs>

    <div v-if="isLoggedIn" class="status">
      当前登录用户：<strong>{{ currentUser }}</strong>
      <el-button type="danger" size="small" @click="logout">退出登录</el-button>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { ElMessage } from 'element-plus'

const activeTab = ref('login')

const loginForm = ref({ username: '', password: '' })
const loginMessage = ref('')
const loginSuccess = ref(false)

const registerForm = ref({ username: '', password: '', confirmPassword: '' })
const registerMessage = ref('')
const registerSuccess = ref(false)

const changePwdForm = ref({ oldPassword: '', newPassword: '', confirmNewPassword: '' })
const changePwdMessage = ref('')
const changePwdSuccess = ref(false)

const currentUser = ref(localStorage.getItem('currentUser') || '')
const isLoggedIn = computed(() => !!currentUser.value)

watch(currentUser, (newVal) => {
  if (newVal) {
    localStorage.setItem('currentUser', newVal)
  } else {
    localStorage.removeItem('currentUser')
  }
})

function getUsers() {
  const users = localStorage.getItem('users')
  return users ? JSON.parse(users) : []
}
function saveUsers(users) {
  localStorage.setItem('users', JSON.stringify(users))
}

function login() {
  const { username, password } = loginForm.value
  if (!username || !password) {
    loginMessage.value = '用户名和密码不能为空'
    loginSuccess.value = false
    return
  }
  const users = getUsers()
  const user = users.find(u => u.username === username && u.password === password)
  if (user) {
    currentUser.value = username
    loginMessage.value = '登录成功！'
    loginSuccess.value = true
    loginForm.value = { username: '', password: '' }
    ElMessage.success('登录成功')
  } else {
    loginMessage.value = '用户名或密码错误'
    loginSuccess.value = false
  }
}

function register() {
  const { username, password, confirmPassword } = registerForm.value
  if (!username || !password || !confirmPassword) {
    registerMessage.value = '请填写所有字段'
    registerSuccess.value = false
    return
  }
  if (password !== confirmPassword) {
    registerMessage.value = '两次密码不一致'
    registerSuccess.value = false
    return
  }
  const users = getUsers()
  if (users.some(u => u.username === username)) {
    registerMessage.value = '用户名已存在'
    registerSuccess.value = false
    return
  }
  users.push({ username, password })
  saveUsers(users)
  registerMessage.value = '注册成功，请登录'
  registerSuccess.value = true
  registerForm.value = { username: '', password: '', confirmPassword: '' }
  setTimeout(() => { activeTab.value = 'login' }, 1500)
}

function changePassword() {
  const { oldPassword, newPassword, confirmNewPassword } = changePwdForm.value
  if (!oldPassword || !newPassword || !confirmNewPassword) {
    changePwdMessage.value = '请填写所有字段'
    changePwdSuccess.value = false
    return
  }
  if (newPassword !== confirmNewPassword) {
    changePwdMessage.value = '新密码两次输入不一致'
    changePwdSuccess.value = false
    return
  }
  const users = getUsers()
  const user = users.find(u => u.username === currentUser.value)
  if (!user) {
    changePwdMessage.value = '用户不存在，请重新登录'
    changePwdSuccess.value = false
    return
  }
  if (user.password !== oldPassword) {
    changePwdMessage.value = '旧密码错误'
    changePwdSuccess.value = false
    return
  }
  user.password = newPassword
  saveUsers(users)
  changePwdMessage.value = '密码修改成功'
  changePwdSuccess.value = true
  changePwdForm.value = { oldPassword: '', newPassword: '', confirmNewPassword: '' }
  ElMessage.success('密码修改成功')
}

function logout() {
  currentUser.value = ''
  activeTab.value = 'login'
}
</script>

<style scoped>
.p5-view {
  max-width: 500px;
  margin: 0 auto;
  padding: 20px;
  border: 1px solid #dcdfe6;
  border-radius: 8px;
}
.success {
  color: #67c23a;
}
.error {
  color: #f56c6c;
}
.status {
  margin-top: 20px;
  padding: 10px;
  background: #f0f9eb;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
</style>