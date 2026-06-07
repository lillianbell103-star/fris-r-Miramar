import { Router } from 'express';
import { query } from '../config/db.js';

const router = Router();

/**
 * GET /api/services
 * Returns all active salon services
 */
router.get('/', async (req, res) => {
  try {
    const services = await query(
      "SELECT id, title, subtitle, description, price, category, icon, duration_min FROM services WHERE is_active = 1 ORDER BY category"
    );
    res.json({ success: true, data: services });
  } catch (err) {
    console.error('Error fetching services:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch services' });
  }
});

/**
 * GET /api/services/:id
 * Returns a single service by ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const services = await query(
      `SELECT id, title, subtitle, description, price, category, icon, duration_min FROM services WHERE id = '${id.replace(/'/g, "''")}' AND is_active = 1`
    );
    
    if (services.length === 0) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }
    
    res.json({ success: true, data: services[0] });
  } catch (err) {
    console.error('Error fetching service:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch service' });
  }
});

export default router;