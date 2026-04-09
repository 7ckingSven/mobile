import axios from 'axios';

// Change this to your Flask URL
// For emulator use 10.0.2.2 instead of localhost
const BASE_URL = 'http://10.0.2.2:5000/api';

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export default api;