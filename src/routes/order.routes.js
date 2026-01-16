
const router = require('express').Router();
const c = require('../controllers/order.controller');

router.post('/orders', c.createOrder);
router.get('/orders', c.getOrders);
router.post('/orders/:id/cancel', c.cancelOrder);

module.exports = router;
