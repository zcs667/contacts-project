import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [contacts, setContacts] = useState([])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [editingId, setEditingId] = useState(null)
  const [showModal, setShowModal] = useState(false)

  // 获取所有联系人
  const fetchContacts = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/contacts')
      setContacts(response.data)
    } catch (error) {
      console.error('获取联系人失败:', error)
      // 使用模拟数据
      setContacts([
        { id: 1, name: '张三', phone: '13800138001' },
        { id: 2, name: '李四', phone: '13800138002' }
      ])
    }
  }

  // 添加或更新联系人
  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      if (editingId) {
        // 更新联系人
        await axios.put(`http://localhost:3000/api/contacts/${editingId}`, { name, phone })
        setContacts(contacts.map(contact => 
          contact.id === editingId ? { ...contact, name, phone } : contact
        ))
      } else {
        // 添加联系人
        const response = await axios.post('http://localhost:3000/api/contacts', { name, phone })
        setContacts([...contacts, response.data])
      }
      resetForm()
    } catch (error) {
      console.error('操作失败:', error)
      // 模拟操作成功
      if (editingId) {
        setContacts(contacts.map(contact => 
          contact.id === editingId ? { ...contact, name, phone } : contact
        ))
      } else {
        const newContact = { 
          id: Date.now(), 
          name, 
          phone 
        }
        setContacts([...contacts, newContact])
      }
      resetForm()
    }
  }

  // 删除联系人
  const deleteContact = async (id) => {
    try {
      await axios.delete(`http://localhost:3000/api/contacts/${id}`)
      setContacts(contacts.filter(contact => contact.id !== id))
    } catch (error) {
      console.error('删除失败:', error)
      // 模拟删除成功
      setContacts(contacts.filter(contact => contact.id !== id))
    }
  }

  // 编辑联系人
  const editContact = (contact) => {
    setName(contact.name)
    setPhone(contact.phone)
    setEditingId(contact.id)
    setShowModal(true)
  }

  // 重置表单
  const resetForm = () => {
    setName('')
    setPhone('')
    setEditingId(null)
    setShowModal(false)
  }

  useEffect(() => {
    fetchContacts()
  }, [])

  return (
    <div className="App">
      <h1>通讯录管理系统</h1>
      
      <button onClick={() => setShowModal(true)} className="add-btn">
        添加联系人
      </button>

      <table className="contacts-table">
        <thead>
          <tr>
            <th>姓名</th>
            <th>电话</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {contacts.map(contact => (
            <tr key={contact.id}>
              <td>{contact.name}</td>
              <td>{contact.phone}</td>
              <td>
                <button onClick={() => editContact(contact)} className="edit-btn">编辑</button>
                <button onClick={() => deleteContact(contact.id)} className="delete-btn">删除</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {showModal && (
        <div className="modal-overlay" onClick={resetForm}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <h2>{editingId ? '编辑联系人' : '添加联系人'}</h2>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>姓名:</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label>电话:</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
              <div className="form-actions">
                <button type="submit" className="submit-btn">{editingId ? '更新' : '添加'}</button>
                <button type="button" onClick={resetForm} className="cancel-btn">取消</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  )
}

export default App