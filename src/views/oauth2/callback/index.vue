<script setup lang="ts">
import { useRoute, useRouter } from 'vue-router'
import type { LocationQueryValue } from 'vue-router'
import { exchangeCodeForToken } from '@/service/api/login/login.api'
import { useUserInfoStore } from '@/store/modules/user.store'
import { useMessage } from '@/hooks/use-message'
import { Loading } from '@element-plus/icons-vue'
import { HOME_PAGE_PATH, PAGE_PATH_LOGIN } from '@/service/constant'
import { PKCE_REDIRECT_KEY, PKCE_STATE_KEY, PKCE_VERIFIER_KEY } from '@/utils/pkce'

defineOptions({
  name: 'Oauth2Callback',
})

const route = useRoute()
const router = useRouter()
const userInfoStore = useUserInfoStore()

/**
 * 从路由查询参数中读取字符串值
 *
 * @param value 查询参数原始值
 * @returns 字符串值，数组或缺失时返回 undefined
 */
const queryString = (value: LocationQueryValue | LocationQueryValue[] | undefined): string | undefined =>
  typeof value === 'string' ? value : undefined

/**
 * 清理 PKCE 临时数据，避免重复使用
 */
const clearPkceStorage = () => {
  sessionStorage.removeItem(PKCE_STATE_KEY)
  sessionStorage.removeItem(PKCE_VERIFIER_KEY)
  sessionStorage.removeItem(PKCE_REDIRECT_KEY)
}

/**
 * 处理授权服务器回调
 *
 * 校验 state 防 CSRF，取回本地 code_verifier 兑换令牌，
 * 写入用户 store 后跳转；后续用户信息与动态路由由全局守卫接管。
 */
const handleCallback = () => {
  const code = queryString(route.query.code)
  const state = queryString(route.query.state)
  const savedState = sessionStorage.getItem(PKCE_STATE_KEY)
  const codeVerifier = sessionStorage.getItem(PKCE_VERIFIER_KEY)
  const redirect = sessionStorage.getItem(PKCE_REDIRECT_KEY) || HOME_PAGE_PATH
  clearPkceStorage()

  if (!code || !state || !codeVerifier || state !== savedState) {
    useMessage().error('授权校验失败，请重新登录')
    router.replace({ path: PAGE_PATH_LOGIN })
    return
  }

  exchangeCodeForToken(code, codeVerifier)
    .then((tokenInfo) => {
      userInfoStore.applyToken(tokenInfo)
      useMessage().success('登录成功，正在加载工作台…')
      router.replace({ path: redirect })
    })
    .catch(() => {
      // 兑换失败提示由请求拦截器统一给出，此处仅退回登录页
      router.replace({ path: PAGE_PATH_LOGIN })
    })
}

onMounted(() => {
  handleCallback()
})
</script>

<template>
  <div class="callback-container">
    <el-icon class="is-loading" :size="28"><Loading /></el-icon>
    <span>正在完成统一身份认证登录…</span>
  </div>
</template>

<style scoped lang="scss">
.callback-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  width: 100vw;
  height: 100vh;
  color: var(--el-text-color-regular);
  font-size: 14px;
}
</style>
