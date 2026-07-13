import { useState } from 'react'
import { Tabs } from 'antd'
import {
  PlusOutlined,
  UnorderedListOutlined,
  PieChartOutlined
} from '@ant-design/icons'
import AddExpense from './pages/AddExpense'
import ExpenseList from './pages/ExpenseList'
import Statistics from './pages/Statistics'

function App() {
  const [activeKey, setActiveKey] = useState('add')

  const items = [
    {
      key: 'add',
      label: (
        <span className="flex items-center gap-1.5">
          <PlusOutlined />
          <span>记一笔</span>
        </span>
      ),
      children: <AddExpense />
    },
    {
      key: 'list',
      label: (
        <span className="flex items-center gap-1.5">
          <UnorderedListOutlined />
          <span>支出记录</span>
        </span>
      ),
      children: <ExpenseList />
    },
    {
      key: 'stats',
      label: (
        <span className="flex items-center gap-1.5">
          <PieChartOutlined />
          <span>统计概览</span>
        </span>
      ),
      children: <Statistics />
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部标题栏 */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-500 shadow-md">
        <div className="max-w-2xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🐴</span>
            <h1 className="text-white text-xl font-bold m-0 tracking-wide">
              黑马记账
            </h1>
          </div>
          <span className="text-white/50 text-xs">
            v1.0
          </span>
        </div>
      </div>

      {/* 主体内容 */}
      <div className="max-w-2xl mx-auto px-4 py-5">
        <Tabs
          activeKey={activeKey}
          onChange={setActiveKey}
          items={items}
          centered
          size="large"
          tabBarStyle={{
            marginBottom: 20,
            fontWeight: 500
          }}
        />
      </div>

      {/* 底部信息 */}
      <div className="text-center py-4 text-gray-400 text-xs">
        黑马记账 · 数据仅保存在你的电脑上
      </div>
    </div>
  )
}

export default App
