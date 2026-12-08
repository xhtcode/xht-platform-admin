/**
 * 验证码返回类型
 */
export interface CaptchaResponse {
  key: string
  code: string
}

/**
 * 账号密码登录参数类型
 */
export interface LoginRequest {
  username: string
  password: string
  captcha_code: string
  captcha_key: string
}

/**
 * 手机号验证码登录参数类型
 */
export interface PhoneLoginForm {
  /**
   * 手机号
   */
  phone: string
  /**
   * 手机号验证码
   */
  phoneCode: string
}

/**
 * 授权服务器令牌端点响应类型
 *
 * 由 TokenEndpointSuccessHandler 直接序列化 Oauth2TokenResponse 返回，
 * 字段为下划线命名；scopes 为空格分隔字符串，需前端拆分。
 */
export interface OAuth2TokenEndpointResponse {
  access_token?: string
  refresh_token?: string
  token_type?: string
  /** 空格分隔的权限范围 */
  scopes?: string
  expires_in?: number
  grant_type?: string
}
