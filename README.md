# 🐴 黑马记账

> 个人记账桌面应用，帮助你轻松记录和管理每一笔人民币支出。

![平台支持](https://img.shields.io/badge/平台-Windows%20%7C%20Mac-blue)
![技术栈](https://img.shields.io/badge/技术栈-Electron%20%2B%20React%20%2B%20TypeScript-brightgreen)
![版本](https://img.shields.io/badge/版本-v1.0-orange)

---

## ✨ 功能特性

- 📝 **记录支出** — 记录每一笔花销，包含金额、日期、分类和备注
- 📂 **2 级分类** — 先选一级大类，再选对应的二级小类，共 10 大类 54 小类
- 📋 **支出列表** — 按时间倒序查看所有记录，支持删除
- 📊 **统计概览** — 按分类 + 按月查看支出汇总，直观了解钱花在哪

---

## 🗂️ 支出分类

| 一级大类 | 二级小类 |
|---------|---------|
| 🍽️ 餐饮 | 早餐、午餐、晚餐、零食、饮品、聚餐 |
| 🚗 交通 | 公交、地铁、打车、加油、停车、火车/飞机 |
| 🛒 购物 | 日用品、电子产品、家居、图书、美妆 |
| 🏠 住房 | 房租、水电、物业、维修、日用品 |
| 🎮 娱乐 | 电影、游戏、旅游、运动、KTV |
| 🏥 医疗 | 门诊、药品、检查、住院 |
| 📚 教育 | 学费、书籍、培训、文具 |
| 📱 通讯 | 话费、网费、快递 |
| 👗 服饰 | 衣服、鞋子、配饰 |
| 📦 其他 | 礼品、捐款、其他 |

---

## 🛠️ 技术栈

| 技术 | 用途 |
|------|------|
| [Electron](https://www.electronjs.org/) | 桌面应用框架 |
| [React](https://react.dev/) | 前端 UI 框架 |
| [TypeScript](https://www.typescriptlang.org/) | 类型安全的 JavaScript |
| [Ant Design](https://ant.design/) | UI 组件库 |
| [Tailwind CSS](https://tailwindcss.com/) | 样式方案 |
| [SQLite](https://sql.js.org/) (sql.js) | 本地数据存储 |
| [electron-vite](https://electron-vite.org/) | 构建工具 |

---

## 🚀 本地运行

### 环境要求

- [Node.js](https://nodejs.org/) 18 或以上版本
- npm（随 Node.js 一起安装）

### 安装与启动

```bash
# 1. 安装依赖
npm install

# 2. 启动开发模式
npm run dev
```

### 打包为安装包

```bash
# 打包 Windows 版本
npm run pack:win

# 打包 Mac 版本
npm run pack:mac

# 同时打包两个平台
npm run pack:all
```

打包产物位于 `release/` 目录。

---

## 📁 项目结构

```
黑马记账APP/
├── electron/           # Electron 主进程
│   ├── main.ts         # 应用入口，创建窗口
│   ├── preload.ts      # 预加载脚本（安全桥接）
│   └── database.ts     # SQLite 数据库操作
├── src/                # React 前端
│   ├── App.tsx         # 应用根组件
│   ├── main.tsx        # React 入口
│   ├── index.css       # 全局样式
│   ├── types/          # TypeScript 类型定义
│   ├── data/           # 分类数据
│   └── pages/          # 页面组件
│       ├── AddExpense.tsx   # 添加支出页
│       ├── ExpenseList.tsx  # 支出列表页
│       └── Statistics.tsx   # 统计概览页
├── index.html          # HTML 入口
├── package.json        # 项目依赖配置
└── CLAUDE.md           # 项目开发文档
```

---

## 📄 许可证

MIT License

---

> 💡 **数据安全**：所有记账数据均保存在你的电脑本地，不会上传到任何服务器。
