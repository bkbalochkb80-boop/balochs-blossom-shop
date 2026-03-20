export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  description: string;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export const categories = [
  "All",
  "Clothing",
  "Accessories",
  "Footwear",
  "Home & Living",
] as const;

export type Category = (typeof categories)[number];

export const products: Product[] = [
  {
    id: "1",
    name: "Handwoven Wool Scarf",
    price: 68,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&h=700&fit=crop",
    description: "Luxuriously soft handwoven wool scarf in muted earth tones.",
    rating: 4.8,
    reviews: 124,
  },
  {
    id: "2",
    name: "Linen Relaxed Shirt",
    price: 95,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=700&fit=crop",
    description: "Breathable linen shirt with a relaxed, effortless fit.",
    rating: 4.6,
    reviews: 89,
  },
  {
    id: "3",
    name: "Ceramic Pour-Over Set",
    price: 54,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600&h=700&fit=crop",
    description: "Artisan ceramic pour-over coffee set for the morning ritual.",
    rating: 4.9,
    reviews: 203,
  },
  {
    id: "4",
    name: "Leather Crossbody Bag",
    price: 142,
    category: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=700&fit=crop",
    description: "Full-grain leather crossbody bag with antique brass hardware.",
    rating: 4.7,
    reviews: 67,
  },
  {
    id: "5",
    name: "Canvas Sneakers",
    price: 78,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&h=700&fit=crop",
    description: "Classic canvas sneakers with natural rubber sole.",
    rating: 4.5,
    reviews: 156,
  },
  {
    id: "6",
    name: "Organic Cotton Tee",
    price: 42,
    category: "Clothing",
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=700&fit=crop",
    description: "Heavyweight organic cotton tee in a boxy silhouette.",
    rating: 4.4,
    reviews: 312,
  },
  {
    id: "7",
    name: "Soy Wax Candle Trio",
    price: 36,
    category: "Home & Living",
    image: "https://images.unsplash.com/photo-1602028915047-37269d1a73f7?w=600&h=700&fit=crop",
    description: "Hand-poured soy wax candles in cedar, sage, and amber.",
    rating: 4.8,
    reviews: 178,
  },
  {
    id: "8",
    name: "Suede Chelsea Boots",
    price: 189,
    category: "Footwear",
    image: "https://images.unsplash.com/photo-1638247025967-b4e38f787b76?w=600&h=700&fit=crop",
    description: "Premium suede Chelsea boots with crepe sole.",
    rating: 4.7,
    reviews: 91,
  },
];
