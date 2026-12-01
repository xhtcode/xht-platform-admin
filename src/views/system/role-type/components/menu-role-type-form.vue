<script lang="ts" setup>
import type { CheckboxValueType } from 'element-plus'
import type { SysMenuTreeResponse } from '@/service/model/system/menu.model'
import type { SysRoleTypeMenuBindForm } from '@/service/model/system/role-type.model'
import { roleTypeMenuBind, selectMenuIdByRoleTypeId } from '@/service/api/system/role-type.api'
import { useMessage } from '@/hooks/use-message'
import { MenuTreeCheckData } from '@/components/system/menu-tree-check/types.ts'

defineOptions({ name: 'MenuRoleTypeForm' })

const menuTreeRef = useTemplateRef('menuTreeRef')

const state = reactive<AddUpdateOption<SysRoleTypeMenuBindForm>>({
  title: '绑定菜单',
  visibleStatus: false,
  operationStatus: 'create',
  loadingStatus: false,
  addUpdateForm: {
    roleTypeId: null,
    menuIds: [],
  },
  expandStatus: true,
  checkAllStatus: false,
  treeData: [],
  checkedKeys: [],
  menuTotal: 0,
})

const { expandStatus, checkAllStatus, treeData, checkedKeys, addUpdateForm, menuTotal } = toRefs(state)
const indeterminateStatus = ref<boolean>(false)

/**
 * 同步全选/半选状态
 */
const syncCheckStatus = ({ halfCheckedKeys, allCheckedKeys }: MenuTreeCheckData) => {
  indeterminateStatus.value = halfCheckedKeys.length > 0
  checkedKeys.value = allCheckedKeys
  checkAllStatus.value = menuTotal.value > 0 && checkedKeys.value.length === menuTotal.value
}

/**
 * 显示角色分类菜单绑定弹窗
 * @param roleTypeId - 角色分类ID，用于获取已绑定菜单并加载全量菜单树
 * @param typeName - 角色分类名称，用于弹窗标题
 */
const show = (roleTypeId: ModeIdType, typeName?: string) => {
  state.visibleStatus = true
  state.title = typeName ? `绑定菜单：${typeName}` : '绑定菜单'
  addUpdateForm.value = {
    roleTypeId,
    menuIds: [],
  }
  state.loadingStatus = true
  selectMenuIdByRoleTypeId(roleTypeId)
    .then(({ data }) => {
      treeData.value = data.menuList
      menuTotal.value = data.menuTotal
      checkedKeys.value = data.checkedMenuIds
      checkAllStatus.value = data.checkedMenuIds.length === data.menuTotal
      // 等树渲染完成再回显，避免 setCheckedKeys 作用在旧数据上
      nextTick(() => {
        console.log(data.checkedMenuIds)
        menuTreeRef.value?.setCheckedKeys(data.checkedMenuIds)
      })
    })
    .catch((error) => {
      console.error('查询角色分类菜单失败:', error)
    })
    .finally(() => {
      state.loadingStatus = false
    })
}

/**
 * 处理展开/收起所有节点
 * @param check - 布尔值，true表示展开所有节点，false表示收起所有节点
 */
const handleExpand = (check: CheckboxValueType) => {
  expandStatus.value = check as boolean
  menuTreeRef.value?.handleExpand(check)
}

/**
 * 处理全选/取消全选操作
 * @param check - 布尔值，true表示选中所有节点，false表示取消选中所有节点
 */
const handleSelectAll = (check: CheckboxValueType) => {
  if (check) {
    menuTreeRef.value?.setCheckedKeys(treeData.value.map((item: SysMenuTreeResponse) => item.id))
  } else {
    menuTreeRef.value?.setCheckedKeys([])
  }
}

/**
 * 提交角色分类菜单绑定
 */
const submitForm = () => {
  state.loadingStatus = true
  addUpdateForm.value.menuIds = checkedKeys.value
  roleTypeMenuBind(addUpdateForm.value)
    .then(() => {
      useMessage().success('角色分类绑定菜单成功')
      close()
    })
    .catch((error) => {
      console.error('角色分类绑定菜单失败:', error)
    })
    .finally(() => {
      state.loadingStatus = false
    })
}

/**
 * 关闭弹窗
 */
const close = () => {
  addUpdateForm.value = {
    roleTypeId: null,
    menuIds: [],
  }
  state.visibleStatus = false
  state.operationStatus = 'create'
  checkAllStatus.value = false
  indeterminateStatus.value = false
  checkedKeys.value = []
  treeData.value = []
  menuTotal.value = 0
}

defineExpose({
  show,
})
</script>

<template>
  <el-dialog
    v-model="state.visibleStatus"
    :title="state.title"
    width="45%"
    append-to-body
    :close-on-click-modal="false"
    :show-close="!state.loadingStatus"
    :before-close="close"
    class="xht-dialog"
  >
    <template #header>
      <div class="menu-role-dialog-title">
        <div>{{ state.title }}</div>
        <div class="mr-16 flex">
          <el-checkbox v-model="expandStatus" :label="expandStatus ? '收起所有节点' : '展开所有节点'" @change="handleExpand" />
          <el-checkbox v-model="checkAllStatus" label="全选" :indeterminate="indeterminateStatus" @change="handleSelectAll" />
        </div>
      </div>
    </template>
    <el-scrollbar class="menu-role-dialog-body">
      <menu-tree-check ref="menuTreeRef" :menu-list="treeData" v-loading="state.loadingStatus" @check="syncCheckStatus" />
    </el-scrollbar>
    <template #footer>
      <el-button :disabled="state.loadingStatus" @click="close">取 消</el-button>
      <el-button :disabled="state.loadingStatus" type="primary" @click="submitForm">提交</el-button>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.menu-role-dialog-title {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.menu-role-dialog-body {
  height: 55vh;
}
</style>
