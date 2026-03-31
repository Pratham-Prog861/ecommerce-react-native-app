// ================= USER =================
export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  isVerified: boolean;
  createdAt: string;
}

// ================= CATEGORY =================
export interface Category {
  id: string;
  name: string;
  slug: string;
  image?: string;
}

// ================= REVIEW =================
export interface Review {
  id: string;
  user: User;

  rating: number; // 1 - 5
  title?: string;
  comment: string;

  images?: string[];

  createdAt: string;
}

// ================= PRODUCT =================
export interface Product {
  id: string;
  name: string;
  slug: string;

  description: string;
  shortDescription?: string;

  price: number;
  discountPrice?: number;
  currency: string;

  images: string[];
  thumbnail: string;

  category: Category;
  brand?: string;

  stock: number;
  isAvailable: boolean;

  ratings: number;       // average rating
  reviewsCount: number;

  reviews?: Review[];

  tags?: string[];

  specifications?: Record<string, string>;
  // Example: { "RAM": "8GB", "Storage": "128GB" }

  createdAt: string;
  updatedAt: string;
}

// ================= CART =================
export interface CartItem {
  product: Product;
  quantity: number;
}

// ================= ORDER =================
export interface Order {
  id: string;
  user: User;

  items: CartItem[];

  totalAmount: number;

  paymentStatus: "pending" | "paid" | "failed";
  orderStatus: "processing" | "shipped" | "delivered" | "cancelled";

  shippingAddress: string;

  createdAt: string;
}