# 后端代码规范

本代码规范基于 [Node.js 最佳实践](https://github.com/goldbergyoni/nodebestpractices) 和 [Express 风格指南](https://expressjs.com/en/advanced/best-practice-performance.html)。

## 1. 命名规范

### 变量和函数
- 使用小驼峰命名法：`userData`, `getUserInfo()`
- 常量使用全大写，下划线分隔：`PORT`, `DATABASE_URL`

### 文件和目录
- 使用小驼峰或短横线分隔：`userController.js`, `auth-service.js`
- 控制器放在 controller 目录
- 路由放在 routes 目录

## 2. 代码格式

- 使用 2 个空格缩进
- 每行不超过 100 个字符
- 使用单引号
- 花括号前后加空格
- 使用分号结束语句

## 3. Node.js 规范

### 模块导入
- 使用 CommonJS 模块系统
- 导入语句放在文件顶部

### 错误处理
- 使用 try-catch 处理同步错误
- 使用错误中间件处理 Express 错误
- 始终处理 Promise 错误

### 异步编程
- 优先使用 async/await
- 避免回调地狱

## 4. Express 规范

### 路由
- RESTful API 设计
- 路由处理逻辑放在控制器中
- 使用中间件分离关注点

### 中间件
- 按逻辑顺序组织中间件
- 错误处理中间件放在最后

## 5. 注释规范

- API 接口添加说明
- 复杂逻辑添加行注释
- 导出函数添加文档注释