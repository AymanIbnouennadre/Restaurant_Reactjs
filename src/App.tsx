import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { CartProvider } from "@/contexts/CartContext";

// Pages
import Index from "./pages/Index";
import Restaurants from "./pages/Restaurants";
import RestaurantMenu from "./pages/RestaurantMenu";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import NotFound from "./pages/NotFound";

// Restaurant Pages
import RestaurantDashboard from "./pages/restaurant/Dashboard";
import RestaurantOrders from "./pages/restaurant/Orders";
import RestaurantMenuPage from "./pages/restaurant/Menu";

// Livreur Pages
import LivreurDashboard from "./pages/livreur/Dashboard";
import LivreurOrders from "./pages/livreur/Orders";
import LivreurEarnings from "./pages/livreur/Earnings";

const queryClient = new QueryClient();

// Protected Route Component
function ProtectedRoute({ 
  children, 
  allowedRoles 
}: { 
  children: React.ReactNode; 
  allowedRoles?: string[];
}) {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && user && !allowedRoles.includes(user.role)) {
    // Redirect to appropriate dashboard based on role
    switch (user.role) {
      case 'restaurant':
        return <Navigate to="/restaurant/dashboard" replace />;
      case 'livreur':
        return <Navigate to="/livreur/dashboard" replace />;
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

// Auth Route - redirects authenticated users to their dashboard
function AuthRoute({ children }: { children: React.ReactNode }) {
  const { isAuthenticated, user } = useAuth();

  if (isAuthenticated && user) {
    switch (user.role) {
      case 'restaurant':
        return <Navigate to="/restaurant/dashboard" replace />;
      case 'livreur':
        return <Navigate to="/livreur/dashboard" replace />;
      case 'admin':
        return <Navigate to="/admin/dashboard" replace />;
      default:
        return <Navigate to="/" replace />;
    }
  }

  return <>{children}</>;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Index />} />
      <Route path="/restaurants" element={<Restaurants />} />
      <Route path="/restaurant/:id" element={<RestaurantMenu />} />
      
      {/* Auth Routes */}
      <Route path="/login" element={<AuthRoute><Login /></AuthRoute>} />
      <Route path="/register" element={<AuthRoute><Register /></AuthRoute>} />
      
      {/* Client Routes */}
      <Route path="/cart" element={<Cart />} />
      <Route path="/profile" element={
        <ProtectedRoute allowedRoles={['client']}>
          <Profile />
        </ProtectedRoute>
      } />

      {/* Restaurant Routes */}
      <Route path="/restaurant/dashboard" element={
        <ProtectedRoute allowedRoles={['restaurant']}>
          <RestaurantDashboard />
        </ProtectedRoute>
      } />
      <Route path="/restaurant/orders" element={
        <ProtectedRoute allowedRoles={['restaurant']}>
          <RestaurantOrders />
        </ProtectedRoute>
      } />
      <Route path="/restaurant/menu" element={
        <ProtectedRoute allowedRoles={['restaurant']}>
          <RestaurantMenuPage />
        </ProtectedRoute>
      } />
      <Route path="/restaurant/stats" element={
        <ProtectedRoute allowedRoles={['restaurant']}>
          <RestaurantDashboard />
        </ProtectedRoute>
      } />
      <Route path="/restaurant/settings" element={
        <ProtectedRoute allowedRoles={['restaurant']}>
          <RestaurantDashboard />
        </ProtectedRoute>
      } />

      {/* Livreur Routes */}
      <Route path="/livreur/dashboard" element={
        <ProtectedRoute allowedRoles={['livreur']}>
          <LivreurDashboard />
        </ProtectedRoute>
      } />
      <Route path="/livreur/orders" element={
        <ProtectedRoute allowedRoles={['livreur']}>
          <LivreurOrders />
        </ProtectedRoute>
      } />
      <Route path="/livreur/map" element={
        <ProtectedRoute allowedRoles={['livreur']}>
          <LivreurDashboard />
        </ProtectedRoute>
      } />
      <Route path="/livreur/earnings" element={
        <ProtectedRoute allowedRoles={['livreur']}>
          <LivreurEarnings />
        </ProtectedRoute>
      } />
      <Route path="/livreur/settings" element={
        <ProtectedRoute allowedRoles={['livreur']}>
          <LivreurDashboard />
        </ProtectedRoute>
      } />

      {/* Admin Routes (placeholder) */}
      <Route path="/admin/dashboard" element={
        <ProtectedRoute allowedRoles={['admin']}>
          <div className="p-8">Admin Dashboard - Coming Soon</div>
        </ProtectedRoute>
      } />

      {/* Catch all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <CartProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <AppRoutes />
          </BrowserRouter>
        </TooltipProvider>
      </CartProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
