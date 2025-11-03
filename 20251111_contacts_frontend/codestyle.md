# 前端代码规范

本代码规范基于 [Airbnb JavaScript 风格指南](https://github.com/airbnb/javascript) 和 [React 风格指南](https://github.com/airbnb/javascript/tree/master/react)。

## 1. 命名规范

### 变量和函数
- 使用小驼峰命名法：`userName`, `fetchData()`
- 常量使用全大写，下划线分隔：`MAX_COUNT`, `API_URL`

### 组件
- 使用大驼峰命名法：`ContactList`, `UserProfile`
- 文件名与组件名保持一致：`ContactList.jsx`

## 2. 代码格式

- 使用 2 个空格缩进
- 每行不超过 100 个字符
- 使用单引号
- 花括号前后加空格
- 箭头函数参数只有一个时可以省略括号
- 三元运算符保持在一行，复杂逻辑使用 if-else

## 3. React 规范

### 组件定义
- 使用函数组件和 Hooks
- 组件应该尽可能小，职责单一
- 使用 `useState` 管理状态，`useEffect` 处理副作用

### Props
- 使用 PropTypes 或 TypeScript 进行类型检查
- 解构 props 以提高可读性

### 样式
- 使用 CSS Modules 或 styled-components
- 类名使用小驼峰或短横线分隔

## 4. 注释规范

- 组件前添加功能说明
- 复杂逻辑添加行注释
- 不添加冗余注释