import { 
  TrendingUp, 
  ShoppingBag, 
  DollarSign, 
  Star,
  Clock,
  ChefHat,
  Truck,
  CheckCircle
} from 'lucide-react';
import { RestaurantLayout } from '@/components/layout/RestaurantLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockOrders, mockRestaurantStats, restaurants } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const statusConfig = {
  pending: { label: 'En attente', color: 'bg-warning/10 text-warning', icon: Clock },
  confirmed: { label: 'Confirmée', color: 'bg-info/10 text-info', icon: CheckCircle },
  preparing: { label: 'En préparation', color: 'bg-primary/10 text-primary', icon: ChefHat },
  ready: { label: 'Prête', color: 'bg-success/10 text-success', icon: CheckCircle },
  picked_up: { label: 'Récupérée', color: 'bg-secondary/10 text-secondary', icon: Truck },
  delivering: { label: 'En livraison', color: 'bg-secondary/10 text-secondary', icon: Truck },
  delivered: { label: 'Livrée', color: 'bg-success/10 text-success', icon: CheckCircle },
  cancelled: { label: 'Annulée', color: 'bg-destructive/10 text-destructive', icon: Clock },
};

export default function RestaurantDashboard() {
  const { user } = useAuth();
  const restaurant = restaurants.find(r => r.ownerId === user?.id) || restaurants[0];
  const orders = mockOrders.filter(o => o.restaurantId === restaurant.id);
  const stats = mockRestaurantStats;

  const pendingOrders = orders.filter(o => o.status === 'pending');
  const activeOrders = orders.filter(o => ['confirmed', 'preparing', 'ready'].includes(o.status));

  return (
    <RestaurantLayout currentPage="dashboard">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Bonjour, {restaurant.name} 👋
          </h1>
          <p className="text-muted-foreground">
            Voici un aperçu de votre activité aujourd'hui
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Commandes du jour</p>
                  <p className="text-3xl font-bold text-foreground">{stats.todayOrders}</p>
                  <p className="text-xs text-success">+12% vs hier</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <ShoppingBag className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Revenus du jour</p>
                  <p className="text-3xl font-bold text-foreground">{stats.todayRevenue.toFixed(0)}€</p>
                  <p className="text-xs text-success">+8% vs hier</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-success/10">
                  <DollarSign className="h-6 w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Note moyenne</p>
                  <p className="text-3xl font-bold text-foreground">{stats.averageRating}</p>
                  <p className="text-xs text-muted-foreground">Sur 5 étoiles</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
                  <Star className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total commandes</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalOrders}</p>
                  <p className="text-xs text-muted-foreground">Ce mois-ci</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Orders Section */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Pending Orders */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-warning" />
                Nouvelles commandes
                {pendingOrders.length > 0 && (
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-warning text-xs font-bold text-warning-foreground">
                    {pendingOrders.length}
                  </span>
                )}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {pendingOrders.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Aucune nouvelle commande
                </p>
              ) : (
                pendingOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                    <div>
                      <p className="font-medium text-foreground">#{order.id}</p>
                      <p className="text-sm text-muted-foreground">{order.clientName}</p>
                      <p className="text-sm font-medium text-foreground">{order.total.toFixed(2)}€</p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">Refuser</Button>
                      <Button size="sm">Accepter</Button>
                    </div>
                  </div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Active Orders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ChefHat className="h-5 w-5 text-primary" />
                Commandes en cours
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {activeOrders.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">
                  Aucune commande en cours
                </p>
              ) : (
                activeOrders.map((order) => {
                  const status = statusConfig[order.status];
                  const StatusIcon = status.icon;
                  return (
                    <div key={order.id} className="flex items-center justify-between rounded-lg border border-border p-4">
                      <div className="flex items-center gap-4">
                        <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", status.color.split(' ')[0])}>
                          <StatusIcon className={cn("h-5 w-5", status.color.split(' ')[1])} />
                        </div>
                        <div>
                          <p className="font-medium text-foreground">#{order.id}</p>
                          <p className="text-sm text-muted-foreground">
                            {order.items.length} article{order.items.length > 1 ? 's' : ''}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", status.color)}>
                          {status.label}
                        </span>
                        <p className="mt-1 text-sm font-medium text-foreground">{order.total.toFixed(2)}€</p>
                      </div>
                    </div>
                  );
                })
              )}
            </CardContent>
          </Card>
        </div>

        {/* Popular Items */}
        <Card>
          <CardHeader>
            <CardTitle>Plats populaires</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {stats.popularItems.map((item, index) => (
                <div key={item.name} className="flex items-center gap-3 rounded-lg border border-border p-4">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-bold">
                    #{index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{item.name}</p>
                    <p className="text-sm text-muted-foreground">{item.count} commandes</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </RestaurantLayout>
  );
}
