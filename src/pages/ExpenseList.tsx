import { useState, useEffect, useCallback, useMemo } from 'react'
import { Card, Table, Button, Popconfirm, message, Empty, Tag } from 'antd'
import { DeleteOutlined, ReloadOutlined } from '@ant-design/icons'
import type { ColumnsType } from 'antd/es/table'
import type { Expense } from '@/types'
import { categories } from '@/data/categories'

export default function ExpenseList() {
  const [expenses, setExpenses] = useState<Expense[]>([])
  const [loading, setLoading] = useState(false)

  const loadExpenses = useCallback(async () => {
    setLoading(true)
    try {
      const data = await window.electronAPI.getExpenses()
      setExpenses(data)
    } catch (err) {
      message.error('加载支出记录失败')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadExpenses()
  }, [loadExpenses])

  const handleDelete = async (id: number) => {
    try {
      await window.electronAPI.deleteExpense(id)
      message.success('已删除')
      loadExpenses()
    } catch (err) {
      message.error('删除失败')
      console.error(err)
    }
  }

  // 计算总支出
  const totalAmount = useMemo(() => {
    return expenses.reduce((sum, e) => sum + e.amount, 0)
  }, [expenses])

  const getIcon = (l1Name: string) => {
    const cat = categories.find(c => c.name === l1Name)
    return cat ? cat.icon : '📦'
  }

  const columns: ColumnsType<Expense> = [
    {
      title: '日期',
      dataIndex: 'date',
      key: 'date',
      width: 110,
      sorter: (a, b) => a.date.localeCompare(b.date),
      defaultSortOrder: 'descend',
      render: (date: string) => (
        <span className="text-gray-500 text-sm">{date}</span>
      )
    },
    {
      title: '分类',
      key: 'category',
      width: 160,
      render: (_, record) => (
        <Tag
          color="blue"
          className="text-xs px-2 py-0.5 rounded-full"
        >
          {getIcon(record.categoryL1)} {record.categoryL1} · {record.categoryL2}
        </Tag>
      )
    },
    {
      title: '金额',
      dataIndex: 'amount',
      key: 'amount',
      width: 120,
      sorter: (a, b) => a.amount - b.amount,
      render: (amount: number) => (
        <span className="text-red-500 font-semibold">
          -¥{amount.toFixed(2)}
        </span>
      )
    },
    {
      title: '备注',
      dataIndex: 'note',
      key: 'note',
      ellipsis: true,
      render: (note: string) => (
        <span className="text-gray-400 text-sm">{note || '-'}</span>
      )
    },
    {
      title: '',
      key: 'action',
      width: 50,
      render: (_, record) => (
        <Popconfirm
          title="确认删除？"
          description="删除后无法恢复"
          onConfirm={() => handleDelete(record.id)}
          okText="确认删除"
          cancelText="取消"
          okButtonProps={{ danger: true }}
        >
          <Button
            type="text"
            danger
            icon={<DeleteOutlined />}
            size="small"
          />
        </Popconfirm>
      )
    }
  ]

  return (
    <Card
      className="shadow-md rounded-xl border-0 overflow-hidden"
      styles={{ body: { padding: 0 } }}
    >
      {/* 顶部汇总栏 */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-white text-lg font-semibold m-0">支出记录</h2>
            <p className="text-white/70 text-sm m-0">
              {expenses.length > 0
                ? `共 ${expenses.length} 条记录`
                : '还没有支出记录'}
            </p>
          </div>
          <div className="text-right">
            <div className="text-white/60 text-xs">合计支出</div>
            <div className="text-white text-2xl font-bold">
              ¥{totalAmount.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* 表格区域 */}
      <div className="px-4 py-3">
        <div className="flex justify-end mb-3">
          <Button
            icon={<ReloadOutlined />}
            onClick={loadExpenses}
            loading={loading}
            size="small"
          >
            刷新
          </Button>
        </div>

        {expenses.length === 0 ? (
          <Empty
            className="py-8"
            description={
              <span className="text-gray-400">
                还没有支出记录，快去「记一笔」添加吧！
              </span>
            }
          />
        ) : (
          <Table
            columns={columns}
            dataSource={expenses}
            rowKey="id"
            loading={loading}
            size="middle"
            showHeader={false}
            pagination={{
              pageSize: 20,
              showTotal: (total) => `共 ${total} 条`,
              showSizeChanger: false,
              className: 'text-center'
            }}
          />
        )}
      </div>
    </Card>
  )
}
