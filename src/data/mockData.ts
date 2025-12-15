import { Restaurant, MenuItem, Order, User, DeliveryStats, RestaurantStats } from '@/types';

// Mock Users
export const mockUsers: User[] = [
  { 
    id: 'client1', 
    name: 'Jean Dupont', 
    email: 'client@demo.com', 
    phone: '0612345678',
    role: 'client' 
  },
  { 
    id: 'restaurant1', 
    name: 'Pierre Martin', 
    email: 'restaurant@demo.com', 
    phone: '0623456789',
    role: 'restaurant',
    restaurantId: '1'
  },
  { 
    id: 'livreur1', 
    name: 'Lucas Bernard', 
    email: 'livreur@demo.com', 
    phone: '0634567890',
    role: 'livreur',
    isAvailable: true,
    vehicleType: 'scooter'
  },
  { 
    id: 'admin1', 
    name: 'Admin', 
    email: 'admin@demo.com', 
    role: 'admin' 
  },
];

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Burger Palace",
    image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=800&q=80",
    cuisine: "Burgers",
    rating: 4.8,
    reviewCount: 324,
    deliveryTime: "15-25 min",
    deliveryFee: 2.99,
    minOrder: 10,
    isOpen: true,
    featured: true,
    promo: "-20%",
    ownerId: "restaurant1",
    address: "12 Rue de la Paix, 75002 Paris",
    phone: "0145678901",
    description: "Les meilleurs burgers artisanaux de Paris",
    location: { lat: 48.8698, lng: 2.3311 }
  },
  {
    id: "2",
    name: "Sushi Master",
    image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    cuisine: "Japonais",
    rating: 4.9,
    reviewCount: 512,
    deliveryTime: "25-35 min",
    deliveryFee: 3.49,
    minOrder: 15,
    isOpen: true,
    featured: true,
    ownerId: "restaurant2",
    address: "45 Avenue des Champs-Élysées, 75008 Paris",
    phone: "0156789012",
    description: "Sushi frais préparés par des maîtres japonais",
    location: { lat: 48.8716, lng: 2.3018 }
  },
  {
    id: "3",
    name: "Pizza Napoli",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=800&q=80",
    cuisine: "Italien",
    rating: 4.7,
    reviewCount: 256,
    deliveryTime: "20-30 min",
    deliveryFee: 1.99,
    minOrder: 12,
    isOpen: true,
    promo: "Livraison gratuite",
    ownerId: "restaurant3",
    address: "78 Rue Montmartre, 75002 Paris",
    phone: "0167890123",
    description: "Pizzas authentiques au feu de bois",
    location: { lat: 48.8684, lng: 2.3444 }
  },
  {
    id: "4",
    name: "Thai Express",
    image: "https://images.unsplash.com/photo-1562565652-a0d8f0c59eb4?w=800&q=80",
    cuisine: "Thaïlandais",
    rating: 4.6,
    reviewCount: 189,
    deliveryTime: "25-40 min",
    deliveryFee: 2.49,
    minOrder: 15,
    isOpen: true,
    ownerId: "restaurant4",
    address: "23 Rue du Temple, 75003 Paris",
    phone: "0178901234",
    description: "Saveurs authentiques de Thaïlande",
    location: { lat: 48.8634, lng: 2.3566 }
  },
  {
    id: "5",
    name: "Le Coq d'Or",
    image: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=800&q=80",
    cuisine: "Français",
    rating: 4.5,
    reviewCount: 145,
    deliveryTime: "30-45 min",
    deliveryFee: 3.99,
    minOrder: 20,
    isOpen: false,
    ownerId: "restaurant5",
    address: "56 Boulevard Saint-Germain, 75005 Paris",
    phone: "0189012345",
    description: "Cuisine française traditionnelle",
    location: { lat: 48.8499, lng: 2.3475 }
  },
  {
    id: "6",
    name: "Tacos Locos",
    image: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=800&q=80",
    cuisine: "Mexicain",
    rating: 4.4,
    reviewCount: 278,
    deliveryTime: "15-25 min",
    deliveryFee: 1.49,
    minOrder: 8,
    isOpen: true,
    promo: "-15%",
    ownerId: "restaurant6",
    address: "89 Rue Oberkampf, 75011 Paris",
    phone: "0190123456",
    description: "Tacos et burritos comme au Mexique",
    location: { lat: 48.8651, lng: 2.3761 }
  },
];

export const menuItems: Record<string, MenuItem[]> = {
  "1": [
    {
      id: "m1",
      name: "Classic Burger",
      description: "Steak haché 150g, cheddar, salade, tomate, oignon, sauce maison",
      price: 9.90,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80",
      category: "Burgers",
      popular: true,
      available: true,
      restaurantId: "1"
    },
    {
      id: "m2",
      name: "Bacon Deluxe",
      description: "Double steak, bacon croustillant, cheddar fondu, pickles, sauce BBQ",
      price: 13.90,
      image: "https://images.unsplash.com/photo-1553979459-d2229ba7433b?w=400&q=80",
      category: "Burgers",
      popular: true,
      available: true,
      restaurantId: "1"
    },
    {
      id: "m3",
      name: "Veggie Burger",
      description: "Galette de légumes, avocat, roquette, tomate séchée, sauce yaourt",
      price: 10.90,
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=400&q=80",
      category: "Burgers",
      vegetarian: true,
      available: true,
      restaurantId: "1"
    },
    {
      id: "m4",
      name: "Spicy Chicken",
      description: "Poulet croustillant épicé, jalapeños, coleslaw, sauce sriracha",
      price: 11.90,
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=400&q=80",
      category: "Burgers",
      spicy: true,
      available: true,
      restaurantId: "1"
    },
    {
      id: "m5",
      name: "Frites Maison",
      description: "Frites fraîches, légèrement salées",
      price: 3.90,
      image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=400&q=80",
      category: "Accompagnements",
      available: true,
      restaurantId: "1"
    },
    {
      id: "m6",
      name: "Onion Rings",
      description: "Oignons panés croustillants",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1639024471283-03518883512d?w=400&q=80",
      category: "Accompagnements",
      available: true,
      restaurantId: "1"
    },
    {
      id: "m7",
      name: "Coca-Cola",
      description: "33cl",
      price: 2.50,
      image: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=400&q=80",
      category: "Boissons",
      available: true,
      restaurantId: "1"
    },
    {
      id: "m8",
      name: "Milkshake Vanille",
      description: "Milkshake crémeux à la vanille",
      price: 4.90,
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=400&q=80",
      category: "Boissons",
      available: false,
      restaurantId: "1"
    }
  ],
  "2": [
    {
      id: "s1",
      name: "Sashimi Mix",
      description: "12 pièces de sashimi variés: saumon, thon, daurade",
      price: 18.90,
      image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80",
      category: "Sashimi",
      popular: true,
      available: true,
      restaurantId: "2"
    },
    {
      id: "s2",
      name: "California Roll",
      description: "8 pièces - Avocat, surimi, concombre, sésame",
      price: 8.90,
      image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&q=80",
      category: "Maki",
      available: true,
      restaurantId: "2"
    },
    {
      id: "s3",
      name: "Dragon Roll",
      description: "8 pièces - Tempura crevette, avocat, sauce anguille",
      price: 14.90,
      image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80",
      category: "Maki",
      popular: true,
      available: true,
      restaurantId: "2"
    },
    {
      id: "s4",
      name: "Edamame",
      description: "Fèves de soja légèrement salées",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1564894809611-1742fc40ed80?w=400&q=80",
      category: "Entrées",
      vegetarian: true,
      available: true,
      restaurantId: "2"
    }
  ]
};

// Mock Orders
export const mockOrders: Order[] = [
  {
    id: "ORD001",
    clientId: "client1",
    clientName: "Jean Dupont",
    clientPhone: "0612345678",
    clientAddress: "25 Rue de Rivoli, 75001 Paris",
    clientLocation: { lat: 48.8566, lng: 2.3522 },
    restaurantId: "1",
    restaurantName: "Burger Palace",
    restaurantAddress: "12 Rue de la Paix, 75002 Paris",
    restaurantLocation: { lat: 48.8698, lng: 2.3311 },
    items: [
      { id: "m1", name: "Classic Burger", quantity: 2, price: 9.90 },
      { id: "m5", name: "Frites Maison", quantity: 2, price: 3.90 }
    ],
    subtotal: 27.60,
    deliveryFee: 2.99,
    total: 30.59,
    status: "preparing",
    livreurId: "livreur1",
    livreurName: "Lucas Bernard",
    livreurPhone: "0634567890",
    createdAt: new Date(Date.now() - 15 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60000).toISOString(),
    estimatedDelivery: "25-35 min"
  },
  {
    id: "ORD002",
    clientId: "client2",
    clientName: "Marie Claire",
    clientPhone: "0698765432",
    clientAddress: "10 Avenue de l'Opéra, 75001 Paris",
    clientLocation: { lat: 48.8677, lng: 2.3333 },
    restaurantId: "1",
    restaurantName: "Burger Palace",
    restaurantAddress: "12 Rue de la Paix, 75002 Paris",
    restaurantLocation: { lat: 48.8698, lng: 2.3311 },
    items: [
      { id: "m2", name: "Bacon Deluxe", quantity: 1, price: 13.90 },
      { id: "m6", name: "Onion Rings", quantity: 1, price: 4.50 },
      { id: "m7", name: "Coca-Cola", quantity: 2, price: 2.50 }
    ],
    subtotal: 23.40,
    deliveryFee: 2.99,
    total: 26.39,
    status: "pending",
    createdAt: new Date(Date.now() - 2 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 60000).toISOString(),
    estimatedDelivery: "30-40 min"
  },
  {
    id: "ORD003",
    clientId: "client1",
    clientName: "Jean Dupont",
    clientPhone: "0612345678",
    clientAddress: "25 Rue de Rivoli, 75001 Paris",
    clientLocation: { lat: 48.8566, lng: 2.3522 },
    restaurantId: "1",
    restaurantName: "Burger Palace",
    restaurantAddress: "12 Rue de la Paix, 75002 Paris",
    restaurantLocation: { lat: 48.8698, lng: 2.3311 },
    items: [
      { id: "m3", name: "Veggie Burger", quantity: 1, price: 10.90 }
    ],
    subtotal: 10.90,
    deliveryFee: 2.99,
    total: 13.89,
    status: "ready",
    livreurId: "livreur1",
    livreurName: "Lucas Bernard",
    livreurPhone: "0634567890",
    createdAt: new Date(Date.now() - 30 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 10 * 60000).toISOString(),
    estimatedDelivery: "10-15 min"
  },
  {
    id: "ORD004",
    clientId: "client3",
    clientName: "Sophie Martin",
    clientPhone: "0611223344",
    clientAddress: "5 Place Vendôme, 75001 Paris",
    clientLocation: { lat: 48.8673, lng: 2.3290 },
    restaurantId: "1",
    restaurantName: "Burger Palace",
    restaurantAddress: "12 Rue de la Paix, 75002 Paris",
    restaurantLocation: { lat: 48.8698, lng: 2.3311 },
    items: [
      { id: "m4", name: "Spicy Chicken", quantity: 2, price: 11.90 },
      { id: "m5", name: "Frites Maison", quantity: 2, price: 3.90 }
    ],
    subtotal: 31.60,
    deliveryFee: 2.99,
    total: 34.59,
    status: "delivering",
    livreurId: "livreur1",
    livreurName: "Lucas Bernard",
    livreurPhone: "0634567890",
    createdAt: new Date(Date.now() - 45 * 60000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60000).toISOString(),
    estimatedDelivery: "5-10 min"
  },
  {
    id: "ORD005",
    clientId: "client1",
    clientName: "Jean Dupont",
    clientPhone: "0612345678",
    clientAddress: "25 Rue de Rivoli, 75001 Paris",
    clientLocation: { lat: 48.8566, lng: 2.3522 },
    restaurantId: "2",
    restaurantName: "Sushi Master",
    restaurantAddress: "45 Avenue des Champs-Élysées, 75008 Paris",
    restaurantLocation: { lat: 48.8716, lng: 2.3018 },
    items: [
      { id: "s1", name: "Sashimi Mix", quantity: 1, price: 18.90 },
      { id: "s3", name: "Dragon Roll", quantity: 1, price: 14.90 }
    ],
    subtotal: 33.80,
    deliveryFee: 3.49,
    total: 37.29,
    status: "delivered",
    livreurId: "livreur1",
    livreurName: "Lucas Bernard",
    livreurPhone: "0634567890",
    createdAt: new Date(Date.now() - 2 * 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 1.5 * 3600000).toISOString()
  }
];

// Mock stats for restaurant dashboard
export const mockRestaurantStats: RestaurantStats = {
  totalOrders: 1247,
  todayOrders: 34,
  totalRevenue: 28450.50,
  todayRevenue: 856.30,
  averageRating: 4.8,
  popularItems: [
    { name: "Classic Burger", count: 423 },
    { name: "Bacon Deluxe", count: 312 },
    { name: "Frites Maison", count: 567 },
    { name: "Spicy Chicken", count: 198 }
  ]
};

// Mock stats for delivery dashboard
export const mockDeliveryStats: DeliveryStats = {
  totalDeliveries: 342,
  todayDeliveries: 8,
  totalEarnings: 2856.50,
  todayEarnings: 67.20,
  rating: 4.9
};

export const cuisineTypes = [
  { id: "all", name: "Tout", icon: "🍽️" },
  { id: "burgers", name: "Burgers", icon: "🍔" },
  { id: "pizza", name: "Pizza", icon: "🍕" },
  { id: "sushi", name: "Sushi", icon: "🍣" },
  { id: "thai", name: "Thaï", icon: "🍜" },
  { id: "mexican", name: "Mexicain", icon: "🌮" },
  { id: "chinese", name: "Chinois", icon: "🥡" },
  { id: "french", name: "Français", icon: "🥐" },
];

// Helper to get orders for a specific restaurant
export const getRestaurantOrders = (restaurantId: string) => 
  mockOrders.filter(order => order.restaurantId === restaurantId);

// Helper to get orders for a specific livreur
export const getLivreurOrders = (livreurId: string) => 
  mockOrders.filter(order => order.livreurId === livreurId);

// Helper to get orders for a specific client
export const getClientOrders = (clientId: string) => 
  mockOrders.filter(order => order.clientId === clientId);
