import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  User, 
  MapPin, 
  Clock, 
  Package,
  ChevronRight,
  Settings,
  CreditCard,
  Heart,
  LogOut
} from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { mockOrders } from '@/data/mockData';
import { cn } from '@/lib/utils';

const statusConfig = {
  pending: { label: 'En attente', color: 'text-warning' },
  confirmed: { label: 'Confirmée', color: 'text-info' },
  preparing: { label: 'En préparation', color: 'text-primary' },
  ready: { label: 'Prête', color: 'text-success' },
  picked_up: { label: 'Récupérée', color: 'text-secondary' },
  delivering: { label: 'En livraison', color: 'text-secondary' },
  delivered: { label: 'Livrée', color: 'text-success' },
  cancelled: { label: 'Annulée', color: 'text-destructive' },
};

export default function Profile() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'settings'>('orders');
  
  const myOrders = mockOrders.filter(o => o.clientId === user?.id || o.clientId === 'client1');

  const menuItems = [
    { id: 'orders', label: 'Mes commandes', icon: Package, count: myOrders.length },
    { id: 'addresses', label: 'Adresses', icon: MapPin },
    { id: 'favorites', label: 'Favoris', icon: Heart },
    { id: 'payment', label: 'Paiement', icon: CreditCard },
    { id: 'settings', label: 'Paramètres', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container py-8">
        <div className="grid gap-8 lg:grid-cols-4">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card>
              <CardContent className="p-6">
                {/* User Info */}
                <div className="mb-6 flex flex-col items-center text-center">
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-primary text-2xl font-bold">
                    {user?.name?.charAt(0) || 'U'}
                  </div>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    {user?.name || 'Utilisateur'}
                  </h2>
                  <p className="text-sm text-muted-foreground">{user?.email}</p>
                  {user?.phone && (
                    <p className="text-sm text-muted-foreground">{user.phone}</p>
                  )}
                </div>

                {/* Menu */}
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setActiveTab(item.id as any)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-lg px-4 py-3 text-sm font-medium transition-colors",
                        activeTab === item.id
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <item.icon className="h-5 w-5" />
                        {item.label}
                      </span>
                      <div className="flex items-center gap-2">
                        {item.count && (
                          <span className={cn(
                            "rounded-full px-2 py-0.5 text-xs",
                            activeTab === item.id 
                              ? "bg-primary-foreground/20" 
                              : "bg-muted-foreground/20"
                          )}>
                            {item.count}
                          </span>
                        )}
                        <ChevronRight className="h-4 w-4" />
                      </div>
                    </button>
                  ))}
                </nav>

                {/* Logout */}
                <div className="mt-6 pt-6 border-t border-border">
                  <Button 
                    variant="outline" 
                    className="w-full gap-2 text-destructive hover:text-destructive"
                    onClick={logout}
                  >
                    <LogOut className="h-4 w-4" />
                    Déconnexion
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'orders' && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Mes commandes
                </h2>
                
                {myOrders.length === 0 ? (
                  <Card>
                    <CardContent className="flex flex-col items-center justify-center py-12">
                      <Package className="h-12 w-12 text-muted-foreground mb-4" />
                      <p className="text-lg font-medium text-foreground">Aucune commande</p>
                      <p className="text-muted-foreground mb-4">Vous n'avez pas encore passé de commande</p>
                      <Link to="/restaurants">
                        <Button>Découvrir les restaurants</Button>
                      </Link>
                    </CardContent>
                  </Card>
                ) : (
                  myOrders.map((order) => {
                    const status = statusConfig[order.status];
                    return (
                      <Card key={order.id}>
                        <CardContent className="p-6">
                          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="font-bold text-foreground">#{order.id}</h3>
                                <span className={cn("text-sm font-medium", status.color)}>
                                  {status.label}
                                </span>
                              </div>
                              <p className="font-medium text-foreground">{order.restaurantName}</p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                <Clock className="h-3 w-3" />
                                {new Date(order.createdAt).toLocaleString('fr-FR')}
                              </p>
                              <div className="mt-3">
                                <p className="text-sm text-muted-foreground">
                                  {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-xl font-bold text-foreground">{order.total.toFixed(2)}€</p>
                              {order.livreurName && ['delivering', 'picked_up'].includes(order.status) && (
                                <p className="text-sm text-muted-foreground mt-1">
                                  Livreur: {order.livreurName}
                                </p>
                              )}
                              <Link to={`/order/${order.id}`}>
                                <Button variant="outline" size="sm" className="mt-2">
                                  Voir les détails
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })
                )}
              </div>
            )}

            {activeTab === 'addresses' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-2xl font-bold text-foreground">
                    Mes adresses
                  </h2>
                  <Button className="gap-2">
                    <MapPin className="h-4 w-4" />
                    Ajouter une adresse
                  </Button>
                </div>
                
                <Card>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10">
                        <MapPin className="h-5 w-5 text-primary" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-medium text-foreground">Domicile</p>
                          <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs text-primary">Par défaut</span>
                        </div>
                        <p className="text-muted-foreground">25 Rue de Rivoli, 75001 Paris</p>
                      </div>
                      <Button variant="ghost" size="sm">Modifier</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === 'settings' && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-foreground">
                  Paramètres
                </h2>
                
                <Card>
                  <CardContent className="p-6 space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Nom complet
                      </label>
                      <input 
                        type="text" 
                        defaultValue={user?.name}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Email
                      </label>
                      <input 
                        type="email" 
                        defaultValue={user?.email}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Téléphone
                      </label>
                      <input 
                        type="tel" 
                        defaultValue={user?.phone}
                        className="w-full rounded-lg border border-border bg-background px-4 py-2"
                      />
                    </div>
                    <Button>Enregistrer les modifications</Button>
                  </CardContent>
                </Card>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
