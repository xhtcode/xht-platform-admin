import { AppLanguageEnum, ComponentSizeEnum } from '@/service/enums'
import type { UserStatus } from '@/service/model/system/user.model'
import type { LoginRequest, PhoneLoginForm } from '@/service/model/login/login.model'
import type { UnwrapRef } from 'vue'

/**
 * pinia自定义ts类型
 */
declare global {
  /**
   * Token信息类型
   * 用于定义用户认证token的相关信息
   */
  interface TokenInfo {
    /**
     * 访问令牌
     */
    access_token?: string
    /**
     * 刷新令牌
     */
    refresh_token?: string
    /**
     * 权限范围
     */
    scope: string[]
    /**
     * 令牌类型
     */
    token_type?: string
    /**
     * 过期时间
     */
    expires_in?: number
    /**
     * 附加参数
     */
    additional_parameters: Record<string, any>
  }

  /**
   * 主题pina
   * 存储应用的主题相关配置状态
   */
  interface ThemeStore {
    /**
     * 布局类型
     */
    layoutType: Ref<'default' | 'columns'>
    /**
     * 设备类型
     */
    device: Ref<DeviceEnum>
    /**
     * 侧边栏状态
     */
    sidebarStatus: Ref<boolean>
    /**
     * 暗黑模式
     */
    darkStatus: Ref<boolean>
    /**
     * 菜单状态
     */
    menuStatus: Ref<boolean>
    /**
     * 面包屑显示状态
     */
    breadcrumb: Ref<boolean>
    /**
     * tags图标显示状态
     */
    tagsViewStatus: Ref<boolean>
    /**
     * footer 显示
     */
    footerStatus: Ref<boolean>
    /**
     * 水印内容
     */
    watermarkContent: Ref<string>
    /**
     * 语言类型
     */
    languageType: Ref<AppLanguageEnum>
    /**
     * UI组件大小类型
     */
    sizeType: Ref<ComponentSizeEnum>
    /**
     * 默认主题颜色
     */
    colorType: Ref<string>
    /**
     * 悼念模式
     */
    mournModeStatus: Ref<boolean>
    /**
     * 色弱模式
     */
    colorWeaknessModeStatus: Ref<boolean>
    /**
     * 重置主题
     */
    resetTheme: () => void
  }

  /**
   * 主题默认配置类型
   * 由ThemeStore提取去除响应式包装的类型，用于定义主题默认设置
   */
  type ThemeDefaultSetting = {
    [K in Exclude<keyof ThemeStore, 'resetTheme'>]: UnwrapRef<ThemeStore[K]>
  }

  /**
   * 用户信息store
   * 存储当前登录用户的信息
   */
  interface UserStore {
    /**
     * 用户信息状态
     * 包含用户的基本信息、角色和权限
     */
    userInfo: Ref<UserInfo>
    /**
     * 认证令牌状态
     * 包含访问令牌、刷新令牌等认证信息
     */
    token: Ref<TokenInfo>
    /**
     * 是否为管理员的计算属性
     * 检查用户是否拥有admin角色
     */
    isAdmin: ComputedRef<boolean>
    /**
     * 是否存在访问令牌的计算属性
     * 检查当前是否已登录
     */
    hasToken: ComputedRef<boolean>
    /**
     * 是否存在角色的计算属性
     * 检查用户是否有分配的角色
     */
    hasRoles: ComputedRef<boolean>
    /**
     * 获取访问令牌的计算属性
     * 返回当前的访问令牌
     */
    getAccessToken: ComputedRef<string>
    /**
     * 获取用户信息页面的计算属性
     */
    getUserInfoPage: ComputedRef<string>
    /**
     * 获取用户头像的计算属性
     */
    getUserAvatar: ComputedRef<string>
    /**
     * 用户登录方法
     * 通过用户名密码进行登录，获取认证令牌
     */
    login: (data: LoginRequest) => Promise<void>
    /**
     * 手机号验证码登录方法
     * 通过手机号与短信验证码登录，获取认证令牌
     */
    loginByPhone: (data: PhoneLoginForm) => Promise<void>
    /**
     * 用户登出方法
     * 注销服务端令牌并清除用户认证信息、重置路由
     */
    logout: () => Promise<void>
    /**
     * 仅清理本地会话方法
     * 不请求服务端，用于令牌已失效（401）场景：
     * 移除动态路由、清空页签、复位全部 store 并清理持久化缓存
     */
    clearSession: () => void
    /**
     * 获取用户信息方法
     * 从服务端获取当前登录用户的信息
     */
    getUserInfos: () => Promise<void>
    /**
     * 合并写入认证令牌方法
     * 用于登录与令牌刷新场景，未提供的字段沿用原值
     */
    applyToken: (data: Partial<TokenInfo>) => void
    /**
     * 设置访问令牌方法
     * 设置当前访问令牌
     */
    setAccessToken: (access_token: string) => void
  }

  interface UserInfo {
    /**
     * 用户ID
     */
    userId?: number
    /**
     * 用户类型
     */
    userType?: any
    /**
     * 用户名
     */
    userName?: string
    /**
     * 用户昵称
     */
    nickName?: string
    /**
     * 账号状态(0-正常,1-未激活,2-禁用,3-锁定,4-过期)
     */
    userStatus?: UserStatus
    /**
     * 手机号
     */
    userPhone?: string
    /**
     * 头像
     */
    userAvatar?: string
    /**
     * 部门id
     */
    deptId?: number
    /**
     * 部门名称
     */
    deptName?: string
    /**
     * 注册日期
     */
    registerDate?: string
    /**
     * 角色列表
     */
    roleCodes: string[]
    /**
     * 权限列表
     */
    menuButtonCodes: string[]
    /**
     * 数据范围(1-全部数据权限,2-自定数据权限,3-本部门数据权限,4-本部门及以下数据权限,5-仅本人数据权限)
     */
    dataScope?: number
  }

  /**
   * 标签页store类型
   * 管理浏览器标签页的状态
   */
  interface TagsStore {
    /**
     * 当前激活的标签页
     */
    activeName: any
    /**
     * 访问过的路由
     */
    visitedViews: Ref<TagsView[]>
    /**
     * 缓存的路由
     */
    cachedViews: string[] | any
    /**
     * 添加访问过的路由
     */
    addVisitedViews: (view: TagsView) => void
    /**
     * 删除访问过路由
     */
    removeVisitedView: (view: TagsView) => void
    /**
     * 删除所有访问过路由
     */
    removeAllVisitedViews: () => void
    /**
     * 删除左侧访问过路由
     */
    removeLeftVisitedViews: (view: TagsView) => void
    /**
     * 删除右侧访问过路由
     */
    removeRightVisitedViews: (view: TagsView) => void
    /**
     * 删除其他访问过路由
     */
    removeOtherVisitedViews: (view: TagsView) => void
    /**
     * 重置标签页状态
     */
    resetTagsView: () => void
  }

  /**
   * 标签页视图类型
   * 定义标签页中每个路由视图的属性
   */
  interface TagsView {
    /**
     * 路由路径
     */
    path: string
    /**
     * 页面标题
     */
    title: string
    /**
     * 路由名称
     */
    name: string | symbol | undefined
    /**
     * 图标
     */
    icon: string
    /**
     * 是否固定标签
     */
    affixStatus: boolean
    /**
     * 是否缓存
     *
     */
    cacheStatus?: boolean
    /**
     * 查询参数
     */
    query?: any
  }
}

export {}
