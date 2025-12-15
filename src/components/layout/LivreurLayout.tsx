import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Package, 
  MapPin, 
  Wallet, 
  Settings, 
  LogOut,
  Menu,
  X,
  Power
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

interface LivreurLayoutProps {
  children: React.ReactNode;
  currentPage: string;
}

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, href: '/livreur/dashboard' },
  { id: 'orders', label: 'Mes Livraisons', icon: Package, href: '/livreur/orders' },
  { id: 'map', label: 'Carte', icon: MapPin, href: '/livreur/map' },
  { id: 'earnings', label: 'Mes Gains', icon: Wallet, href: '/livreur/earnings' },
  { id: 'settings', label: 'Paramètres', icon: Settings, href: '/livreur/settings' },
];

export function LivreurLayout({ children, currentPage }: LivreurLayoutProps) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-foreground/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 transform bg-card border-r border-border transition-transform duration-300 lg:translate-x-0 lg:static",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-between border-b border-border px-4">
            <Link to="/livreur/dashboard" className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary">
                <span className="text-xl">🚴</span>
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg font-bold text-foreground">DelivEat</span>
                <span className="text-xs text-muted-foreground">Livreur</span>
              </div>
            </Link>
            <Button 
              variant="ghost" 
              size="icon" 
              className="lg:hidden"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-5 w-5" />
            </Button>
          </div>

          {/* Availability Toggle */}
          <div className="border-b border-border p-4">
            <button
              onClick={() => setIsAvailable(!isAvailable)}
              className={cn(
                "flex w-full items-center justify-between rounded-lg p-3 transition-colors",
                isAvailable ? "bg-success/10" : "bg-muted"
              )}
            >
              <div className="flex items-center gap-3">
                <Power className={cn("h-5 w-5", isAvailable ? "text-success" : "text-muted-foreground")} />
                <span className={cn("font-medium", isAvailable ? "text-success" : "text-muted-foreground")}>
                  {isAvailable ? "En ligne" : "Hors ligne"}
                </span>
              </div>
              <div className={cn(
                "h-3 w-3 rounded-full",
                isAvailable ? "bg-success animate-pulse" : "bg-muted-foreground"
              )} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navItems.map((item) => (
              <Link
                key={item.id}
                to={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  currentPage === item.id
                    ? "bg-secondary text-secondary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* User section */}
          <div className="border-t border-border p-4">
            <div className="mb-3 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-secondary/10 text-secondary">
                {user?.name?.charAt(0) || 'L'}
              </div>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-foreground">{user?.name}</p>
                <p className="truncate text-xs text-muted-foreground">{user?.vehicleType === 'bike' ? '🚲 Vélo' : user?.vehicleType === 'scooter' ? '🛵 Scooter' : '🚗 Voiture'}</p>
              </div>
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full gap-2"
              onClick={handleLogout}
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </Button>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-card px-4 lg:px-6">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-5 w-5" />
          </Button>

          <div className="flex-1" />

          {/* Status indicator */}
          <div className={cn(
            "flex items-center gap-2 rounded-full px-3 py-1.5 text-sm font-medium",
            isAvailable ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"
          )}>
            <div className={cn(
              "h-2 w-2 rounded-full",
              isAvailable ? "bg-success animate-pulse" : "bg-muted-foreground"
            )} />
            {isAvailable ? "Disponible" : "Indisponible"}
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
