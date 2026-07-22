import { DBStore } from "../utils/dbStore";

export interface IProduct {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  price: number;
  stock: number;
  rating: number;
  createdAt?: string;
}

const SEED_PRODUCTS: IProduct[] = [
  {
    id: "prod-1",
    title: "Wireless Noise-Canceling Headphones",
    description: "Experience premium sound with our industry-leading active noise-canceling headphones. Engineered with custom drivers and featuring up to 30 hours of battery life, quick charge capabilities, and built-in voice assistants for seamless control.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80",
    price: 199.99,
    stock: 25,
    rating: 4.8,
  },
  {
    id: "prod-2",
    title: "Minimalist Leather Watch",
    description: "A timeless, elegant timepiece designed with a genuine leather strap and a clean, minimalist face. Features scratch-resistant sapphire glass, Japanese quartz movement, and water resistance up to 30 meters.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80",
    price: 129.50,
    stock: 15,
    rating: 4.6,
  },
  {
    id: "prod-3",
    title: "Ergonomic Mechanical Keyboard",
    description: "Boost your productivity and gaming with this premium hot-swappable mechanical keyboard. Crafted with tactile brown switches, a solid aluminum frame, custom PBT keycaps, and customizable RGB backlighting.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80",
    price: 89.99,
    stock: 30,
    rating: 4.7,
  },
  {
    id: "prod-4",
    title: "Waterproof Sports Backpack",
    description: "Designed for the daily commute or weekend adventures, this robust, weather-resistant backpack features a dedicated 15-inch laptop sleeve, ergonomic padded shoulder straps, and modular storage pockets.",
    category: "Bags",
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80",
    price: 59.99,
    stock: 40,
    rating: 4.5,
  },
  {
    id: "prod-5",
    title: "Smart Fitness Band",
    description: "Track your health and activities in real time. Features a crisp AMOLED touch display, 24/7 heart rate monitoring, sleep analysis, blood oxygen tracking, and water resistance up to 50 meters.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=800&auto=format&fit=crop&q=80",
    price: 45.00,
    stock: 50,
    rating: 4.3,
  },
  {
    id: "prod-6",
    title: "Premium Ceramic Coffee Mug",
    description: "Start your morning right with this hand-crafted ceramic coffee mug. Features a beautiful matte glaze finish, double-wall insulation to keep your brew hot, and an ergonomic handle designed for comfort.",
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=800&auto=format&fit=crop&q=80",
    price: 24.99,
    stock: 100,
    rating: 4.9,
  },
  {
    id: "prod-7",
    title: "Portable Bluetooth Speaker",
    description: "Rich sound that travels with you. Equipped with dual passive radiators for deep bass, a fully waterproof IPX7 exterior, and an impressive 18 hours of continuous wireless audio playback.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&auto=format&fit=crop&q=80",
    price: 79.99,
    stock: 20,
    rating: 4.6,
  },
  {
    id: "prod-8",
    title: "Polarized Sunglasses",
    description: "Protect your eyes in style with these classic polarized sunglasses. Features light, shatterproof polycarbonate frames and advanced polarization that blocks 100% of UVA and UVB rays.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800&auto=format&fit=crop&q=80",
    price: 35.00,
    stock: 35,
    rating: 4.4,
  },
  {
    id: "prod-9",
    title: "Double-Walled Water Bottle",
    description: "Eco-friendly hydration. Crafted from premium 18/8 food-grade stainless steel with vacuum insulation that keeps cold drinks ice-cold for up to 24 hours, and hot drinks hot for 12 hours.",
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800&auto=format&fit=crop&q=80",
    price: 29.99,
    stock: 60,
    rating: 4.7,
  },
  {
    id: "prod-10",
    title: "Leather Bi-fold Wallet",
    description: "Exquisitely hand-crafted from top-grain genuine leather. This slim bi-fold wallet has standard credit card slots, a transparent ID window, a spacious cash pocket, and advanced RFID-blocking security.",
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80",
    price: 49.99,
    stock: 18,
    rating: 4.5,
  },
  {
    id: "prod-11",
    title: "Desk Pad Protector (Felt)",
    description: "Transform your workspace with this elegant felt desk pad. Protects your desk from scratches and spills, dampens noise, provides a smooth tracking surface for mouse usage, and adds cozy texture.",
    category: "Office",
    image: "https://images.unsplash.com/photo-1585776245991-cf89dd7fc73a?w=800&auto=format&fit=crop&q=80",
    price: 19.99,
    stock: 80,
    rating: 4.6,
  },
  {
    id: "prod-12",
    title: "USB-C Hub Multiport Adapter",
    description: "Expand your connectivity instantly. Includes a 4K HDMI port, USB 3.0 ports, high-speed SD/TF card readers, and 100W Power Delivery pass-through, encased in a sleek, lightweight aluminum space-gray housing.",
    category: "Electronics",
    image: "https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&auto=format&fit=crop&q=80",
    price: 39.99,
    stock: 45,
    rating: 4.4,
  },
  {
    id: "prod-13",
    title: "Comfort Cotton Hoodie",
    description: "Wrap yourself in casual comfort with this premium fleece-lined hoodie. Made from ultra-soft pre-shrunk cotton-polyester blend, complete with a cozy front pouch pocket and robust double-needle stitching.",
    category: "Apparel",
    image: "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=800&auto=format&fit=crop&q=80",
    price: 54.99,
    stock: 25,
    rating: 4.7,
  },
  {
    id: "prod-14",
    title: "Stainless Steel Kitchen Knife Set",
    description: "A professional-grade 6-piece kitchen knife set. Forged from high-carbon German stainless steel for razor-sharp precision, featuring ergonomic triple-rivet handles and a sleek dark pine block.",
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=800&auto=format&fit=crop&q=80",
    price: 149.99,
    stock: 12,
    rating: 4.8,
  },
  {
    id: "prod-15",
    title: "Organic Scented Candle",
    description: "Create a serene atmosphere with this hand-poured 100% soy wax candle. Infused with natural French lavender and vanilla essential oils, complete with a clean-burning, eco-friendly wooden wick.",
    category: "Home & Kitchen",
    image: "https://images.unsplash.com/photo-1603006905003-be475563bc59?w=800&auto=format&fit=crop&q=80",
    price: 15.99,
    stock: 90,
    rating: 4.5,
  },
];

export const ProductStore = new DBStore<IProduct>("products", SEED_PRODUCTS);
