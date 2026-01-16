
module.exports = (sequelize, DataTypes) => sequelize.define('Order', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  order_number: { type: DataTypes.STRING, unique: true },
  status: { type: DataTypes.ENUM('PENDING','CONFIRMED','CANCELLED'), defaultValue: 'PENDING' },
  total_amount: DataTypes.DECIMAL(10,2)
});
