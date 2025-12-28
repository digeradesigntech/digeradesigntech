const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());
app.use(express.static('public'));

// Mock user database (replace with real DB like MongoDB)
let users = [
    { id: 1, name: 'Admin', email: 'admin@digera.com', password: 'admin', role: 'admin' }
];

// Routes
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
        res.json({ success: true, user });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

app.post('/api/signup', (req, res) => {
    const { name, email, password } = req.body;
    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
        res.status(400).json({ success: false, message: 'User already exists' });
    } else {
        const newUser = { id: users.length + 1, name, email, password, role: 'user' };
        users.push(newUser);
        res.json({ success: true, user: newUser });
    }
});

// Serve HTML files
app.get('/', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});