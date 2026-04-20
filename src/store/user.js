import { defineStore } from 'pinia'
import { ref } from 'vue'
import { login, getUserInfo } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref({})

  const setToken = (newToken) => {
    token.value = newToken
    localStorage.setItem('token', newToken)
  }

  const setUserInfo = (info) => {
    userInfo.value = info
  }

  const loginAction = async (loginForm) => {
    const res = await login(loginForm)
    if (res.code === 200) {
      setToken(res.data.token)
      return true
    }
    return false
  }

  const getUserInfoAction = async () => {
    const res = await getUserInfo()
    if (res.code === 200) {
      setUserInfo(res.data)
      return true
    }
    return false
  }

  const logout = () => {
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
  }

  return {
    token,
    userInfo,
    setToken,
    setUserInfo,
    loginAction,
    getUserInfoAction,
    logout
  }
})
