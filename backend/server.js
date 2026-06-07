import express from 'express';
import cors from 'cors';
import servicesRouter from './routes/services.js';
import bookingsRouter from './routes/bookings.js';
import openingHoursRouter from './routes/openingHours.js';

const app = express();
const PORT = process.env.PORT || 3001;

// --- Middleware ---
// CORS — allow the Vite dev server and production frontend
app.use(cors({
  origin: true, // Allow any origin in development
  methods: ['GET', 'POST', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type'],
}));

app.use(express.json());

// --- Request logging ---
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`${req.method} ${req.originalUrl} → ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// --- Routes ---
app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Frisör Miramar API is running', timestamp: new Date().toISOString() });
});

app.use('/api/services', servicesRouter);
app.use('/api/bookings', bookingsRouter);
app.use('/api/opening-hours', openingHoursRouter);

// --- 404 handler ---
app.use((req, res) => {
  res.status(404).json({ success: false, error: 'Endpoint not found' });
});

// --- Error handler ---
app.use((err, req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, error: 'Internal server error' });
});

// --- Start server ---
if (process.env.NODE_ENV !== 'production' || !process.env.VERCEL) {
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`✂ Frisör Miramar API listening on http://0.0.0.0:${PORT}`);
    console.log(`   Health check: http://0.0.0.0:${PORT}/api/health`);
    console.log(`   Services:     http://0.0.0.0:${PORT}/api/services`);
    console.log(`   Hours:        http://0.0.0.0:${PORT}/api/opening-hours`);
  });
}

export default app;
