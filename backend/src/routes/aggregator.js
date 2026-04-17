const express = require('express');
const router = express.Router();
const aggregatorService = require('../services/aggregatorService');

/**
 * POST /api/v1/aggregate
 * Body: { calls: [{ contractId, function, args }] }
 * Execute multiple contract calls in one transaction
 */
router.post('/', async (req, res, next) => {
  try {
    const { calls } = req.body;
    if (!Array.isArray(calls) || calls.length === 0) {
      return res.status(400).json({ error: '`calls` must be a non-empty array' });
    }
    const result = await aggregatorService.aggregate(calls);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/v1/aggregate/batch
 * Body: { operations: [{ contractId, function, args }] }
 * Batch multiple operations into one transaction
 */
router.post('/batch', async (req, res, next) => {
  try {
    const { operations } = req.body;
    if (!Array.isArray(operations) || operations.length === 0) {
      return res.status(400).json({ error: '`operations` must be a non-empty array' });
    }
    const result = await aggregatorService.batch(operations);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
