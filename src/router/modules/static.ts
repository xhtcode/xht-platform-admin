import type { RouteRecordRaw } from 'vue-router'

/**
 * 静态路由
 */
const StaticRouter: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'LoginViewIndex',
    component: () => import('@/views/login/index.vue'),
    meta: { title: '登录', hiddenStatus: true, ignoreAuth: true },
  },
  {
    path: '/oauth2',
    name: 'Oauth2',
    component: () => import('@/views/oauth2/index.vue'),
    meta: {
      title: 'oauth2登录',
      breadCrumbStatus: true,
      hiddenStatus: true,
      ignoreAuth: true,
    },
  },
  {
    path: '/oauth2/callback',
    name: 'Oauth2Callback',
    component: () => import('@/views/oauth2/callback/index.vue'),
    meta: {
      title: '统一身份认证登录',
      hiddenStatus: true,
      ignoreAuth: true,
    },
  },
  {
    path: '/redirect/:path(.*)',
    name: 'RedirectViewIndex',
    component: () => import('@/views/other/redirect.vue'),
    meta: { title: '用于同路由刷新', breadCrumbStatus: true, hiddenStatus: true, ignoreAuth: true },
  },
  {
    path: '/:path(.*)*',
    name: '404ViewIndex',
    component: () => import('@/views/other/404.vue'),
    meta: {
      breadCrumbStatus: true,
      hiddenStatus: true,
    },
  },
]

export default StaticRouter
