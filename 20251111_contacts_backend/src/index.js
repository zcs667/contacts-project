const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const contactsController = require('./controller/contacts');

const app = express();
const PORT = 3000;

// 中间件
app.use(cors());
app.use(bodyParser.json());

// 路由
app.use('/api/contacts', contactsController);

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});

// 导出app以便测试
module.exports = app;