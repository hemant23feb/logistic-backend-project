
module.exports = {
 up: async (q,S) => q.createTable('order_items',{
  id:{type:S.INTEGER,autoIncrement:true,primaryKey:true},
  order_id:S.INTEGER, product_id:S.INTEGER,
  quantity:S.INTEGER, unit_price:S.DECIMAL,
  createdAt:S.DATE, updatedAt:S.DATE
 }),
 down: async q => q.dropTable('order_items')
};
