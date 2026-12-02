<script lang="ts" setup>
import type { MenuTreeCheckData, MenuTreeCheckEmits, MenuTreeCheckProps } from '@/components/system/menu-tree-check/types'
import type { CheckboxValueType } from 'element-plus'
import type { SysMenuResponse, SysMenuTreeResponse } from '@/service/model/system/menu.model.ts'

defineOptions({ name: 'MenuTreeCheck' })

const props = withDefaults(defineProps<MenuTreeCheckProps>(), {
  menuList: () => [],
})
const emits = defineEmits<MenuTreeCheckEmits>()
const menuTreeRef = useTemplateRef('menuTreeRef')

/**
 * 设置选中的菜单ID
 * @description 设置选中的菜单ID，会覆盖默认的选中状态
 * @param { ModeIdArray } menuIds - 菜单ID数组
 */
const setCheckedKeys = (menuIds: ModeIdArray) => {
  menuTreeRef.value?.setCheckedKeys([])
  menuIds?.forEach((menuId) => {
    menuTreeRef.value?.setChecked(menuId, true, false)
  })
}

/**
 * 切换所有菜单的选中状态
 * @param checked - 布尔值，true 表示选中所有菜单，false 表示取消选中所有菜单
 */
const toggleAllChecked = (checked: boolean) => {
  if (checked) {
    menuTreeRef.value?.setCheckedKeys(props.menuList.map((item: SysMenuTreeResponse) => item.id))
  } else {
    menuTreeRef.value?.setCheckedKeys([])
  }
}

/**
 * 获取所有选中的菜单ID
 * @description 获取所有选中的菜单ID，包括半选中的
 * @returns MenuTreeCheckData
 */
const getAllCheckedKeys = (): MenuTreeCheckData => {
  const halfCheckedKeys = menuTreeRef.value?.getHalfCheckedKeys() || []
  const checkedKeys = menuTreeRef.value?.getCheckedKeys() || []
  return {
    halfCheckedKeys,
    checkedKeys,
    allCheckedKeys: [...halfCheckedKeys, ...checkedKeys],
  }
}

/**
 * 过滤菜单树
 * @param value
 */
const filterMenuTree = (value: string) => {
  menuTreeRef.value?.filter(value)
}

/**
 * 定义查询事件
 * @param value
 * @param data
 */
const filterNodeMethod = (value: string, data: any) => {
  if (!value) return true
  return data.deptName.includes(value)
}

/**
 * 处理展开/收起所有节点
 * @param check - 布尔值，true表示展开所有节点，false表示收起所有节点
 */
const handleExpand = (check: CheckboxValueType) => {
  const nodes = menuTreeRef.value?.store._getAllNodes()
  if (nodes) {
    for (let i = 0; i < nodes.length; i++) {
      nodes[i].expanded = check as boolean
    }
  }
}

/**
 * 处理选中节点变化
 * @param _ - 传递给 data 属性的数组中该节点所对应的对象
 * @param node - 树目前的选中状态对象，包含 checkedNodes、checkedKeys、halfCheckedNodes、halfCheckedKeys 四个属性
 */
const handleCheck = (_: SysMenuResponse, node: any) => {
  const halfCheckedKeys = node.halfCheckedKeys || []
  const checkedKeys = node.checkedKeys || []
  emits('check', {
    halfCheckedKeys,
    checkedKeys,
    allCheckedKeys: [...halfCheckedKeys, ...checkedKeys],
  })
}

/**
 * 暴露方法给父组件
 */
defineExpose({
  setCheckedKeys,
  toggleAllChecked,
  getAllCheckedKeys,
  filterMenuTree,
  handleExpand,
})
</script>

<template>
  <el-tree
    ref="menuTreeRef"
    :data="menuList"
    :props="{ children: 'children', label: 'menuName' }"
    default-expand-all
    show-checkbox
    node-key="id"
    highlight-current
    :filter-node-method="filterNodeMethod"
    @check="handleCheck"
    class="user-select-none"
  />
</template>

<style scoped lang="scss"></style>
