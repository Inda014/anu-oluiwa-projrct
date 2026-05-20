export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  tags: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: "p1",
    name: "Organic Bamboo Onesie",
    description: "Ultra-soft bamboo onesie for sensitive skin.",
    price: 25,
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&q=80&w=300",
    category: "Baby Fashion",
    rating: 5,
    tags: ["organic", "bamboo", "soft", "newborn"]
  },
  {
    id: "p2",
    name: "Smart Baby Monitor 2.0",
    description: "AI-powered baby monitor with sleep tracking.",
    price: 199,
    image: "https://images.unsplash.com/photo-1555212687-19fb492a83b9?auto=format&fit=crop&q=80&w=300",
    category: "Tech",
    rating: 4,
    tags: ["tech", "monitor", "safety", "ai"]
  },
  {
    id: "p3",
    name: "Maternity Support Pillow",
    description: "C-shaped pillow for comfortable pregnancy sleep.",
    price: 45,
    image: "https://images.unsplash.com/photo-1515488764276-beab7607c1e6?auto=format&fit=crop&q=80&w=300",
    category: "Maternity",
    rating: 5,
    tags: ["maternity", "comfort", "sleep", "pregnancy"]
  },
  {
    id: "p4",
    name: "Educational Shape Sorter",
    description: "Wooden toy for cognitive development.",
    price: 30,
    image: "https://images.unsplash.com/photo-1596464716127-f2a82984de30?auto=format&fit=crop&q=80&w=300",
    category: "Toys",
    rating: 5,
    tags: ["toys", "wooden", "educational", "toddler"]
  },
  {
    id: "p5",
    name: "Baby Feeding Set",
    description: "BPA-free silicone feeding set.",
    price: 20,
    image: "https://images.unsplash.com/photo-1544126592-807daf21565c?auto=format&fit=crop&q=80&w=300",
    category: "Feeding",
    rating: 4,
    tags: ["feeding", "silicone", "bpa-free", "essential"]
  },
  {
    id: "p6",
    name: "Stretchy Swaddle Blanket",
    description: "Soft breathable swaddle for better sleep.",
    price: 18,
    image: "https://images.unsplash.com/photo-1498661694025-07212a630a75?auto=format&fit=crop&q=80&w=300",
    category: "Baby Care",
    rating: 5,
    tags: ["swaddle", "sleep", "baby-care", "cotton"]
  },
  {
    id: "p7",
    name: "Stretch Mark Cream",
    description: "Natural formula to prevent stretch marks.",
    price: 35,
    image: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&q=80&w=300",
    category: "Pregnancy Care",
    rating: 5,
    tags: ["pregnancy", "skin-care", "natural", "stretch-marks"]
  },
  {
    id: "p8",
    name: "Balance Bike for Kids",
    description: "Lightweight bike for kids aged 2-5.",
    price: 85,
    image: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?auto=format&fit=crop&q=80&w=300",
    category: "Kids Fashion",
    rating: 5,
    tags: ["kids", "outdoor", "bike", "active"]
  }
];
