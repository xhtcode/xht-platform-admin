import request, { requestRaw } from '@/utils/request'
import type {
  CaptchaResponse,
  IdpLoginLogQueryRequest,
  IdpLoginLogResponse,
  LoginRequest,
  OAuth2TokenEndpointResponse,
  PhoneLoginForm,
} from '@/service/model/login/login.model'
import type { ApiResponse } from 'axios'
import qs from 'qs'

const baseAdminURL = import.meta.env.VITE_ADMIN_API_PREFIX
const baseAuthURL = import.meta.env.VITE_AUTH_API_PREFIX

/**
 * 获取验证码信息
 */
export const generateCaptcha = (captchaKey: string): Promise<ApiResponse<CaptchaResponse>> => {
  return request<CaptchaResponse>({
    url: '/oauth2/login/captcha',
    baseURL: baseAuthURL,
    method: 'post',
    // 公开接口：不携带访问令牌，也不参与 401 的会话失效流程
    skipToken: true,
    params: {
      captcha_key: captchaKey,
    },
  })
}

/**
 * 登录
 */
export const loginInPassWord = (data: LoginRequest): Promise<ApiResponse<TokenInfo>> => {
  return request<TokenInfo>({
    url: '/login/form',
    baseURL: baseAdminURL,
    method: 'post',
    // 公开接口：不携带访问令牌
    skipToken: true,
    data: {
      ...data,
    },
  })
}

/**
 * 生成手机号验证码
 *
 * 由鉴权服务下发短信验证码，手机号通过 query 传递。
 *
 * @param phone 手机号
 */
export const generatePhoneSmsCode = (phone: string): Promise<ApiResponse<void>> => {
  return request<void>({
    url: '/oauth2/login/smsCode',
    baseURL: baseAuthURL,
    method: 'post',
    // 公开接口：不携带访问令牌
    skipToken: true,
    params: {
      phone,
    },
  })
}

/**
 * 手机号验证码登录
 *
 * @param data 手机号与验证码
 * @returns 访问令牌、刷新令牌与有效期
 */
export const loginInPhone = (data: PhoneLoginForm): Promise<ApiResponse<TokenInfo>> => {
  return request<TokenInfo>({
    url: '/login/phone',
    baseURL: baseAdminURL,
    method: 'post',
    // 公开接口：不携带访问令牌
    skipToken: true,
    data: {
      ...data,
    },
  })
}

/**
 * 授权码兑换令牌（PKCE）
 *
 * 令牌端点返回扁平结构（非统一信封），故用 requestRaw；
 * scopes 为空格分隔字符串，需拆分为数组后写入令牌。
 *
 * @param code 授权码
 * @param codeVerifier 授权阶段本地生成的校验值
 * @returns 令牌信息
 */
export const exchangeCodeForToken = (code: string, codeVerifier: string): Promise<TokenInfo> => {
  const clientId = import.meta.env.VITE_OAUTH2_CLIENT_ID
  const redirectUri = import.meta.env.VITE_OAUTH2_REDIRECT_URI
  return requestRaw<OAuth2TokenEndpointResponse>({
    url: '/oauth2/token',
    baseURL: baseAuthURL,
    method: 'post',
    // 公开客户端无令牌，且切换为表单编码
    skipToken: true,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    data: qs.stringify({
      grant_type: 'authorization_code',
      code,
      redirect_uri: redirectUri,
      client_id: clientId,
      code_verifier: codeVerifier,
    }),
  }).then((res) => ({
    access_token: res.access_token,
    refresh_token: res.refresh_token,
    token_type: res.token_type,
    expires_in: res.expires_in,
    scope: res.scopes ? res.scopes.split(' ') : [],
    additional_parameters: {},
  }))
}

/**
 * 注销并删除令牌
 *
 * 服务端会依据请求头中的访问令牌删除对应的令牌记录，
 * 因此调用时机必须在清理本地令牌之前。
 */
export const logoutToken = (): Promise<ApiResponse<void>> => {
  return request<void>({
    url: '/token/logout',
    baseURL: baseAuthURL,
    method: 'post',
  })
}

/**
 * 获取当前登录用户登录日志（走 xht-auth）
 *
 * @param query 分页查询参数
 */
export const getCurrentUserLoginLogs = (query: IdpLoginLogQueryRequest = {}): Promise<ApiResponse<PageResponse<IdpLoginLogResponse>>> => {
  return request<PageResponse<IdpLoginLogResponse>>({
    url: '/idp/user/login_log',
    baseURL: baseAuthURL,
    method: 'post',
    data: query,
  })
}
