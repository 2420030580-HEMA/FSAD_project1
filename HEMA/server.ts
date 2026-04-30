import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Mock Database
  const transactions = [
    { id: 1, amount: 120.50, time: "2024-03-20 10:30", location: "New York, USA", cardType: "Visa", status: "Safe" },
    { id: 2, amount: 2500.00, time: "2024-03-20 02:15", location: "Moscow, Russia", cardType: "Mastercard", status: "Fraud" },
    { id: 3, amount: 45.20, time: "2024-03-19 15:45", location: "London, UK", cardType: "Visa", status: "Safe" },
    { id: 4, amount: 890.00, time: "2024-03-19 23:50", location: "Paris, France", cardType: "Amex", status: "Safe" },
    { id: 5, amount: 6200.00, time: "2024-03-18 04:20", location: "Unknown", cardType: "Visa", status: "Fraud" },
  ];

  // Prediction API
  app.post('/api/predict', (req, res) => {
    const { amount, time, location, cardType } = req.body;
    
    // Machine Learning Mock Logic (Simulating a simple Decision Tree/Random Forest)
    // We analyze patterns like high amount, odd hours, and risk-prone locations.
    let fraudProbability = 0;

    // Feature 1: High Amount (Threshold > 5000)
    if (parseFloat(amount) > 5000) fraudProbability += 0.4;
    else if (parseFloat(amount) > 1000) fraudProbability += 0.2;

    // Feature 2: Time of Day (Night transactions between 00:00 and 05:00 are riskier)
    const hour = parseInt(time?.split(':')[0]) || 12;
    if (hour >= 0 && hour <= 5) fraudProbability += 0.3;

    // Feature 3: Location Risk (Simulated blacklisted locations or "Unknown")
    const highRiskLocations = ['Unknown', 'Moscow', 'Lagos', 'Remote'];
    if (highRiskLocations.some(loc => location?.toLowerCase().includes(loc.toLowerCase()))) {
      fraudProbability += 0.4;
    }

    // Feature 4: Card Type weighting (just for simulation)
    if (cardType === 'Amex') fraudProbability += 0.1;

    // Final Decision: If probability > 0.6, it's flagged as Fraud
    // We add a tiny bit of randomness to simulate ML variance
    const noise = Math.random() * 0.1;
    const finalScore = fraudProbability + noise;
    
    const isFraud = finalScore > 0.6;
    const result = {
      prediction: isFraud ? "Fraud" : "Safe",
      confidence: Math.round(Math.min(finalScore * 100, 99)),
      explanation: isFraud 
        ? "High-risk patterns detected: Unusual transaction amount combined with high-risk location and timeframe."
        : "Transaction patterns align with standard consumer behavior."
    };

    // Simulate network delay
    setTimeout(() => {
      res.json(result);
    }, 1500);
  });

  // Mock Auth
  app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;
    // Simple mock logic
    if (email && password) {
      res.json({ token: 'mock-jwt-token', user: { name: 'Admin User', email } });
    } else {
      res.status(400).json({ error: 'Missing credentials' });
    }
  });

  // Get Transaction History
  app.get('/api/transactions', (req, res) => {
    res.json(transactions);
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
