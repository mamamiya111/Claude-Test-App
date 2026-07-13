import initSqlJs, { Database as SqlJsDatabase, Statement } from 'sql.js'
import { app } from 'electron'
import { join } from 'path'
import { readFileSync, writeFileSync, existsSync } from 'fs'

let db: SqlJsDatabase
let dbPath: string

// 将数据库写入磁盘文件
function saveToDisk() {
  const data = db.export()
  writeFileSync(dbPath, Buffer.from(data))
}

// 初始化数据库（应用启动时调用一次）
export async function initDatabase() {
  dbPath = join(app.getPath('userData'), 'heima-accounting.db')

  // 加载 sql.js（加载 WebAssembly 文件）
  const SQL = await initSqlJs()

  // 如果已有数据库文件，读取它；否则创建新数据库
  if (existsSync(dbPath)) {
    const buffer = readFileSync(dbPath)
    db = new SQL.Database(buffer)
  } else {
    db = new SQL.Database()
  }

  // 创建支出表（如果不存在）
  db.run(`
    CREATE TABLE IF NOT EXISTS expenses (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      date TEXT NOT NULL,
      categoryL1 TEXT NOT NULL,
      categoryL2 TEXT NOT NULL,
      note TEXT DEFAULT '',
      createdAt TEXT NOT NULL DEFAULT (datetime('now', 'localtime'))
    )
  `)

  saveToDisk()
}

// 将 sql.js 查询结果转换为对象数组
function rowsToObjects(stmt: Statement): any[] {
  const results: any[] = []
  while (stmt.step()) {
    results.push(stmt.getAsObject())
  }
  stmt.free()
  return results
}

// 获取支出列表
export function getExpenses(filters?: { month?: string }) {
  let sql = 'SELECT * FROM expenses'
  const params: any[] = []

  if (filters?.month) {
    sql += ' WHERE strftime(\'%Y-%m\', date) = ?'
    params.push(filters.month)
  }

  sql += ' ORDER BY date DESC, id DESC'

  const stmt = db.prepare(sql)
  if (params.length > 0) {
    stmt.bind(params)
  }
  return rowsToObjects(stmt)
}

// 添加支出
export function addExpense(expense: {
  amount: number
  date: string
  categoryL1: string
  categoryL2: string
  note?: string
}) {
  const stmt = db.prepare(`
    INSERT INTO expenses (amount, date, categoryL1, categoryL2, note)
    VALUES (?, ?, ?, ?, ?)
  `)
  stmt.bind([
    expense.amount,
    expense.date,
    expense.categoryL1,
    expense.categoryL2,
    expense.note || ''
  ])
  stmt.step()
  stmt.free()

  // 获取插入的 ID
  const lastId = db.exec('SELECT last_insert_rowid() as id')
  const id = lastId[0].values[0][0] as number

  saveToDisk()
  return { id, ...expense }
}

// 删除支出
export function deleteExpense(id: number) {
  const stmt = db.prepare('DELETE FROM expenses WHERE id = ?')
  stmt.bind([id])
  stmt.step()
  stmt.free()

  saveToDisk()
  return true // sql.js 不返回 changes，简化为直接返回成功
}

// 按分类统计（可指定月份）
export function getStatsByCategory(month?: string) {
  let sql = `
    SELECT categoryL1, SUM(amount) as total
    FROM expenses
  `
  const params: any[] = []

  if (month) {
    sql += ' WHERE strftime(\'%Y-%m\', date) = ?'
    params.push(month)
  }

  sql += ' GROUP BY categoryL1 ORDER BY total DESC'

  const stmt = db.prepare(sql)
  if (params.length > 0) {
    stmt.bind(params)
  }
  return rowsToObjects(stmt)
}

// 按月统计
export function getStatsByMonth() {
  const sql = `
    SELECT strftime('%Y-%m', date) as month, SUM(amount) as total
    FROM expenses
    GROUP BY month
    ORDER BY month DESC
  `
  const stmt = db.prepare(sql)
  return rowsToObjects(stmt)
}
