import sareeImg from "@/assets/product-saree-1.jpg";
import salwarImg from "@/assets/product-salwar-1.jpg";
import kurtiImg from "@/assets/product-kurti-1.jpg";
import lehengaImg from "@/assets/product-lehenga-1.jpg";
import gownImg from "@/assets/product-gown-1.jpg";
import cottonImg from "@/assets/product-cotton-1.jpg";
import halfsareeImg from "@/assets/product-halfsaree-1.jpg";
import indoWesternImg from "@/assets/product-indowestern-1.jpg";
import sequinsImg from "@/assets/collection-sequins.jpg";
import templeImg from "@/assets/collection-temple.jpg";
import receptionImg from "@/assets/collection-reception.jpg";
import bridalImg from "@/assets/bridal-banner.jpg";
import realLook1 from "@/assets/reallook-1.jpg";
import realLook4 from "@/assets/reallook-4.jpg";

export type ProductCategory =
  | "Kanchipuram Sarees"
  | "Cotton Sarees"
  | "Bridal Sarees"
  | "Designer Salwars"
  | "Party Wear Gowns"
  | "Kurti Collections"
  | "Half Sarees"
  | "Indo-Western Wear"
  | "Lehengas";

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  image: string;
  colors: string[];
  rating: number;
  reviews: number;
  badge?: "New" | "Sale" | "Bestseller";
  description: string;
};

export const products: Product[] = [
  {
    id: "p1",
    name: "Meenakshi Kanchipuram Silk",
    category: "Kanchipuram Sarees",
    price: 18999,
    originalPrice: 24999,
    image: sareeImg,
    colors: ["#2a6f3e", "#8a1c2c", "#1f3d6e"],
    rating: 4.9,
    reviews: 214,
    badge: "Bestseller",
    description: "Pure mulberry silk with hand-woven green zari temple border.",
  },
  {
    id: "p2",
    name: "Rose Quartz Designer Salwar",
    category: "Designer Salwars",
    price: 6499,
    originalPrice: 8999,
    image: salwarImg,
    colors: ["#f1c7c1", "#c98b8b", "#7d4f5c"],
    rating: 4.8,
    reviews: 132,
    badge: "New",
    description: "Georgette flow with rose-green dori embroidery and net dupatta.",
  },
  {
    id: "p3",
    name: "Maroon Heritage Kurti",
    category: "Kurti Collections",
    price: 2499,
    originalPrice: 3499,
    image: kurtiImg,
    colors: ["#7a1a2e", "#1c3a25", "#1f2235"],
    rating: 4.7,
    reviews: 89,
    description: "Rayon kurti with intricate antique green print yoke detail.",
  },
  {
    id: "p4",
    name: "Ivory Pearl Bridal Lehenga",
    category: "Lehengas",
    price: 48500,
    originalPrice: 62000,
    image: lehengaImg,
    colors: ["#efe6d2", "#cba37b", "#7e5b3a"],
    rating: 5.0,
    reviews: 76,
    badge: "Bestseller",
    description: "Pearl and zardosi work on raw silk — wedding heirloom.",
  },
  {
    id: "p5",
    name: "Aurelia Rose-green Gown",
    category: "Party Wear Gowns",
    price: 12500,
    originalPrice: 15999,
    image: gownImg,
    colors: ["#d8a89a", "#9d5b6b", "#3b1f2b"],
    rating: 4.8,
    reviews: 158,
    badge: "Sale",
    description: "Net flare gown with sequin gradient — evening occasion ready.",
  },
  {
    id: "p6",
    name: "Chettinad Cotton Drape",
    category: "Cotton Sarees",
    price: 1899,
    originalPrice: 2499,
    image: cottonImg,
    colors: ["#f8efd8", "#c43b2c", "#386a3a"],
    rating: 4.6,
    reviews: 412,
    description: "Hand-loom Chettinad cotton in cream with red contrast border.",
  },
  {
    id: "p7",
    name: "Pavadai Pink Half Saree",
    category: "Half Sarees",
    price: 7990,
    originalPrice: 10500,
    image: halfsareeImg,
    colors: ["#e84a8d", "#c2185b", "#7b1f3a"],
    rating: 4.9,
    reviews: 67,
    badge: "New",
    description: "Traditional Tamil Nadu pattu pavadai with antique zari pallu.",
  },
  {
    id: "p8",
    name: "Emerald Cape Indo-Western",
    category: "Indo-Western Wear",
    price: 9499,
    originalPrice: 12500,
    image: indoWesternImg,
    colors: ["#1f5b3a", "#1f1f1f", "#a48a3c"],
    rating: 4.7,
    reviews: 54,
    description: "Crepe cape with palazzo set — modern silhouette, classic tones.",
  },
  {
    id: "p9",
    name: "Midnight Sequins Saree Gown",
    category: "Party Wear Gowns",
    price: 16999,
    originalPrice: 21500,
    image: sequinsImg,
    colors: ["#1f253e", "#0b0e1f", "#7e7b5b"],
    rating: 4.8,
    reviews: 41,
    badge: "New",
    description: "Pre-stitched saree gown with silver tonal sequin scallop.",
  },
  {
    id: "p10",
    name: "Royal Purple Temple Silk",
    category: "Kanchipuram Sarees",
    price: 22500,
    image: templeImg,
    colors: ["#5a1a5d", "#7a1a2e", "#1c3a25"],
    rating: 4.9,
    reviews: 38,
    description: "Temple-motif Kanchipuram with broad green mayil chakram pallu.",
  },
  {
    id: "p11",
    name: "Blush Pink Reception Lehenga",
    category: "Lehengas",
    price: 28999,
    originalPrice: 36500,
    image: receptionImg,
    colors: ["#f4c7d6", "#d8a5b8", "#6c3a4f"],
    rating: 4.9,
    reviews: 29,
    badge: "Sale",
    description: "Soft net lehenga with pearl jaal — reception ready elegance.",
  },
  {
    id: "p12",
    name: "Sindoor Red Bridal Saree",
    category: "Bridal Sarees",
    price: 34999,
    originalPrice: 44999,
    image: bridalImg,
    colors: ["#a01b2a", "#7a1a2e", "#3b0a14"],
    rating: 5.0,
    reviews: 91,
    badge: "Bestseller",
    description: "Heirloom bridal saree, hand-zari pallu with kalka borders.",
  },
  {
    id: "p13",
    name: "Magenta Banarasi Drape",
    category: "Bridal Sarees",
    price: 19999,
    image: realLook1,
    colors: ["#c2185b", "#7b1fa2", "#1b5e20"],
    rating: 4.8,
    reviews: 53,
    description: "Authentic Banarasi silk with hand-woven kadhwa motifs.",
  },
  {
    id: "p14",
    name: "Emerald Cascade Silk",
    category: "Kanchipuram Sarees",
    price: 14999,
    originalPrice: 19999,
    image: realLook4,
    colors: ["#1b6e3c", "#a18a3c", "#7a1a2e"],
    rating: 4.7,
    reviews: 102,
    badge: "Sale",
    description: "Lightweight silk with green contrast border — festive favourite.",
  },
];

export const formatINR = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(value);
