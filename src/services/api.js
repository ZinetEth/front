// services/api.js
import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://127.0.0.1:8000/', // Change this to your Django API
  timeout: 5000,
});
//http://127.0.0.1:8000/
