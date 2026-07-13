import { useState, useEffect, useCallback, useMemo } from 'react'
import { Card, DatePicker, Empty, Statistic } from 'antd'
import { WalletOutlined, RiseOutlined } from '@ant-design/icons'
import type { CategoryStat, MonthStat } from '@/types'
import { categories } from '@/data/categories'
import dayjs from 'dayjs'

export default function Statistics() {
  const [categoryStats, setCategoryStats] = useState<CategoryStat[]>([])
  const [monthStats, setMonthStats] = useState<MonthStat[]>([])
  const [selectedMonth, setSelectedMonth] = useState<string>(
    dayjs().format('YYYY-MM')
  )

  const loadStats = useCallback(async () => {
    try {
      const [catData, monthData] = await Promise.all([
        window.electronAPI.getStatsByCategory(selectedMonth),
        window.electronAPI.getStatsByMonth()
      ])
      setCategoryStats(catData)
      setMonthStats(monthData)
    } catch (err) {
      console.error('加载统计数据失败:', err)
    }
  }, [selectedMonth])

  useEffect(() => {
    loadStats()
  }, [loadStats])

  const totalMonth = useMemo(() => {
    return categoryStats.reduce((sum, item) => sum + item.total, 0)
  }, [categoryStats])

  // 找出最大金额用于计算进度条比例
  const maxTotal = useMemo(() => {
    if (categoryStats.length === 0) return 1
    return Math.max(...categoryStats.map(s => s.total))
  }, [categoryStats])

  const getIcon = (l1Name: string) => {
    const cat = categories.find(c => c.name === l1Name)
    return cat ? cat.icon : '📦'
  }

  return (
    <div className="space-y-4">
      {/* 当月总支出大卡片 */}
      <Card
        className="shadow-md rounded-xl border-0 overflow-hidden"
        styles={{ body: { padding: 0 } }}
      >
        <div className="bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-5">
          <div className="flex items-center justify-between mb-3">
            <span className="text-white/80 text-sm">筛选月份</span>
            <DatePicker
              picker="month"
              value={dayjs(selectedMonth)}
              onChange={(date) => {
                if (date) setSelectedMonth(date.format('YYYY-MM'))
              }}
              allowClear={false}
              className="bg-white/20 border-white/30 rounded-lg"
              style={{ color: 'white' }}
            />
          </div>
          <div className="text-center">
            <div className="text-white/70 text-sm mb-1">{selectedMonth} 总支出</div>
            <div className="text-white text-4xl font-bold">
              ¥{totalMonth.toFixed(2)}
            </div>
          </div>
        </div>
      </Card>

      {/* 按分类统计 */}
      <Card
        title={
          <span className="text-gray-700 font-semibold">
            📊 {selectedMonth} 分类支出
          </span>
        }
        className="shadow-md rounded-xl border-0"
      >
        {categoryStats.length === 0 ? (
          <Empty
            className="py-6"
            description="该月暂无支出记录"
          />
        ) : (
          <div className="space-y-3">
            {categoryStats.map((stat) => {
              const pct = Math.round((stat.total / totalMonth) * 100)
              const barWidth = Math.round((stat.total / maxTotal) * 100)
              return (
                <div key={stat.categoryL1} className="flex items-center gap-3">
                  <span className="text-lg w-8 text-center">
                    {getIcon(stat.categoryL1)}
                  </span>
                  <span className="text-sm text-gray-600 w-14 shrink-0">
                    {stat.categoryL1}
                  </span>
                  <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                    <div
                      className="bg-blue-400 h-full rounded-full transition-all duration-500 flex items-center justify-end pr-2"
                      style={{ width: `${barWidth}%` }}
                    >
                      {pct >= 10 && (
                        <span className="text-white text-xs font-medium">
                          {pct}%
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="text-sm font-semibold text-red-500 w-20 text-right shrink-0">
                    ¥{stat.total.toFixed(2)}
                  </span>
                </div>
              )
            })}
          </div>
        )}
      </Card>

      {/* 按月统计 */}
      <Card
        title={
          <span className="text-gray-700 font-semibold">
            📅 月度趋势
          </span>
        }
        className="shadow-md rounded-xl border-0"
      >
        {monthStats.length === 0 ? (
          <Empty
            className="py-6"
            description="暂无数据"
          />
        ) : (
          <div className="space-y-3">
            {monthStats.map((stat) => (
              <div key={stat.month} className="flex items-center gap-3">
                <RiseOutlined className="text-blue-400 text-lg w-8 text-center" />
                <span className="text-sm text-gray-600 w-20 shrink-0">
                  {stat.month}
                </span>
                <div className="flex-1 bg-gray-100 rounded-full h-5 overflow-hidden">
                  <div
                    className="bg-blue-400 h-full rounded-full transition-all duration-500"
                    style={{
                      width: `${Math.round(
                        (stat.total /
                          Math.max(...monthStats.map(s => s.total))) *
                          100
                      )}%`
                    }}
                  />
                </div>
                <span className="text-sm font-semibold text-red-500 w-24 text-right shrink-0">
                  ¥{stat.total.toFixed(2)}
                </span>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  )
}
