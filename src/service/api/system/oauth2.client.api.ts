import request from '@/utils/request'
import type { ApiResponse } from 'axios'
import type {
  SysOauth2ClientOperationRequest,
  SysOauth2ClientQueryRequest,
  SysOauth2ClientResponse,
} from '@/service/model/system/oauth2.client.model'

/**
 * 鉴权服务前缀
 */
const baseURL: string = import.meta.env.VITE_AUTH_API_PREFIX

/**
 * api定义
 */
enum Api {
  CREATE = '/idp/registered-client/create',
  UPDATE = '/idp/registered-client/update/',
  UPDATE_SECRET = '/idp/registered-client/secret',
  REMOVE_BATCH = '/idp/registered-client/remove',
  QUERY_BY_ID = '/idp/registered-client/get/',
  QUERY_PAGE = '/idp/registered-client/page',
}

/**
 * 创建客户端
 *
 * @param form 客户端表单请求参数
 */
export const saveSysOauth2Client = (form: SysOauth2ClientOperationRequest): Promise<ApiResponse<void>> => {
  return request<void>({
    url: Api.CREATE,
    baseURL,
    method: 'post',
    data: form,
  })
}

/**
 * 根据主键`id`更新客户端
 *
 * @param form 客户端表单请求参数
 */
export const updateSysOauth2Client = (form: SysOauth2ClientOperationRequest): Promise<ApiResponse<void>> => {
  return request<void>({
    url: Api.UPDATE + `${form.id}`,
    baseURL,
    method: 'post',
    data: form,
  })
}

/**
 * 根据主键`id`更新客户端
 *
 * @param id 客户端id
 * @param clientSecret 系统管理-客户端密钥
 */
export const updateSysOauth2ClientSecret = (id: ModeIdType, clientSecret: string): Promise<ApiResponse<void>> => {
  return request<void>({
    url: Api.UPDATE_SECRET,
    baseURL,
    method: 'post',
    data: {
      id: id,
      clientSecret: clientSecret,
    },
  })
}

/**
 * 根据主键`id`删除客户端
 *
 * @param ids 客户端主键
 */
export const removeSysOauth2ClientByIdBatch = (ids: string[]): Promise<ApiResponse<void>> => {
  return request<void>({
    url: Api.REMOVE_BATCH,
    baseURL,
    method: 'post',
    data: ids,
  })
}

/**
 * 根据主键`id`查询客户端
 *
 * @param id 客户端主键
 */
export const querySysOauth2ClientById = (id: ModeIdType): Promise<ApiResponse<SysOauth2ClientResponse>> => {
  return request<SysOauth2ClientResponse>({
    url: Api.QUERY_BY_ID + `${id}`,
    baseURL,
    method: 'get',
  })
}

/**
 * 分页查询客户端
 *
 * @param query 客户端查询请求参数
 */
export const querySysOauth2ClientPage = (query?: SysOauth2ClientQueryRequest): Promise<ApiResponse<PageResponse<SysOauth2ClientResponse>>> => {
  return request<PageResponse<SysOauth2ClientResponse>>({
    url: Api.QUERY_PAGE,
    baseURL,
    method: 'post',
    data: query,
  })
}
