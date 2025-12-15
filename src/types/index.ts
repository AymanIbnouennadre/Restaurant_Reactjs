// User roles
export type UserRole = 'client' | 'restaurant' | 'livreur' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  // For restaurant owners
  restaurantId?: string;
  // For delivery drivers
  isAvailable?: boolean;
  vehicleType?: 'bike' | 'scooter' | 'car';
}

export interface Restaurant {
  id: string;
  name: string;
  image: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTime: string;
  deliveryFee: number;
  minOrder: number;
  isOpen: boolean;
  featured?: boolean;
  promo?: string;
  ownerId: string;
  address: string;
  phone: string;
  description?: string;
  location: {
    lat: number;
    lng: number;
  };
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  popular?: boolean;
  vegetarian?: boolean;
  spicy?: boolean;
  available: boolean;
  restaurantId: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
  restaurantId: string;
  restaurantName: string;
}

export type OrderStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'preparing' 
  | 'ready' 
  | 'picked_up' 
  | 'delivering' 
  | 'delivered' 
  | 'cancelled';

export interface Order {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  clientAddress: string;
  clientLocation: {
    lat: number;
    lng: number;
  };
  restaurantId: string;
  restaurantName: string;
  restaurantAddress: string;
  restaurantLocation: {
    lat: number;
    lng: number;
  };
  items: OrderItem[];
  subtotal: number;
  deliveryFee: number;
  total: number;
  status: OrderStatus;
  livreurId?: string;
  livreurName?: string;
  livreurPhone?: string;
  createdAt: string;
  updatedAt: string;
  estimatedDelivery?: string;
  specialInstructions?: string;
}

export interface OrderItem {
  id: string;
  name: string;
  quantity: number;
  price: number;
}

export interface DeliveryStats {
  totalDeliveries: number;
  todayDeliveries: number;
  totalEarnings: number;
  todayEarnings: number;
  rating: number;
}

export interface RestaurantStats {
  totalOrders: number;
  todayOrders: number;
  totalRevenue: number;
  todayRevenue: number;
  averageRating: number;
  popularItems: { name: string; count: number }[];
}
