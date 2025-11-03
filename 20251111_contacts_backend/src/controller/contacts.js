const express = require('express');
const router = express.Router();

// 模拟数据库
let contacts = [
  { id: 1, name: '张三', phone: '13800138001' },
  { id: 2, name: '李四', phone: '13800138002' },
  { id: 3, name: '王五', phone: '13800138003' }
];

let nextId = 4;

// 获取所有联系人
router.get('/', (req, res) => {
  res.json(contacts);
});

// 获取单个联系人
router.get('/:id', (req, res) => {
  const contact = contacts.find(c => c.id === parseInt(req.params.id));
  if (contact) {
    res.json(contact);
  } else {
    res.status(404).json({ message: '联系人不存在' });
  }
});

// 添加联系人
router.post('/', (req, res) => {
  const { name, phone } = req.body;
  if (!name || !phone) {
    return res.status(400).json({ message: '姓名和电话不能为空' });
  }
  
  const newContact = {
    id: nextId++,
    name,
    phone
  };
  
  contacts.push(newContact);
  res.status(201).json(newContact);
});

// 更新联系人
router.put('/:id', (req, res) => {
  const { name, phone } = req.body;
  const id = parseInt(req.params.id);
  const contactIndex = contacts.findIndex(c => c.id === id);
  
  if (contactIndex === -1) {
    return res.status(404).json({ message: '联系人不存在' });
  }
  
  if (!name || !phone) {
    return res.status(400).json({ message: '姓名和电话不能为空' });
  }
  
  contacts[contactIndex] = {
    ...contacts[contactIndex],
    name,
    phone
  };
  
  res.json(contacts[contactIndex]);
});

// 删除联系人
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const contactIndex = contacts.findIndex(c => c.id === id);
  
  if (contactIndex === -1) {
    return res.status(404).json({ message: '联系人不存在' });
  }
  
  contacts.splice(contactIndex, 1);
  res.json({ message: '联系人删除成功' });
});

module.exports = router;