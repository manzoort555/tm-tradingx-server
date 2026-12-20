const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('TM TradingX Server is Live!');
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

app.get('/api/signal', (req, res) => {
  const signals = ['BUY', 'SELL', 'WAIT'];
  const random = signals[Math.floor(Math.random() * signals.length)];
  res.json({
    pair: 'XAUUSD',
    signal: random,
    price: (2650 + Math.random() * 20).toFixed(2),
    time: new Date().toISOString()
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log('Server running on port ' + PORT);
});
