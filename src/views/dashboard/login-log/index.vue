<script setup lang="ts">
import { useTableQueryPageHooks } from '@/hooks/use-crud-hooks'
import { getCurrentUserLoginLogs } from '@/service/api/login/login.api'
import type { IdpLoginLogQueryRequest, IdpLoginLogResponse } from '@/service/model/login/login.model'

defineOptions({
  name: 'LoginLog',
})

const state = reactive<TableQueryPageState<IdpLoginLogQueryRequest, IdpLoginLogResponse>>({
  queryParams: { current: 1, size: 10 }, // 查询参数
  total: 0, // 总条目数
  pages: 0, // 总页数
  tableList: [], // 表格数据列表
  selectedRows: [], // 选中行数据
  loadingStatus: false, // 加载状态
  singleStatus: true, // 单个操作禁用状态
  multipleStatus: true, // 多个操作禁用状态
})

const { queryParams } = toRefs(state)
const { handlePageQuery } = useTableQueryPageHooks<IdpLoginLogQueryRequest, IdpLoginLogResponse>(state, getCurrentUserLoginLogs)

/**
 * 格式化登录类型
 *
 * @param loginType 登录类型编码
 */
const formatLoginType = (loginType?: string): string => {
  const typeMap: Record<string, string> = {
    password: '密码登录',
    phone: '手机号登录',
  }
  return loginType ? typeMap[loginType] || loginType : '-'
}

/**
 * 获取登录状态对应的标签类型
 *
 * @param status 登录状态：0-其他 1-正常 2-错误
 */
const getLoginStatusTagType = (status?: number): 'success' | 'danger' | 'info' => {
  if (status === 1) {
    return 'success'
  }
  if (status === 0) {
    return 'danger'
  }
  return 'info'
}

/**
 * 获取登录状态文本
 *
 * @param status 登录状态：0-失败 1-成功 2-登出
 */
const getLoginStatusText = (status?: number): string => {
  if (status === 1) {
    return '成功'
  }
  if (status === 0) {
    return '失败'
  }
  if (status === 2) {
    return '登出'
  }
  return '其他'
}

onMounted(async () => {
  await handlePageQuery()
})
</script>

<template>
  <div class="xht-view-container">
    <el-table
      v-loading="state.loadingStatus"
      :data="state.tableList"
      row-key="id"
      border
      empty-text="暂无登录日志"
      class="flex-1"
    >
      <el-table-column type="index" label="#" width="60" align="center" />
      <el-table-column label="登录账号" prop="userName" align="center" min-width="120" />
      <el-table-column label="登录类型" prop="loginType" align="center" width="110">
        <template #default="{ row }">
          {{ formatLoginType(row.loginType) }}
        </template>
      </el-table-column>
      <el-table-column label="登录IP" prop="loginIp" align="center" min-width="160" />
      <el-table-column label="登录时间" prop="loginTime" align="center" width="180" />
      <el-table-column label="客户端标识" prop="userAgent" align="center" show-overflow-tooltip min-width="200" />
      <el-table-column label="登录状态" prop="loginStatus" align="center" width="100">
        <template #default="{ row }">
          <el-tooltip
            v-if="row.loginStatus === 0 && row.resultMsg"
            :content="row.resultMsg"
            placement="top"
          >
            <el-tag :type="getLoginStatusTagType(row.loginStatus)" effect="light">
              {{ getLoginStatusText(row.loginStatus) }}
            </el-tag>
          </el-tooltip>
          <el-tag v-else :type="getLoginStatusTagType(row.loginStatus)" effect="light">
            {{ getLoginStatusText(row.loginStatus) }}
          </el-tag>
        </template>
      </el-table-column>
    </el-table>
    <xht-pagination
      v-model:current-page="queryParams.current"
      v-model:page-size="queryParams.size"
      :page-count="state.pages"
      :total="state.total"
      @pagination="handlePageQuery"
    />
  </div>
</template>

<style scoped lang="scss"></style>
