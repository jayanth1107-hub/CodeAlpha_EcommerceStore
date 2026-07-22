import { DBStore } from "../utils/dbStore";

export interface IOrderItem {
  productId: string;
  title: string;
  price: number;
  quantity: number;
  image: string;
}

export interface IShippingAddress {
  fullName: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

export interface IOrder {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: IOrderItem[];
  totalPrice: number;
  shippingAddress: IShippingAddress;
  paymentMethod: string;
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled";
  createdAt?: string;
}

const SEED_ORDERS: IOrder[] = [
  {
    id: "order-1",
    userId: "user-2",
    userName: "John Doe",
    userEmail: "john@example.com",
    items: [
      {
        productId: "prod-1",
        title: "Wireless Noise-Canceling Headphones",
        price: 199.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
      },
      {
        productId: "prod-15",
        title: "Organic Scented Candle",
        price: 15.99,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80",
      },
    ],
    totalPrice: 215.98,
    shippingAddress: {
      fullName: "John Doe",
      phone: "555-0199",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      pincode: "10001",
    },
    paymentMethod: "Credit Card",
    status: "delivered",
    createdAt: "2026-07-01T10:00:00.000Z",
  },
  {
    id: "order-2",
    userId: "user-2",
    userName: "John Doe",
    userEmail: "john@example.com",
    items: [
      {
        productId: "prod-2",
        title: "Minimalist Leather Watch",
        price: 129.50,
        quantity: 1,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
      },
    ],
    totalPrice: 129.50,
    shippingAddress: {
      fullName: "John Doe",
      phone: "555-0199",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      pincode: "10001",
    },
    paymentMethod: "PayPal",
    status: "processing",
    createdAt: "2026-07-08T15:30:00.000Z",
  },
];

export const OrderStore = new DBStore<IOrder>("orders", SEED_ORDERS);
