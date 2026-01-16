
module.exports = (sequelize, DataTypes) => sequelize.define('Product', {
  id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
  name: DataTypes.STRING,
  sku: { type: DataTypes.STRING, unique: true },
  stock_qty: DataTypes.INTEGER,
  price: DataTypes.DECIMAL(10,2)
});
