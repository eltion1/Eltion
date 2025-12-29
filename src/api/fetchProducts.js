import axios from "axios";

const BASE = "http://localhost:3000"; // Në telefon përdor http://<PC_IP>:3000

export const getProducts = async () => {
  const res = await axios.get(`${BASE}/products`);
  return res.data;
};

export const getProductsByCategory = async (cat) => {
  const res = await axios.get(`${BASE}/products?category=${cat}`);
  return res.data;
};

export const getProductById = async (id) => {
  const res = await axios.get(`${BASE}/products/${id}`);
  return res.data;
};
