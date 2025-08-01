const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());
const MONGO_URI="mongodb+srv://joshika:joshika@cluster0.bwginsa.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0/items"
 mongoose.connect(MONGO_URI
 // {
//   useNewUrlParser: true,
//   useUnifiedTopology: true,
// }
 )
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('MongoDB connection error', err));
//mongodb://localhost:27017/invest
const itemSchema = new mongoose.Schema({
  name: String,
  quantity: Number,
  price: Number,
  total: Number
});

const Item = mongoose.model('Item', itemSchema);

app.get('/items', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: 'server error', error: err.message });
  }
});

app.post('/items', async (req, res) => {
  const { name, quantity, price } = req.body;
  const total = quantity * price;
  const newItem = new Item({ name, quantity, price, total });

  try {
    const savedItem = await newItem.save();
    res.json(savedItem);
  } catch (err) {
    res.status(500).json({ error: 'Failed to add item' });
  }
});

app.delete('/items/:id', async (req, res) => {
  try {
    await Item.findByIdAndDelete(req.params.id);
    res.json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete item' });
  }
});

app.put('/items/:id', async (req, res) => {
  const { name, quantity, price } = req.body;
  const total = quantity * price;

  try {
    await Item.findByIdAndUpdate(req.params.id, {
      name,
      quantity,
      price,
      total
    });
    res.json({ message: 'Item updated' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to update item' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
