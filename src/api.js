// src/api.js
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE || "http://127.0.0.1:5000",
  withCredentials: true
});

// attach token automatically
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function getItems(params = {}) {
  const res = await api.get("/items", { params });
  return res.data;
}

export async function addToCart(itemId) {
  const res = await api.post("/cart", { itemId });
  return res.data;
}

export async function getCart() {
  const res = await api.get("/cart");
  return res.data;
}

export async function removeFromCart(itemId) {
  const res = await api.delete(`/cart/${itemId}`);
  return res.data;
}

export async function login(payload) {
  const res = await api.post("/login", payload);
  return res.data;
}

export async function signup(payload) {
  const res = await api.post("/signup", payload);
  return res.data;
}

export default api;
