import { contextBridge, ipcRenderer } from 'electron'

// 通过 contextBridge 安全地暴露 API 给前端
// 前端通过 window.electronAPI 调用这些方法
contextBridge.exposeInMainWorld('electronAPI', {
  // 支出记录相关
  getExpenses: (filters?: { month?: string }) =>
    ipcRenderer.invoke('expenses:getAll', filters),

  addExpense: (expense: {
    amount: number
    date: string
    categoryL1: string
    categoryL2: string
    note?: string
  }) => ipcRenderer.invoke('expenses:add', expense),

  deleteExpense: (id: number) =>
    ipcRenderer.invoke('expenses:delete', id),

  // 统计相关
  getStatsByCategory: (month?: string) =>
    ipcRenderer.invoke('stats:byCategory', month),

  getStatsByMonth: () =>
    ipcRenderer.invoke('stats:byMonth')
})
