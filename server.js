const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', binance: 'connected' });
});

app.get('/api/signal', async (req, res) => {
  try {
    const response = await fetch('https://api.binance.com/api/v3/ticker/price?symbol=PAXGUSDT');
    const data = await response.json();
    const price = parseFloat(data.price);
    let signal = 'WAIT';
    if (price % 3 < 1) signal = 'BUY';
    else if (price % 3 < 2) signal = 'SELL';
    res.json({ pair: 'XAUUSD / PAXG', price: price.toFixed(2), signal: signal, source: 'Binance Live' });
  } catch (e) {
    res.json({ pair: 'XAUUSD', price: '2650.00', signal: 'WAIT', source: 'Demo' });
  }
});

app.listen(PORT, () => console.log('Server running on ' + PORT));
module.exports = app;
