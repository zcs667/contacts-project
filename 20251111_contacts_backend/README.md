# 通讯录管理系统 - 后端

这是一个基于Express的通讯录管理系统后端服务。

## 功能特性

提供RESTful API接口：
- GET /api/contacts - 获取所有联系人
- GET /api/contacts/:id - 获取单个联系人
- POST /api/contacts - 添加联系人
- PUT /api/contacts/:id - 更新联系人
- DELETE /api/contacts/:id - 删除联系人

## 技术栈

- Node.js
- Express
- CORS
- Body-parser

## 安装与运行

1. 安装依赖
```bash
npm install
```

2. 运行开发服务器
```bash
npm run dev
```

3. 生产环境运行
```bash
npm start
```

## 项目结构

```
20251111_contacts_backend/
├── src/
│   ├── index.js         # 入口文件
│   └── controller/
│       └── contacts.js  # 联系人控制器
└── package.json         # 项目配置
```

## API说明

### 获取所有联系人
- 路径：GET /api/contacts
- 响应：联系人列表数组

### 获取单个联系人
- 路径：GET /api/contacts/:id
- 响应：单个联系人对象或404错误

### 添加联系人
- 路径：POST /api/contacts
- 请求体：{"name": "姓名", "phone": "电话"}
- 响应：新创建的联系人对象

### 更新联系人
- 路径：PUT /api/contacts/:id
- 请求体：{"name": "姓名", "phone": "电话"}
- 响应：更新后的联系人对象或404错误

### 删除联系人
- 路径：DELETE /api/contacts/:id
- 响应：成功消息或404错误