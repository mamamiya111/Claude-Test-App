import type { Category } from '@/types'

// 2级支出分类数据
export const categories: Category[] = [
  {
    name: '餐饮',
    icon: '🍽️',
    children: ['早餐', '午餐', '晚餐', '零食', '饮品', '聚餐']
  },
  {
    name: '交通',
    icon: '🚗',
    children: ['公交', '地铁', '打车', '加油', '停车', '火车/飞机']
  },
  {
    name: '购物',
    icon: '🛒',
    children: ['日用品', '电子产品', '家居', '图书', '美妆']
  },
  {
    name: '住房',
    icon: '🏠',
    children: ['房租', '水电', '物业', '维修', '日用品']
  },
  {
    name: '娱乐',
    icon: '🎮',
    children: ['电影', '游戏', '旅游', '运动', 'KTV']
  },
  {
    name: '医疗',
    icon: '🏥',
    children: ['门诊', '药品', '检查', '住院']
  },
  {
    name: '教育',
    icon: '📚',
    children: ['学费', '书籍', '培训', '文具']
  },
  {
    name: '通讯',
    icon: '📱',
    children: ['话费', '网费', '快递']
  },
  {
    name: '服饰',
    icon: '👗',
    children: ['衣服', '鞋子', '配饰']
  },
  {
    name: '其他',
    icon: '📦',
    children: ['礼品', '捐款', '其他']
  }
]

// 根据一级分类名称获取二级小类
export function getChildren(l1Name: string): string[] {
  const cat = categories.find(c => c.name === l1Name)
  return cat ? cat.children : []
}

// 获取一级分类名称列表
export function getL1Names(): string[] {
  return categories.map(c => c.name)
}
