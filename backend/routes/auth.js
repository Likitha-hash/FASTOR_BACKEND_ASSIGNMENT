import express from 'express';
import bcrypt from 'bcrypt';
import Employee from '../models/Employee.js';
import { generateToken } from '../middleware/auth.js';

const router = express.Router();

// Register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;
    if (!email || !password || !name) return res.status(400).json({ message: 'name, email and password required' });

    const existing = await Employee.findOne({ where: { email } });
    if (existing) return res.status(400).json({ message: 'Email already registered' });

    const passwordHash = await bcrypt.hash(password, 10);
    const employee = await Employee.create({ name, email, passwordHash });
    const token = generateToken(employee);
    res.json({ id: employee.id, name: employee.name, email: employee.email, token });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed', error: err.message });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ message: 'email and password required' });

    const employee = await Employee.findOne({ where: { email } });
    if (!employee) return res.status(401).json({ message: 'Invalid credentials' });

    const ok = await bcrypt.compare(password, employee.passwordHash);
    if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

    const token = generateToken(employee);
    res.json({ id: employee.id, name: employee.name, email: employee.email, token });
  } catch (err) {
    res.status(500).json({ message: 'Login failed', error: err.message });
  }
});

export default router;

