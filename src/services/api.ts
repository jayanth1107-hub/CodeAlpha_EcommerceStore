import axios from "axios";
import { Product, User, Order, ShippingAddress } from "../types";

const API = axios.create({
  baseURL: "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Auto-attach authorization token if it exists in local storage
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("codealpha_token");
  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API endpoints
export const authService = {
  register: async (userData: any) => {
    const response = await API.post("/auth/register", userData);
    return response.data;
  },
  login: async (credentials: any) => {
    const response = await API.post("/auth/login", credentials);
    return response.data;
  },
  getProfile: async () => {
    const response = await API.get<User>("/auth/profile");
    return response.data;
  },
};

export const productService = {
  getProducts: async (params?: { category?: string; search?: string; sort?: string }) => {
    const response = await API.get<Product[]>("/products", { params });
    return response.data;
  },
  getProductById: async (id: string) => {
    const response = await API.get<Product>(`/products/${id}`);
    return response.data;
  },
  createProduct: async (productData: Omit<Product, "id">) => {
    const response = await API.post("/products", productData);
    return response.data;
  },
  updateProduct: async (id: string, productData: Partial<Product>) => {
    const response = await API.put(`/products/${id}`, productData);
    return response.data;
  },
  deleteProduct: async (id: string) => {
    const response = await API.delete(`/products/${id}`);
    return response.data;
  },
};

export const orderService = {
  createOrder: async (orderData: {
    items: { productId: string; quantity: number }[];
    shippingAddress: ShippingAddress;
    paymentMethod: string;
  }) => {
    const response = await API.post("/orders", orderData);
    return response.data;
  },
  getMyOrders: async () => {
    const response = await API.get<Order[]>("/orders/my");
    return response.data;
  },
  getAllOrders: async () => {
    const response = await API.get<Order[]>("/orders");
    return response.data;
  },
  updateOrderStatus: async (id: string, status: string) => {
    const response = await API.put(`/orders/${id}/status`, { status });
    return response.data;
  },
};

export const userService = {
  getAllUsers: async () => {
    const response = await API.get<User[]>("/users");
    return response.data;
  },
  getUserById: async (id: string) => {
    const response = await API.get<User>(`/users/${id}`);
    return response.data;
  },
};

export default API;
