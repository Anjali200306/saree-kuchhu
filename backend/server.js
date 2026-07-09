import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import apiRoutes from './routes/api.js';

dotenv.config();
connectDB();

const app = express();

// ----- CORS configuration -----
const allowedOrigins = [
  'http://localhost:3000',
  'http://localhost:5173',
  process.env.CLIENT_URL,
].filter(Boolean);

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
}));

app.use(express.json());

// ----- Root route (prevents "Cannot GET /") -----
app.get('/', (req, res) => {
  res.json({
    message: 'Saree Kuchhu API is running 🧵',
    version: '1.0.0',
    endpoints: {
      testimonials: '/api/testimonials',
      stats: '/api/stats/:key',
      contact: '/api/contact',
    },
  });
});

// ----- Health check (used by Render) -----
app.get('/health', (req, res) => {
  res.status(200).send('OK');
});

// ----- API routes -----
app.use('/api', apiRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));