import { useState } from 'react'
import {
  Card, Form, InputNumber, DatePicker, Select, Input, Button, message
} from 'antd'
import { SaveOutlined, WalletOutlined } from '@ant-design/icons'
import dayjs from 'dayjs'
import { categories, getChildren } from '@/data/categories'

export default function AddExpense() {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [subCategories, setSubCategories] = useState<string[]>([])

  const handleL1Change = (l1Name: string) => {
    setSubCategories(getChildren(l1Name))
    form.setFieldValue('categoryL2', undefined)
  }

  const handleSubmit = async (values: any) => {
    setLoading(true)
    try {
      await window.electronAPI.addExpense({
        amount: values.amount,
        date: values.date.format('YYYY-MM-DD'),
        categoryL1: values.categoryL1,
        categoryL2: values.categoryL2,
        note: values.note || ''
      })
      message.success('✅ 记账成功！')
      form.resetFields()
      setSubCategories([])
    } catch (err) {
      message.error('记账失败，请重试')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Card
      className="shadow-md rounded-xl border-0 overflow-hidden"
      styles={{ body: { padding: 0 } }}
    >
      {/* 卡片头部 */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-400 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 rounded-full w-10 h-10 flex items-center justify-center">
            <WalletOutlined className="text-white text-lg" />
          </div>
          <div>
            <h2 className="text-white text-lg font-semibold m-0">记一笔支出</h2>
            <p className="text-white/70 text-sm m-0">记录你的每一笔花销</p>
          </div>
        </div>
      </div>

      {/* 表单 */}
      <div className="px-6 py-5">
        <Form
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          initialValues={{
            date: dayjs(),
            amount: undefined
          }}
        >
          <Form.Item
            name="amount"
            label={<span className="text-gray-600 font-medium">💰 金额（元）</span>}
            rules={[
              { required: true, message: '请输入金额' },
              { type: 'number', min: 0.01, message: '金额需大于 0' }
            ]}
          >
            <InputNumber
              className="w-full"
              placeholder="例如：35.50"
              precision={2}
              prefix="¥"
              size="large"
              controls={false}
            />
          </Form.Item>

          <Form.Item
            name="date"
            label={<span className="text-gray-600 font-medium">📅 日期</span>}
            rules={[{ required: true, message: '请选择日期' }]}
          >
            <DatePicker
              className="w-full"
              size="large"
              format="YYYY-MM-DD"
              placeholder="选择日期"
            />
          </Form.Item>

          <div className="flex gap-4">
            <Form.Item
              name="categoryL1"
              label={<span className="text-gray-600 font-medium">📂 一级分类</span>}
              rules={[{ required: true, message: '请选择' }]}
              className="flex-1"
            >
              <Select
                size="large"
                placeholder="选择大类"
                onChange={handleL1Change}
                options={categories.map(c => ({
                  value: c.name,
                  label: `${c.icon} ${c.name}`
                }))}
              />
            </Form.Item>

            <Form.Item
              name="categoryL2"
              label={<span className="text-gray-600 font-medium">📁 二级分类</span>}
              rules={[{ required: true, message: '请选择' }]}
              className="flex-1"
            >
              <Select
                size="large"
                placeholder={subCategories.length ? '选择小类' : '先选大类'}
                disabled={subCategories.length === 0}
                options={subCategories.map(s => ({
                  value: s,
                  label: s
                }))}
              />
            </Form.Item>
          </div>

          <Form.Item
            name="note"
            label={<span className="text-gray-600 font-medium">✏️ 备注（选填）</span>}
          >
            <Input.TextArea
              placeholder="可选备注信息..."
              rows={2}
              maxLength={100}
              showCount
            />
          </Form.Item>

          <Form.Item className="mb-0">
            <Button
              type="primary"
              htmlType="submit"
              loading={loading}
              icon={<SaveOutlined />}
              size="large"
              block
              className="h-12 text-base font-medium rounded-lg"
            >
              保存记录
            </Button>
          </Form.Item>
        </Form>
      </div>
    </Card>
  )
}
