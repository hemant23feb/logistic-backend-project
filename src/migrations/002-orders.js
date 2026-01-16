
module.exports = {
 up: async (q,S) => q.createTable('orders',{
  id:{type:S.INTEGER,autoIncrement:true,primaryKey:true},
  order_number:{type:S.STRING,unique:true},
  status:S.STRING,total_amount:S.DECIMAL,
  createdAt:S.DATE, updatedAt:S.DATE
 }),
 down: async q => q.dropTable('orders')
};
