const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const morgan = require('morgan');
const rateLimit = require('express-rate-limit');

const aggregatorRoutes = require('./routes/aggregator');
const dataRoutes = require('./routes/data');
const routerRoutes = require('./routes/router');

const app = express();

// Security & middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// Rate limiting
const limiter = rateLimit({ windowMs: 60_000, max: 100 });
app.use('/api', limiter);

// Routes
app.use('/api/v1/aggregate', aggregatorRoutes);
app.use('/api/v1/data', dataRoutes);
app.use('/api/v1/route', routerRoutes);

// Health check
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// 404
app.use((_req, res) => res.status(404).json({ error: 'Not found' }));

// Error handler
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: err.message || 'Internal server error' });
});

module.exports = app;
