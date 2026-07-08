import axios from 'axios';

const API = axios.create({ baseURL: '/api' });

export const fetchTestimonials = () => API.get('/testimonials');
export const fetchStat = (key) => API.get(`/stats/${key}`);
export const incrementStat = (key) => API.post(`/stats/${key}/increment`);