// routes/orders.js
const express = require('express');
const router = express.Router();
const Order = require('../models/Order');

// POST — place an order
router.post('/', async (req, res) => {
  const { user, products, totalPrice } = req.body;

  const order = new Order({ user, products, totalPrice });
  await order.save();

  res.json({ message: 'Order placed!', order });
});

// GET — get all orders
router.get('/', async (req, res) => {
  const orders = await Order.find()
    .populate('user', 'name email')
    .populate('products.product', 'name price');

  res.json(orders);
});

module.exports = router;