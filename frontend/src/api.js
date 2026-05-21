import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:3001'
});

export const getDevelopers = () => api.get('/developers').then(res => res.data);
export const getMetrics = (developerId) => api.get(`/metrics/${developerId}`).then(res => res.data);
export const getInsights = (developerId) => api.get(`/insights/${developerId}`).then(res => res.data);
