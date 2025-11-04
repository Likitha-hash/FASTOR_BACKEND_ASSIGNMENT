import express from 'express';
import cors from 'cors';
import sequelize from './config/database.js';
import Employee from './models/Employee.js';
import Enquiry from './models/Enquiry.js';
import authRoutes from './routes/auth.js';
import enquiryRoutes from './routes/enquiry.js';

const app = express();
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/enquiries', enquiryRoutes);

// health
app.get('/', (req, res) => res.json({ status: 'ok', message: 'Fastor backend assignment API' }));

// Sync DB and start
const PORT = process.env.PORT || 5000;
(async () => {
  try {
    // This will create tables if they don't exist
    await sequelize.sync({ alter: true }); // alter:true updates schema - OK for dev
    console.log('DB synced');

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
      console.log('Endpoints:');
      console.log('POST  /api/auth/register');
      console.log('POST  /api/auth/login');
      console.log('POST  /api/enquiries/public    (no auth)');
      console.log('GET   /api/enquiries/unclaimed (auth)');
      console.log('POST  /api/enquiries/:id/claim (auth)');
      console.log('GET   /api/enquiries/claimed  (auth)');
    });
  } catch (err) {
    console.error('Failed to start server', err);
  }
})();
