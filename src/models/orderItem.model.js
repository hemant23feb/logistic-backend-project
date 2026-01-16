
module.exports = (sequelize, DataTypes) => sequelize.define('OrderItem', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  quantity: DataTypes.INTEGER,
  unit_price: DataTypes.DECIMAL(10,2)
});
