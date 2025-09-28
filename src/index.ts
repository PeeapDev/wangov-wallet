import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4005;

app.get('/health', (_req, res) => {
  res.json({ status: 'OK', service: 'WanGov Wallet', timestamp: new Date().toISOString() });
});

// Placeholder routes
app.get('/api/wallet/:citizenId/balance', (req, res) => {
  const { citizenId } = req.params;
  res.json({ citizenId, balance: 0, currency: 'SLL' });
});

app.listen(PORT, () => {
  console.log(` WanGov Wallet running on http://localhost:${PORT}`);
});
