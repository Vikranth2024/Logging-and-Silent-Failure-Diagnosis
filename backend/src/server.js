import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
// Example implementation routes
import productRoutes from './routes/productRoutes.js';

dotenv.config();

const app = express();

// Solution: Dynamic CORS array correctly pulling the allowed URL from the Render/production environment
app.use(cors({
  origin: [
    'http://localhost:5173',                         // local dev
    process.env.FRONTEND_URL,                        // production (set in Render env)
  ].filter(Boolean),
  credentials: true
}));

app.use(express.json());

// Main Routes
app.use('/api/products', productRoutes);

const PORT = process.env.PORT || 5000;

if (process.env.NODE_ENV !== 'test') {
  app.listen(PORT, () => console.log(`Backend securely running on port ${PORT}`));
}

export default app;
