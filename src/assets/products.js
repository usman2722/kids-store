// Centralized mock product catalog
// Extend or replace with API integration later
export const products = [
  {
    id: 1,
    name: "Rainbow Princess Dress",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0c29e4e8e3b?w=400&h=400&fit=crop&crop=center",
    category: "girls",
    isNew: true,
    sizes: ["2T", "3T", "4T"],
    colors: ["pink", "rainbow"],
    rating: 4.6,
    brand: "LittleThreads"
  },
  {
    id: 2,
    name: "Adventure Explorer Set",
    price: 34.99,
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=400&fit=crop&crop=center",
    category: "boys",
    isNew: false,
    sizes: ["XS", "S", "M"],
    colors: ["green", "khaki"],
    rating: 4.3,
    brand: "PlayCo"
  },
  {
    id: 3,
    name: "Cute Bunny Onesie",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1583743814966-8936f37f2e0b?w=400&h=400&fit=crop&crop=center",
    category: "unisex",
    isNew: true,
    sizes: ["NB", "3M", "6M"],
    colors: ["white", "beige"],
    rating: 4.8,
    brand: "Snuggle"
  },
  {
    id: 4,
    name: "Superhero Cape Set",
    price: 39.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center",
    category: "boys",
    isNew: false,
    sizes: ["S", "M", "L"],
    colors: ["red", "blue"],
    rating: 4.5,
    brand: "HeroKid"
  },
  {
    id: 5,
    name: "Sparkle Tutu Outfit",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop&crop=center",
    category: "girls",
    isNew: true,
    sizes: ["2T", "3T", "4T"],
    colors: ["pink", "purple"],
    rating: 4.7,
    brand: "LittleThreads"
  },
  {
    id: 6,
    name: "Cozy Bear Hoodie",
    price: 32.99,
    image: "https://images.unsplash.com/photo-1594736797933-d0c29e4e8e3b?w=400&h=400&fit=crop&crop=center",
    category: "unisex",
    isNew: false,
    sizes: ["S", "M", "L"],
    colors: ["brown", "cream"],
    rating: 4.2,
    brand: "Snuggle"
  }
]

export const categories = [
  { key: "all", label: "All" },
  { key: "boys", label: "Boys" },
  { key: "girls", label: "Girls" },
  { key: "unisex", label: "Unisex" },
  { key: "new", label: "New Arrivals" }
]
