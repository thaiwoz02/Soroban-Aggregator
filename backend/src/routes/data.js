const express = require('express');
const router = express.Router();
const dataService = require('../services/dataService');

/**
 * POST /api/v1/data/fetch
 * Body: { sources: [{ contractId, function, args }] }
 * Fetch and unify data from multiple contracts
 */
router.post('/fetch', async (req, res, next) => {
  try {
    const { sources } = req.body;
    if (!Array.isArray(sources) || sources.length === 0) {
      return res.status(400).json({ error: '`sources` must be a non-empty array' });
    }
    const result = await dataService.fetchMultiple(sources);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/v1/data/contract/:contractId
 * Fetch state/data from a single contract
 */
router.get('/contract/:contractId', async (req, res, next) => {
  try {
    const { contractId } = req.params;
    const { fn, args } = req.query;
    const result = await dataService.fetchOne(contractId, fn, args ? JSON.parse(args) : []);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
