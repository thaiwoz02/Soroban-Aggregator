const express = require('express');
const router = express.Router();
const routerService = require('../services/routerService');

/**
 * POST /api/v1/route/best
 * Body: { tokenIn, tokenOut, amount }
 * Find the best route for a token swap
 */
router.post('/best', async (req, res, next) => {
  try {
    const { tokenIn, tokenOut, amount } = req.body;
    if (!tokenIn || !tokenOut || !amount) {
      return res.status(400).json({ error: 'tokenIn, tokenOut, and amount are required' });
    }
    const result = await routerService.findBestRoute(tokenIn, tokenOut, amount);
    res.json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
