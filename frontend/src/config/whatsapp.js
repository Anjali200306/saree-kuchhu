// src/config/whatsapp.js
export const WHATSAPP_NUMBER = '918600558578'; // no +, no spaces

export const WHATSAPP_MESSAGES = {
  general: 'Hello! I\'d like to know more about your beautiful saree kuchhu designs.',
  custom: 'Hi, I have a saree picture to share for a custom kuchhu design.',
  floating: 'Hello! I\'m interested in your saree kuchhu collection.',
};

export const getWhatsAppLink = (message) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};