// 导入需要的工具
const express = require('express');
const cors = require('cors');

// 创建我们的服务器应用
const app = express();
const PORT = 3000;

// 设置服务器可以接收前端请求
app.use(cors());
app.use(express.json());

// 我们的联系人数据（就像一个小本子）
let contacts = [
    { id: 1, name: 'John Smith', phone: '13800138000', email: 'john.smith@example.com' },
    { id: 2, name: 'Emma Wilson', phone: '13900139000', email: 'emma.wilson@example.com' },
    { id: 3, name: 'Michael Brown', phone: '13600136000', email: 'michael.b@example.com' }
];

let nextId = 4;

// 路由1：获取所有联系人
app.get('/api/contacts', (req, res) => {
    console.log('📞 Someone wants to see all contacts');
    res.json({
        success: true,
        data: contacts,
        message: 'Got all contacts successfully!'
    });
});

// 路由2：获取单个联系人
app.get('/api/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log('🔍 Someone wants to see contact ID:', id);
    
    const contact = contacts.find(c => c.id === id);
    
    if (contact) {
        res.json({
            success: true,
            data: contact,
            message: 'Got contact successfully!'
        });
    } else {
        res.status(404).json({
            success: false,
            message: 'Contact not found'
        });
    }
});

// 路由3：添加联系人
app.post('/api/contacts', (req, res) => {
    console.log('➕ Someone wants to add a contact:', req.body);
    
    const { name, phone, email } = req.body;
    
    // 检查是否填写了姓名和电话
    if (!name || !phone) {
        return res.status(400).json({
            success: false,
            message: 'Please provide both name and phone number!'
        });
    }
    
    // 创建新联系人
    const newContact = {
        id: nextId++,
        name,
        phone,
        email: email || '',
        createTime: new Date().toLocaleString()
    };
    
    contacts.push(newContact);
    
    res.json({
        success: true,
        data: newContact,
        message: 'Contact added successfully! 💙'
    });
});

// 路由4：更新联系人
app.put('/api/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log('✏️ Someone wants to update contact ID:', id, 'Data:', req.body);
    
    const { name, phone, email } = req.body;
    
    // 检查是否填写了姓名和电话
    if (!name || !phone) {
        return res.status(400).json({
            success: false,
            message: 'Please provide both name and phone number!'
        });
    }
    
    // 查找要更新的联系人
    const contactIndex = contacts.findIndex(c => c.id === id);
    
    if (contactIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Contact not found'
        });
    }
    
    // 更新联系人信息
    contacts[contactIndex] = {
        ...contacts[contactIndex],
        name,
        phone,
        email: email || ''
    };
    
    res.json({
        success: true,
        data: contacts[contactIndex],
        message: 'Contact updated successfully! ✨'
    });
});

// 路由5：删除联系人
app.delete('/api/contacts/:id', (req, res) => {
    const id = parseInt(req.params.id);
    console.log('🗑️ Someone wants to delete contact ID:', id);
    
    const contactIndex = contacts.findIndex(c => c.id === id);
    
    if (contactIndex === -1) {
        return res.status(404).json({
            success: false,
            message: 'Contact not found'
        });
    }
    
    // 删除联系人
    const deletedContact = contacts.splice(contactIndex, 1)[0];
    
    res.json({
        success: true,
        data: deletedContact,
        message: 'Contact deleted successfully! 💫'
    });
});

// 欢迎页面
app.get('/', (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Contact Book API</title>
            <style>
                body { 
                    font-family: Arial, sans-serif; 
                    margin: 40px; 
                    background: linear-gradient(135deg, #e6f7ff 0%, #f0f8ff 100%);
                }
                .container { 
                    max-width: 800px; 
                    margin: 0 auto; 
                    background: white; 
                    padding: 30px; 
                    border-radius: 20px;
                    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
                }
                h1 { color: #5d8aa8; }
                .api { 
                    background: #f8fdff; 
                    padding: 15px; 
                    margin: 10px 0; 
                    border-radius: 10px;
                    border-left: 4px solid #a8d8ea;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <h1>📖 Contact Book Backend API</h1>
                <p>Server is running successfully! 💙</p>
                
                <h2>Available API Routes:</h2>
                
                <div class="api">
                    <strong>GET /api/contacts</strong> - Get all contacts
                </div>
                
                <div class="api">
                    <strong>POST /api/contacts</strong> - Add new contact
                </div>
                
                <div class="api">
                    <strong>PUT /api/contacts/:id</strong> - Update contact
                </div>
                
                <div class="api">
                    <strong>DELETE /api/contacts/:id</strong> - Delete contact
                </div>
                
                <p>🎯 You can test these APIs now!</p>
            </div>
        </body>
        </html>
    `);
});

// 启动服务器
app.listen(PORT, () => {
    console.log('🎉 Backend server started successfully!');
    console.log(`📡 Server URL: http://localhost:${PORT}`);
    console.log(`📞 Contacts API: http://localhost:${PORT}/api/contacts`);
    console.log('✨ Now you can test the backend APIs!');
    console.log('💙 Waiting for frontend requests...');
});