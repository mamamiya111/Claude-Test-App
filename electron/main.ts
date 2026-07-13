import { app, BrowserWindow, ipcMain } from 'electron'
import { join } from 'path'
import { initDatabase, getExpenses, addExpense, deleteExpense, getStatsByCategory, getStatsByMonth } from './database'

let mainWindow: BrowserWindow | null = null

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1000,
    height: 700,
    minWidth: 800,
    minHeight: 600,
    title: '黑马记账',
    webPreferences: {
      preload: join(__dirname, '../preload/index.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  })

  // 开发模式加载本地服务，生产模式加载打包文件
  if (process.env.ELECTRON_RENDERER_URL) {
    mainWindow.loadURL(process.env.ELECTRON_RENDERER_URL)
  } else {
    mainWindow.loadFile(join(__dirname, '../renderer/index.html'))
  }
}

// 应用就绪后创建窗口
app.whenReady().then(async () => {
  await initDatabase()
  registerIpcHandlers()
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }
  })
})

// 所有窗口关闭时退出应用
app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit()
  }
})

// 注册 IPC 通信处理函数（前端调用后端数据库的桥梁）
function registerIpcHandlers() {
  // 获取支出列表
  ipcMain.handle('expenses:getAll', async (_event, filters?: { month?: string }) => {
    return getExpenses(filters)
  })

  // 添加支出
  ipcMain.handle('expenses:add', async (_event, expense: {
    amount: number
    date: string
    categoryL1: string
    categoryL2: string
    note?: string
  }) => {
    return addExpense(expense)
  })

  // 删除支出
  ipcMain.handle('expenses:delete', async (_event, id: number) => {
    return deleteExpense(id)
  })

  // 按分类统计
  ipcMain.handle('stats:byCategory', async (_event, month?: string) => {
    return getStatsByCategory(month)
  })

  // 按月统计
  ipcMain.handle('stats:byMonth', async () => {
    return getStatsByMonth()
  })
}
