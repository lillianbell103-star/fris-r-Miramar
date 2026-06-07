import { Router } from 'express';
import { query } from '../config/db.js';

const router = Router();

/**
 * GET /api/opening-hours
 * Returns the salon's weekly opening hours
 */
router.get('/', async (req, res) => {
  try {
    const hours = await query(
      "SELECT day_of_week, day_name, open_time, close_time, is_closed FROM opening_hours ORDER BY day_of_week"
    );
    
    res.json({ success: true, data: hours });
  } catch (err) {
    console.error('Error fetching opening hours:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch opening hours' });
  }
});

export default router;