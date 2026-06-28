const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(express.json());

app.use(cors());


const productRoutes = require('./routes/products');
app.use('/api/products', productRoutes);

const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

const orderRoutes = require('./routes/orders');
app.use('/api/orders', orderRoutes);

mongoose.connect('mongodb+srv://sanduu1607_db_user:8TbUneJQaXylbh63@cluster0.canleum.mongodb.net/ecommerce?appName=Cluster0')
  .then(() => console.log('MongoDB connected ✅'))
  .catch((err) => console.log('Connection failed ❌', err));

app.get('/', (req, res) => {
  res.send('E-commerce server is running!');
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
