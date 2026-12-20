const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/signal', (req, res) => {
  const signals = ['BUY', 'SELL', 'WAIT'];
  const random = signals[Math.floor(Math.random() * signals.length)];
  res.json({ pair: 'XAUUSD', signal: random, price: 2650 });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('Live'));
