const express = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Configurações
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../public')));

// Carrega usuários
function loadUsers() {
    const data = fs.readFileSync(path.join(__dirname, 'users.json'));
    return JSON.parse(data);
}

// Rota de login
app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    const { users } = loadUsers();
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        // Em produção, use JWT ou outro método seguro
        res.json({ 
            success: true, 
            token: 'fake-jwt-token', 
            user: { id: user.id, username: user.username } 
        });
    } else {
        res.status(401).json({ success: false, message: 'Usuário ou senha inválidos' });
    }
});

// Middleware de autenticação (simplificado)
function authenticate(req, res, next) {
    const token = req.headers.authorization;
    
    // Verificação simplificada - em produção use JWT
    if (token === 'fake-jwt-token') {
        next();
    } else {
        res.status(401).json({ success: false, message: 'Não autorizado' });
    }
}

// Rota protegida de exemplo
app.get('/api/dashboard', authenticate, (req, res) => {
    res.json({ 
        stats: {
            remindersSent: 125,
            activeConnections: 3,
            upcomingReminders: 8
        }
    });
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});