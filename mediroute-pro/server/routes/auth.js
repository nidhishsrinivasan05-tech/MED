import { Router } from 'express';
import { users } from '../database/data.js';
import { generateToken } from '../middlewares/auth.js';

const router = Router();

// All passwords are "password123" for demo
router.post('/login', (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Username and password required' });

    const user = users.find(u => u.username === username.toLowerCase());
    if (!user) return res.status(401).json({ error: 'Invalid credentials' });

    // Demo: accept "password123" for all users
    if (password !== 'password123') return res.status(401).json({ error: 'Invalid credentials' });

    const token = generateToken(user);
    res.json({
        token,
        user: {
            id: user.id, username: user.username, name: user.name, role: user.role, avatar: user.avatar,
            driverId: user.driverId || null, hospitalId: user.hospitalId || null
        }
    });
});

export default router;
