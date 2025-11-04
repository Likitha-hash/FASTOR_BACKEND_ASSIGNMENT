import jwt from 'jsonwebtoken';
import Employee from '../models/Employee.js';

const JWT_SECRET = process.env.JWT_SECRET || 'verysecretkey';

export const generateToken = (employee) => {
  return jwt.sign({ id: employee.id, email: employee.email }, JWT_SECRET, { expiresIn: '8h' });
};

export const authenticate = async (req, res, next) => {
  try {
    const auth = req.headers.authorization;
    if (!auth || !auth.startsWith('Bearer ')) return res.status(401).json({ message: 'Missing token' });
    const token = auth.split(' ')[1];
    const payload = jwt.verify(token, JWT_SECRET);
    const user = await Employee.findByPk(payload.id);
    if (!user) return res.status(401).json({ message: 'Invalid token user' });
    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token', error: err.message });
  }
};
