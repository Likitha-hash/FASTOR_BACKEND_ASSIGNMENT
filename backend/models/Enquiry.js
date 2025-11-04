import { DataTypes } from 'sequelize';
import sequelize from '../config/database.js';
import Employee from './Employee.js';

const Enquiry = sequelize.define('Enquiry', {
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  name: { type: DataTypes.STRING, allowNull: false },
  email: { type: DataTypes.STRING, allowNull: false },
  courseInterest: { type: DataTypes.STRING, allowNull: true },
  phone: { type: DataTypes.STRING, allowNull: true },
  notes: { type: DataTypes.TEXT, allowNull: true },
  isClaimed: { type: DataTypes.BOOLEAN, defaultValue: false }
}, {
  timestamps: true
});

// Associate Enquiry.claimedBy -> Employee.id (nullable)
Enquiry.belongsTo(Employee, { as: 'claimedBy', foreignKey: 'claimedById' });
Employee.hasMany(Enquiry, { foreignKey: 'claimedById', as: 'claimedEnquiries' });

export default Enquiry;
