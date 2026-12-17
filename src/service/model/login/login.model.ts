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

/**
 * 登录日志分页查询参数类型
 */
export interface IdpLoginLogQueryRequest extends PageQueryRequest {}

/**
 * 登录日志响应类型
 */
export interface IdpLoginLogResponse extends MetaResponse {
  /**
   * 主键ID
   */
  id?: ModeIdType
  /**
   * 链路追踪ID
   */
  traceId?: string
  /**
   * 应用名称（中文名称）
   */
  appName?: string
  /**
   * 登录状态：0-失败 1-成功 2-登出
   */
  loginStatus?: 0 | 1 | 2
  /**
   * 登录账号
   */
  userName?: string
  /**
   * 登录类型：password-密码登录 phone-手机号登录
   */
  loginType?: string
  /**
   * 客户端IP
   */
  clientIp?: string
  /**
   * 登录IP地址
   */
  loginIp?: string
  /**
   * 登录IP归属地（城市/运营商）
   */
  loginIpRegion?: string
  /**
   * 浏览器/客户端标识
   */
  userAgent?: string
  /**
   * 操作系统
   */
  os?: string
  /**
   * 浏览器
   */
  browser?: string
  /**
   * 登录令牌Token
   */
  tokenValue?: string
  /**
   * 登录时间
   */
  loginTime?: string
  /**
   * 登录结果信息（失败原因）
   */
  resultMsg?: string
}
