
const { sequelize, Product, Order, OrderItem } = require('../models');

const { Op, fn, col } = require('sequelize');

exports.createOrder = async (req, res) => {
  // Start a database transaction
  const t = await sequelize.transaction();

  try {
    let totalAmount = 0;

    // Create order first (status CONFIRMED as discussed)
    const order = await Order.create(
      {
        order_number: 'ORD-' + Date.now(),
        status: 'CONFIRMED'
      },
      { transaction: t }
    );

    // Loop through order items
    for (const item of req.body.items) {

      // Lock product row to prevent concurrent stock updates
      const product = await Product.findOne({
        where: { sku: item.sku },
        transaction: t,
        lock: t.LOCK.UPDATE
      });

      // Validate product and stock
      if (!product) {
        throw new Error(`Product not found for SKU: ${item.sku}`);
      }

      if (product.stock_qty < item.qty) {
        throw new Error(`Insufficient stock for SKU: ${item.sku}`);
      }

      // Deduct stock
      product.stock_qty -= item.qty;
      await product.save({ transaction: t });

      // Calculate order total
      totalAmount += item.qty * product.price;

      // Create order item entry
      await OrderItem.create(
        {
          order_id: order.id,
          product_id: product.id,
          quantity: item.qty,
          unit_price: product.price
        },
        { transaction: t }
      );
    }

    // Update order total
    order.total_amount = totalAmount;
    await order.save({ transaction: t });

    // Commit transaction
    await t.commit();

    res.status(201).json({
      message: 'Order created successfully',
      order_id: order.id
    });

  } catch (error) {
    // Rollback all DB changes on error
    await t.rollback();

    res.status(400).json({
      error: error.message
    });
  }
};

//Get Orders with Filters
exports.getOrders = async (req, res) => {
  try {
    const {
      status,
      from,
      to,
      page = 1,
      limit = 10
    } = req.query;

    const where = {};

    // 1 Filter by status
    if (status) {
      where.status = status;
    }

    // 2 Filter by date range
    if (from && to) {
      where.createdAt = {
        [Op.between]: [
          new Date(from),
          new Date(to)
        ]
      };
    }

    const offset = (page - 1) * limit;

    // 3 Query orders with total item count
    const { rows, count } = await Order.findAndCountAll({
      where,
      attributes: {
        include: [
          [
            fn('SUM', col('OrderItems.quantity')),
            'total_items'
          ]
        ]
      },
      include: [
        {
          model: OrderItem,
          attributes: []
        }
      ],
      group: ['Order.id'],
      order: [['createdAt', 'DESC']],   // 4️⃣ Sort DESC
      limit: Number(limit),              // 5️⃣ Pagination
      offset: Number(offset),
      subQuery: false
    });

    res.json({
      page: Number(page),
      limit: Number(limit),
      total_orders: count.length || count,
      data: rows
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.cancelOrder = async (req,res) => {
 const t = await sequelize.transaction();
 try {
  const order = await Order.findByPk(req.params.id, { include: OrderItem, transaction: t, lock: t.LOCK.UPDATE });

  //if order not found then through this error
  if (!order) throw new Error('Not found');

  // already cancelled orders not consider for cancel again
  if (order.status === 'CANCELLED') {
    throw new Error('Order already cancelled');
  }

  //here update quantitiy order for all items those are exist in order
  for (const item of order.OrderItems) {
    const p = await Product.findByPk(item.product_id, { transaction: t, lock: t.LOCK.UPDATE });
    p.stock_qty += item.quantity;
    await p.save({ transaction: t });
  }

  order.status = 'CANCELLED';
  await order.save({ transaction: t });
  await t.commit();
  res.json({ message: 'Cancelled' });
 } catch (e) {
  await t.rollback();
  res.status(400).json({ error: e.message });
 }
};
