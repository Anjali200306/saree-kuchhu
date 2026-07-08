import Testimonial from '../models/Testimonial.js';

// Get all published testimonials (ordered by newest first)
export const getTestimonials = async (req, res) => {
  try {
    const testimonials = await Testimonial.find({ isPublished: true })
      .sort({ createdAt: -1 })
      .limit(6); // or any limit
    res.json(testimonials);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Create a new testimonial (admin only – you can add auth later)
export const createTestimonial = async (req, res) => {
  try {
    const { name, text, rating, initials } = req.body;
    const testimonial = new Testimonial({ name, text, rating, initials });
    await testimonial.save();
    res.status(201).json(testimonial);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
};