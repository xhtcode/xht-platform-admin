import type { SysMenuResponse } from '@/service/model/system/menu.model.ts'

/**
 * 菜单树（多选）组件 props 属性
 */
export interface MenuTreeCheckProps {
  menuList?: SysMenuResponse[]
}
/**
 * 菜单树（多选）组件 data 类型
 */
export interface MenuTreeCheckData {
  /**
   * 半选中节点的 key 集合
   */
  halfCheckedKeys: ModeIdArray
  /**
   * 选中节点的 key 集合
   */
  checkedKeys: ModeIdArray
  /**
   * 所有选中节点的 key 集合
   */
  allCheckedKeys: ModeIdArray
}

/**
 * 菜单树（多选）组件 emit 类型
 */
export interface MenuTreeCheckEmits {
  (e: 'check', data: MenuTreeCheckData): void // 选中节点变化，回传选中的节点数据
}
