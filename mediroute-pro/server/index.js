import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import apiRoutes from './routes/api.js';

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());

// Public routes (no auth)
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', version: '3.0.0', service: 'MediRoute Pro', uptime: process.uptime() });
});

app.use('/api/auth', authRoutes);

// Protected routes (auth required)
app.use('/api', apiRoutes);

app.listen(PORT, () => {
    console.log(`\n  ⚡ MediRoute Pro Server running on http://localhost:${PORT}`);
    console.log(`  📦 Database: In-memory (pre-loaded with realistic data)`);
    console.log(`  🔐 Auth: JWT | All passwords: password123\n`);
});
