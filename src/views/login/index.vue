<template>
  <div class="login-container">
    <div class="login-background">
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
            <div class="input-row">
              <el-form-item prop="username" class="input-item">
                <el-input
                  v-model="loginForm.username"
                  placeholder="请输入账号"
                  size="large"
                  prefix-icon="User"
                />
              </el-form-item>
              <el-form-item prop="password" class="input-item">
                <el-input
                  v-model="loginForm.password"
                  :type="showPassword ? 'text' : 'password'"
                  placeholder="请输入密码"
                  size="large"
                  prefix-icon="Lock"
                >
                  <template #suffix>
                    <el-icon
                      class="password-toggle"
                      @click="showPassword = !showPassword"
                    >
                      <component :is="showPassword ? 'View' : 'Hide'" />
                    </el-icon>
                  </template>
                </el-input>
              </el-form-item>
              <el-form-item prop="captcha" class="input-item captcha-item">
                <div class="captcha-container">
                  <el-input
                    v-model="loginForm.captcha"
                    placeholder="请输入验证码"
                    size="large"
                    prefix-icon="CircleCheck"
                  />
                  <div class="captcha-image" @click="refreshCaptcha">
                    <canvas ref="captchaCanvas" :width="100" :height="40"></canvas>
                  </div>
                </div>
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
import { ref, reactive, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { useUserStore } from '@/store/user'
import { User, Lock, Trophy, CircleCheck, View, Hide } from '@element-plus/icons-vue'

const router = useRouter()
const userStore = useUserStore()

const loginFormRef = ref(null)
const captchaCanvas = ref(null)
const loading = ref(false)
const showPassword = ref(false)
const currentCaptcha = ref('')

const loginForm = reactive({
  username: '',
  password: '',
  captcha: ''
})

const loginRules = {
  username: [
    { required: true, message: '请输入账号', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ],
  captcha: [
    { required: true, message: '请输入验证码', trigger: 'blur' }
  ]
}

const generateCaptcha = () => {
  const canvas = captchaCanvas.value
  if (!canvas) return
  
  const ctx = canvas.getContext('2d')
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let captcha = ''
  
  ctx.fillStyle = '#f5f5f5'
  ctx.fillRect(0, 0, 100, 40)
  
  for (let i = 0; i < 4; i++) {
    const char = chars[Math.floor(Math.random() * chars.length)]
    captcha += char
    
    ctx.font = 'bold 24px Arial'
    ctx.fillStyle = `hsl(${Math.random() * 360}, 70%, 40%)`
    ctx.save()
    ctx.translate(20 + i * 20, 28)
    ctx.rotate((Math.random() - 0.5) * 0.4)
    ctx.fillText(char, 0, 0)
    ctx.restore()
  }
  
  for (let i = 0; i < 5; i++) {
    ctx.strokeStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`
    ctx.beginPath()
    ctx.moveTo(Math.random() * 100, Math.random() * 40)
    ctx.lineTo(Math.random() * 100, Math.random() * 40)
    ctx.stroke()
  }
  
  for (let i = 0; i < 30; i++) {
    ctx.fillStyle = `rgba(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255}, 0.5)`
    ctx.beginPath()
    ctx.arc(Math.random() * 100, Math.random() * 40, 1, 0, 2 * Math.PI)
    ctx.fill()
  }
  
  currentCaptcha.value = captcha
}

const refreshCaptcha = () => {
  generateCaptcha()
  loginForm.captcha = ''
}

const handleLogin = async () => {
  const valid = await loginFormRef.value.validate().catch(() => false)
  if (!valid) return
  
  if (loginForm.captcha.toUpperCase() !== currentCaptcha.value) {
    ElMessage.error('验证码错误，请重新输入')
    refreshCaptcha()
    return
  }
  
  loading.value = true
  try {
    const success = await userStore.loginAction(loginForm)
    if (success) {
      ElMessage.success('登录成功')
      router.push('/')
    } else {
      ElMessage.error('登录失败，请检查账号和密码')
      refreshCaptcha()
    }
  } catch (error) {
    ElMessage.error('登录失败，请稍后重试')
    refreshCaptcha()
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  generateCaptcha()
})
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
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
  overflow: hidden;
}

.login-background::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: 
    radial-gradient(circle at 20% 80%, rgba(255, 215, 0, 0.05) 0%, transparent 50%),
    radial-gradient(circle at 80% 20%, rgba(220, 20, 60, 0.05) 0%, transparent 50%);
  pointer-events: none;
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
  max-width: 900px;
  min-width: 600px;
  padding: 50px 60px;
  background: #ffffff;
  border-radius: 8px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  border: 1px solid #e5e7eb;
}

.login-header {
  text-align: center;
  margin-bottom: 40px;
  padding-bottom: 30px;
  border-bottom: 2px solid #f3f4f6;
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
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.4);
}

.main-title {
  font-size: 32px;
  font-weight: 700;
  color: #1f2937;
  margin: 0;
  letter-spacing: 2px;
}

.login-form {
  width: 100%;
}

.input-row {
  display: flex;
  gap: 20px;
  margin-bottom: 30px;
}

.input-item {
  flex: 1;
  margin-bottom: 0 !important;
}

.captcha-item {
  flex: 1.2;
}

.captcha-container {
  display: flex;
  gap: 10px;
  align-items: center;
}

.captcha-container :deep(.el-input) {
  flex: 1;
}

.captcha-image {
  width: 100px;
  height: 40px;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  border: 1px solid #dcdfe6;
  transition: all 0.3s ease;
}

.captcha-image:hover {
  border-color: #dc2626;
}

.captcha-image canvas {
  display: block;
}

:deep(.el-input__wrapper) {
  padding: 0 15px;
  box-shadow: 0 0 0 1px #d1d5db;
  border-radius: 6px;
  background-color: #f9fafb;
  transition: all 0.3s ease;
}

:deep(.el-input__wrapper.is-focus) {
  box-shadow: 0 0 0 2px rgba(220, 38, 38, 0.2);
  border-color: #dc2626;
  background-color: #ffffff;
}

:deep(.el-input__wrapper:hover) {
  box-shadow: 0 0 0 1px #dc2626;
}

.password-toggle {
  cursor: pointer;
  color: #9ca3af;
  transition: color 0.3s ease;
}

.password-toggle:hover {
  color: #dc2626;
}

.login-button-item {
  margin-bottom: 0 !important;
}

.login-button {
  width: 100%;
  height: 52px;
  font-size: 18px;
  font-weight: 600;
  border-radius: 6px;
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 100%);
  border: none;
  letter-spacing: 4px;
  box-shadow: 0 4px 14px rgba(220, 38, 38, 0.4);
  transition: all 0.3s ease;
}

.login-button:hover {
  background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(220, 38, 38, 0.5);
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
