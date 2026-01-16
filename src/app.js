
const express = require('express');
require('dotenv').config();
const { sequelize } = require('./models');
const orderRoutes = require('./routes/order.routes');

const app = express();
app.use(express.json());
app.use('/', orderRoutes);

sequelize.sync().then(() => {
  app.listen(process.env.PORT, () =>
    console.log('Server running on port', process.env.PORT)
  );
});
