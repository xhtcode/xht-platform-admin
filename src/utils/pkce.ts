/**
 * PKCE（Proof Key for Code Exchange）工具
 *
 * 授权码模式面向无法安全保管 client_secret 的公开客户端（SPA），
 * 通过 code_verifier / code_challenge 证明授权码的兑换方就是发起授权的一方。
 */

/**
 * sessionStorage 中保存的 state 键，用于回调一致性校验
 */
export const PKCE_STATE_KEY = 'xht_pkce_state'

/**
 * sessionStorage 中保存的 code_verifier 键，用于回调兑换令牌
 */
export const PKCE_VERIFIER_KEY = 'xht_pkce_verifier'

/**
 * sessionStorage 中保存的登录后跳转地址键
 */
export const PKCE_REDIRECT_KEY = 'xht_pkce_redirect'

/**
 * 生成 PKCE code_verifier
 *
 * 规范要求 43~128 个 unreserved 字符（A-Z a-z 0-9 - . _ ~）。
 * 这里用 32 字节随机数做 Base64URL 编码，得到 43 位字符串，且熵足够。
 *
 * @returns code_verifier 字符串
 */
export const generateCodeVerifier = (): string => {
  const array = new Uint8Array(32)
  window.crypto.getRandomValues(array)
  return base64UrlEncode(array)
}

/**
 * 由 code_verifier 生成 S256 code_challenge
 *
 * code_challenge = BASE64URL(SHA256(ASCII(code_verifier)))，与后端 SAS 的 S256 校验一致。
 *
 * @param codeVerifier code_verifier 字符串
 * @returns code_challenge 字符串
 */
export const generateCodeChallenge = async (codeVerifier: string): Promise<string> => {
  const digest = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(codeVerifier))
  return base64UrlEncode(new Uint8Array(digest))
}

/**
 * 生成 state 随机数，用于授权请求与回调的一致性校验，防御 CSRF
 *
 * @returns state 字符串
 */
export const generateState = (): string => {
  const array = new Uint8Array(16)
  window.crypto.getRandomValues(array)
  return base64UrlEncode(array)
}

/**
 * Base64URL 编码：Base64 后替换 URL 不安全字符并去掉末尾等号
 *
 * @param bytes 待编码的字节数组
 * @returns Base64URL 字符串
 */
const base64UrlEncode = (bytes: Uint8Array): string => {
  let binary = ''
  bytes.forEach((byte) => {
    binary += String.fromCharCode(byte)
  })
  return window.btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}
