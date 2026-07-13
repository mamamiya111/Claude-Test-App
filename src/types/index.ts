// 支出记录类型
export interface Expense {
  id: number
  amount: number
  date: string
  categoryL1: string
  categoryL2: string
  note: string
  createdAt: string
}

// 添加支出时的输入（不含自动生成的字段）
export interface ExpenseInput {
  amount: number
  date: string
  categoryL1: string
  categoryL2: string
  note?: string
}

// 分类数据结构
export interface Category {
  name: string
  icon: string
  children: string[]
}

// 统计数据类型
export interface CategoryStat {
  categoryL1: string
  total: number
}

export interface MonthStat {
  month: string
  total: number
}

// Electron API 类型声明
export interface ElectronAPI {
  getExpenses: (filters?: { month?: string }) => Promise<Expense[]>
  addExpense: (expense: ExpenseInput) => Promise<{ id: number }>
  deleteExpense: (id: number) => Promise<boolean>
  getStatsByCategory: (month?: string) => Promise<CategoryStat[]>
  getStatsByMonth: () => Promise<MonthStat[]>
}

// 扩展 Window 类型
declare global {
  interface Window {
    electronAPI: ElectronAPI
  }
}
