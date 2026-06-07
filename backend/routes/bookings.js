import { Router } from 'express';
import { query, execute } from '../config/db.js';

const router = Router();

/**
 * Helper: validate email format
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Helper: validate time format HH:MM
 */
function isValidTime(time) {
  return /^([01]\d|2[0-3]):[0-5]\d$/.test(time);
}

/**
 * Helper: validate date format YYYY-MM-DD
 */
function isValidDate(date) {
  return /^\d{4}-\d{2}-\d{2}$/.test(date);
}

/**
 * GET /api/bookings/available-times?date=YYYY-MM-DD&service_id=svc-xxx
 * Returns available time slots for a given date and service
 */
router.get('/available-times', async (req, res) => {
  try {
    const { date, service_id } = req.query;

    if (!date || !service_id) {
      return res.status(400).json({
        success: false,
        error: 'Date and service_id are required'
      });
    }

    if (!isValidDate(date)) {
      return res.status(400).json({
        success: false,
        error: 'Invalid date format. Use YYYY-MM-DD'
      });
    }

    // Get the day of week (0=Monday, 6=Sunday)
    const dateObj = new Date(date + 'T12:00:00');
    const dayOfWeek = dateObj.getDay(); // 0=Sun, 1=Mon... We store 0=Mon, 6=Sun
    const ourDayOfWeek = dayOfWeek === 0 ? 6 : dayOfWeek - 1;

    // Get service duration
    const services = await query(
      `SELECT duration_min FROM services WHERE id = '${service_id.replace(/'/g, "''")}' AND is_active = 1`
    );

    if (services.length === 0) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }

    const durationMin = services[0].duration_min;

    // Get opening hours for this day
    const hours = await query(
      `SELECT open_time, close_time, is_closed FROM opening_hours WHERE day_of_week = ${ourDayOfWeek}`
    );

    if (hours.length === 0 || hours[0].is_closed) {
      return res.json({ success: true, data: [], message: 'Salon is closed on this day' });
    }

    const { open_time: openTime, close_time: closeTime } = hours[0];

    // Get existing bookings for this date
    const existingBookings = await query(
      `SELECT booking_time, service_id FROM bookings 
       WHERE booking_date = '${date.replace(/'/g, "''")}' 
       AND status = 'confirmed'`
    );

    // Generate time slots in 30-min intervals
    const slots = [];
    const [openHour, openMin] = openTime.split(':').map(Number);
    const [closeHour, closeMin] = closeTime.split(':').map(Number);
    
    const openMinutes = openHour * 60 + openMin;
    const closeMinutes = closeHour * 60 + closeMin;

    for (let start = openMinutes; start + durationMin <= closeMinutes; start += 30) {
      const hour = String(Math.floor(start / 60)).padStart(2, '0');
      const min = String(start % 60).padStart(2, '0');
      const timeStr = `${hour}:${min}`;

      // Check if this slot conflicts with existing bookings
      const slotEnd = start + durationMin;
      const conflicts = [];

      for (const b of existingBookings) {
        const [bHour, bMin] = b.booking_time.split(':').map(Number);
        const bStart = bHour * 60 + bMin;
        
        // Get the booked service's duration
        const bookedServices = await query(
          `SELECT duration_min FROM services WHERE id = '${b.service_id.replace(/'/g, "''")}'`
        );
        const bDuration = bookedServices.length > 0 ? bookedServices[0].duration_min : 60;
        const bEnd = bStart + bDuration;

        // Check overlap
        if (start < bEnd && slotEnd > bStart) {
          conflicts.push(b);
        }
      }

      if (conflicts.length === 0) {
        slots.push(timeStr);
      }
    }

    res.json({ success: true, data: slots });
  } catch (err) {
    console.error('Error fetching available times:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch available times' });
  }
});

/**
 * POST /api/bookings
 * Creates a new booking
 * Body: { service_id, customer_name, customer_email, customer_phone, booking_date, booking_time, notes }
 */
router.post('/', async (req, res) => {
  try {
    const { service_id, customer_name, customer_email, customer_phone, booking_date, booking_time, notes } = req.body;

    // Validate required fields
    const errors = [];
    if (!service_id) errors.push('service_id is required');
    if (!customer_name || customer_name.trim().length < 2) errors.push('customer_name is required (min 2 chars)');
    if (!customer_email || !isValidEmail(customer_email)) errors.push('Valid customer_email is required');
    if (!booking_date || !isValidDate(booking_date)) errors.push('Valid booking_date is required (YYYY-MM-DD)');
    if (!booking_time || !isValidTime(booking_time)) errors.push('Valid booking_time is required (HH:MM)');

    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // Verify service exists
    const services = await query(
      `SELECT id, duration_min FROM services WHERE id = '${service_id.replace(/'/g, "''")}' AND is_active = 1`
    );
    if (services.length === 0) {
      return res.status(404).json({ success: false, error: 'Service not found' });
    }

    // Check if time slot is available (double-booking prevention)
    const existingSlots = await query(
      `SELECT booking_time, service_id FROM bookings 
       WHERE booking_date = '${booking_date.replace(/'/g, "''")}' 
       AND booking_time = '${booking_time.replace(/'/g, "''")}'
       AND status = 'confirmed'`
    );

    if (existingSlots.length > 0) {
      return res.status(409).json({ success: false, error: 'This time slot is already booked' });
    }

    // Check opening hours
    const dateObj = new Date(booking_date + 'T12:00:00');
    const dayOfWeek = dateObj.getDay();
    const ourDayOfWeek = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
    
    const hours = await query(
      `SELECT open_time, close_time, is_closed FROM opening_hours WHERE day_of_week = ${ourDayOfWeek}`
    );

    if (hours.length > 0) {
      if (hours[0].is_closed) {
        return res.status(400).json({ success: false, error: 'Salon is closed on this day' });
      }
      if (booking_time < hours[0].open_time || booking_time >= hours[0].close_time) {
        return res.status(400).json({ success: false, error: 'Booking time is outside opening hours' });
      }
    }

    // Create the booking with a UUID
    const { randomUUID } = await import('crypto');
    const id = randomUUID();

    const escapedName = customer_name.replace(/'/g, "''");
    const escapedEmail = customer_email.replace(/'/g, "''");
    const escapedPhone = (customer_phone || '').replace(/'/g, "''");
    const escapedNotes = (notes || '').replace(/'/g, "''");

    await execute(
      `INSERT INTO bookings (id, service_id, customer_name, customer_email, customer_phone, booking_date, booking_time, notes, status)
       VALUES ('${id}', '${service_id}', '${escapedName}', '${escapedEmail}', '${escapedPhone}', '${booking_date}', '${booking_time}', '${escapedNotes}', 'confirmed')`
    );

    // Fetch the created booking
    const newBooking = await query(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.customer_name, b.customer_email, b.customer_phone, b.notes,
              s.title as service_title, s.price as service_price
       FROM bookings b
       LEFT JOIN services s ON b.service_id = s.id
       WHERE b.id = '${id}'`
    );

    res.status(201).json({ 
      success: true, 
      data: newBooking[0],
      message: 'Booking confirmed successfully'
    });
  } catch (err) {
    console.error('Error creating booking:', err.message);
    res.status(500).json({ success: false, error: 'Failed to create booking' });
  }
});

/**
 * GET /api/bookings/:id
 * Returns booking details by confirmation ID
 */
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const bookings = await query(
      `SELECT b.id, b.booking_date, b.booking_time, b.status, b.customer_name, b.customer_email, b.customer_phone, b.notes,
              b.created_at,
              s.title as service_title, s.price as service_price
       FROM bookings b
       LEFT JOIN services s ON b.service_id = s.id
       WHERE b.id = '${id.replace(/'/g, "''")}'`
    );

    if (bookings.length === 0) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }

    res.json({ success: true, data: bookings[0] });
  } catch (err) {
    console.error('Error fetching booking:', err.message);
    res.status(500).json({ success: false, error: 'Failed to fetch booking' });
  }
});

/**
 * DELETE /api/bookings/:id
 * Cancels a booking
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    
    const existing = await query(
      `SELECT id, status FROM bookings WHERE id = '${id.replace(/'/g, "''")}'`
    );

    if (existing.length === 0) {
      return res.status(404).json({ success: false, error: 'Booking not found' });
    }

    if (existing[0].status === 'cancelled') {
      return res.status(400).json({ success: false, error: 'Booking is already cancelled' });
    }

    await execute(
      `UPDATE bookings SET status = 'cancelled', updated_at = datetime('now') WHERE id = '${id.replace(/'/g, "''")}'`
    );

    res.json({ success: true, message: 'Booking cancelled successfully' });
  } catch (err) {
    console.error('Error cancelling booking:', err.message);
    res.status(500).json({ success: false, error: 'Failed to cancel booking' });
  }
});

export default router;