<template>
  <div class="login-container">
    <div class="login-background">
      <div class="background-overlay"></div>
      <div class="login-content">
        <div class="login-box">
          <div class="login-header">
            <div class="logo-section">
              <div class="logo-icon">
                <el-icon :size="48"><Trophy /></el-icon>
              </div>
              <h1 class="main-title">数字化体育赋能平台</h1>
            </div>
          </div>
          <el-form
            ref="loginFormRef"
            :model="loginForm"
            :rules="loginRules"
            class="login-form"
            @keyup.enter="handleLogin"
          >
            <div class="input-column">
              <el-form-item prop="username" class="input-item">
                <el-input
                  v-model="loginForm.username"
                  placeholder="请输入用户名（至少6位）"
                  size="large"
                  prefix-icon="User"
                />
              </el-form-item>
              <el-form-item prop="password" class="input-item">
                <el-input
                  v-model="loginForm.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="请输入密码（数字+字母+特殊字符）"
                  size="large"
                  prefix-icon="Lock"
                >
                  <template #suffix>
                    <el-icon
                      class="password-toggle"
                      @click="showPassword = !showPassword"
                      :title="showPassword ? '隐藏密码' : '显示密码'"
                    >
                      <el-icon v-if="showPassword"><View /></el-icon>
                      <el-icon v-else><Hide /></el-icon>
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
            </div>
            <el-form-item class="login-button-item">
              <el-button
                type="danger"
                size="large"
                :loading="loading"
                class="login-button"
                @click="handleLogin"
              >
                登 录
              </el-button>
            </el-form-item>
          </el-form>
          <div class="login-footer">
            <p>© 2026 数字化体育赋能平台 版权所有</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/user'
import { User, Lock, Trophy, View, Hide } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref(null)
const loading = ref(false)
const showPassword = ref(false)

const loginForm = reactive({
  username: '',
  password: ''
})

const validateUsername = (rule, value, callback) => {
  if (!value) {
    return callback(new Error('请输入用户名'))
  }
  if (value.length < 6) {
    return callback(new Error('用户名至少6位'))
  }
  callback()
}

const validatePassword = (rule, value, callback) => {
  if (!value) {
    return callback(new Error('请输入密码'))
  }
  
  const hasNumber = /\d/.test(value)
  const hasLetter = /[a-zA-Z]/.test(value)
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(value)
  
  if (!hasNumber) {
    return callback(new Error('密码必须包含数字'))
  }
  if (!hasLetter) {
    return callback(new Error('密码必须包含字母'))
  }
  if (!hasSpecial) {
    return callback(new Error('密码必须包含特殊字符'))
  }
  callback()
}

const loginRules = {
  username: [
    { required: true, validator: validateUsername, trigger: 'blur' }
  ],
  password: [
    { required: true, validator: validatePassword, trigger: 'blur' }
  ]
}

const handleLogin = async () => {
  const valid = await loginFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  loading.value = true
  try {
    const success = await userStore.loginAction(loginForm)
    if (success) {
      ElMessage.success('登录成功')
      router.push('/')
    } else {
      ElMessage.error('登录失败，请检查用户名和密码')
    }
  } catch (error) {
    ElMessage.error('登录失败，请稍后重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  width: 100%;
  height: 100%;
  position: relative;
}

.login-background {
  width: 100%;
  height: 100%;
  position: relative;
  overflow: hidden;
  background-image: url('https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=football%20stadium%20background%20with%20green%20grass%20pitch%20and%20white%20lines%20professional%20soccer%20field%20wide%20angle%20view%20sports%20arena&image_size=landscape_16_9');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(135deg, rgba(0, 0, 0, 0.5) 0%, rgba(0, 50, 0, 0.4) 100%);
  z-index: 0;
}

.login-content {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
}

.login-box {
  width: 60%;
  max-width: 500px;
  min-width: 400px;
  padding: 50px 60px;
  background: rgba(255, 255, 255, 0.95);
  border-radius: 12px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.5);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 2px solid #e5e7eb;
}

.logo-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 16px;
}

.logo-icon {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
}

.main-title {
  font-size: 28px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
  letter-spacing: 2px;
}

.login-form {
  width: 100%;
}

.input-column {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin-bottom: 30px;
  align-items: center;
}

.input-item {
  width: 100%;
  margin-bottom: 0 !important;
}

:deep(.el-input__wrapper) {
  padding: 0 15px;
  box-shadow: 0 0 0 1px #d1d5db;
  border-radius: 8px;
  background-color: #f9fafb;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px rgba(34, 197, 94, 0.3);
  border-color: #22c55e;
  background-color: #ffffff;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #22c55e;
}

.password-toggle {
  cursor: pointer;
  color: #9ca3af;
  transition: color 0.3s ease;
  font-size: 18px;
}

.password-toggle:hover {
  color: #22c55e;
}

.login-button-item {
  margin-bottom: 0 !important;
}

.login-button {
  width: 100%;
  height: 52px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 8px;
  background: linear-gradient(135deg, #22c55e 0%, #16a34a 100%);
  border: none;
  letter-spacing: 4px;
  box-shadow: 0 4px 14px rgba(34, 197, 94, 0.4);
  transition: all 0.3s ease;
}

.login-button:hover {
  background: linear-gradient(135deg, #4ade80 0%, #22c55e 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(34, 197, 94, 0.5);
}

.login-button:active {
  transform: translateY(0);
}

.login-footer {
  text-align: center;
  margin-top: 40px;
  padding-top: 20px;
  border-top: 1px solid #e5e7eb;
}

.login-footer p {
  font-size: 13px;
  color: #9ca3af;
  margin: 0;
}
</style>
