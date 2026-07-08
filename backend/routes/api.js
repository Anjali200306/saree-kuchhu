import express from 'express';
import { submitContact } from '../controllers/contactController.js';
import { getTestimonials, createTestimonial } from '../controllers/testimonialController.js';
import { getStat, incrementStat } from '../controllers/statsController.js';

const router = express.Router();

// Contact
router.post('/contact', submitContact);

// Testimonials
router.get('/testimonials', getTestimonials);
router.post('/testimonials', createTestimonial); // admin only later

// Stats
router.get('/stats/:key', getStat);
router.post('/stats/:key/increment', incrementStat); // protected later

export default router;