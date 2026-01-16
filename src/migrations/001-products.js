
module.exports = {
 up: async (q, S) => q.createTable('products', {
  id:{type:S.INTEGER,autoIncrement:true,primaryKey:true},
  name:S.STRING, sku:{type:S.STRING,unique:true},
  stock_qty:S.INTEGER, price:S.DECIMAL,
  createdAt:S.DATE, updatedAt:S.DATE
 }),
 down: async q => q.dropTable('products')
};
