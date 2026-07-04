import Contact from '../models/Contact.js';
import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

export const submitContact = async (req, res) => {
  try {
    const { name, phone, email, occasion, message } = req.body;

    const newContact = new Contact({ name, phone, email, occasion, message });
    await newContact.save();

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: `New inquiry from ${name}`,
      text: `
        Name: ${name}
        Phone: ${phone}
        Email: ${email}
        Occasion: ${occasion || 'Not specified'}
        Message: ${message}
      `,
    };
    await transporter.sendMail(mailOptions);

    res.status(201).json({ success: true, message: 'Message sent successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};