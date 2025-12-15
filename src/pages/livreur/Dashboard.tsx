import { 
  Package, 
  DollarSign, 
  Star,
  Clock,
  MapPin,
  Phone,
  Navigation,
  CheckCircle,
  Truck
} from 'lucide-react';
import { LivreurLayout } from '@/components/layout/LivreurLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockOrders, mockDeliveryStats } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { cn } from '@/lib/utils';

const statusConfig = {
  ready: { label: 'À récupérer', color: 'bg-warning/10 text-warning border-warning', icon: Clock },
  picked_up: { label: 'Récupérée', color: 'bg-info/10 text-info border-info', icon: Package },
  delivering: { label: 'En livraison', color: 'bg-primary/10 text-primary border-primary', icon: Truck },
  delivered: { label: 'Livrée', color: 'bg-success/10 text-success border-success', icon: CheckCircle },
};

export default function LivreurDashboard() {
  const { user } = useAuth();
  const stats = mockDeliveryStats;
  const myOrders = mockOrders.filter(o => o.livreurId === user?.id || o.livreurId === 'livreur1');
  
  const activeOrders = myOrders.filter(o => ['ready', 'picked_up', 'delivering'].includes(o.status));
  const completedToday = myOrders.filter(o => o.status === 'delivered');

  return (
    <LivreurLayout currentPage="dashboard">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Bonjour, {user?.name || 'Livreur'} 👋
          </h1>
          <p className="text-muted-foreground">
            Voici vos livraisons du jour
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs lg:text-sm text-muted-foreground">Livraisons aujourd'hui</p>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{stats.todayDeliveries}</p>
                </div>
                <div className="flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-primary/10">
                  <Package className="h-5 w-5 lg:h-6 lg:w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs lg:text-sm text-muted-foreground">Gains aujourd'hui</p>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{stats.todayEarnings.toFixed(0)}€</p>
                </div>
                <div className="flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-success/10">
                  <DollarSign className="h-5 w-5 lg:h-6 lg:w-6 text-success" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs lg:text-sm text-muted-foreground">Total livraisons</p>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{stats.totalDeliveries}</p>
                </div>
                <div className="flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-secondary/10">
                  <Truck className="h-5 w-5 lg:h-6 lg:w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4 lg:p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs lg:text-sm text-muted-foreground">Note moyenne</p>
                  <p className="text-2xl lg:text-3xl font-bold text-foreground">{stats.rating}</p>
                </div>
                <div className="flex h-10 w-10 lg:h-12 lg:w-12 items-center justify-center rounded-full bg-warning/10">
                  <Star className="h-5 w-5 lg:h-6 lg:w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Active Orders */}
        <div>
          <h2 className="mb-4 font-display text-xl font-bold text-foreground">
            Livraisons en cours ({activeOrders.length})
          </h2>
          
          {activeOrders.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Package className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium text-foreground">Aucune livraison en cours</p>
                <p className="text-muted-foreground">Vous n'avez pas de commande à livrer pour le moment</p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {activeOrders.map((order) => {
                const status = statusConfig[order.status as keyof typeof statusConfig];
                if (!status) return null;
                const StatusIcon = status.icon;

                return (
                  <Card key={order.id} className={cn("border-l-4", status.color.split(' ')[2])}>
                    <CardContent className="p-4 lg:p-6">
                      <div className="flex flex-col gap-4">
                        {/* Header */}
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", status.color.split(' ')[0])}>
                              <StatusIcon className={cn("h-5 w-5", status.color.split(' ')[1])} />
                            </div>
                            <div>
                              <h3 className="font-bold text-foreground">#{order.id}</h3>
                              <span className={cn("inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium", status.color)}>
                                {status.label}
                              </span>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-foreground">{order.total.toFixed(2)}€</p>
                            <p className="text-xs text-muted-foreground">{order.estimatedDelivery}</p>
                          </div>
                        </div>

                        {/* Locations */}
                        <div className="space-y-3">
                          {/* Restaurant */}
                          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold">
                              1
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{order.restaurantName}</p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {order.restaurantAddress}
                              </p>
                            </div>
                            <Button size="sm" variant="outline" className="gap-1">
                              <Navigation className="h-4 w-4" />
                              <span className="hidden sm:inline">Naviguer</span>
                            </Button>
                          </div>

                          {/* Client */}
                          <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold">
                              2
                            </div>
                            <div className="flex-1">
                              <p className="font-medium text-foreground">{order.clientName}</p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1">
                                <MapPin className="h-3 w-3" />
                                {order.clientAddress}
                              </p>
                              <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                <Phone className="h-3 w-3" />
                                {order.clientPhone}
                              </p>
                            </div>
                            <Button size="sm" variant="outline" className="gap-1">
                              <Navigation className="h-4 w-4" />
                              <span className="hidden sm:inline">Naviguer</span>
                            </Button>
                          </div>
                        </div>

                        {/* Items summary */}
                        <div className="text-sm text-muted-foreground">
                          {order.items.map(item => `${item.quantity}x ${item.name}`).join(', ')}
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          {order.status === 'ready' && (
                            <Button className="flex-1">
                              Commande récupérée
                            </Button>
                          )}
                          {order.status === 'picked_up' && (
                            <Button className="flex-1">
                              Démarrer la livraison
                            </Button>
                          )}
                          {order.status === 'delivering' && (
                            <Button className="flex-1" variant="success">
                              Commande livrée
                            </Button>
                          )}
                          <Button variant="outline" size="icon">
                            <Phone className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>

        {/* Completed Today */}
        {completedToday.length > 0 && (
          <div>
            <h2 className="mb-4 font-display text-xl font-bold text-foreground">
              Livraisons terminées aujourd'hui ({completedToday.length})
            </h2>
            <div className="space-y-2">
              {completedToday.map((order) => (
                <Card key={order.id}>
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-success" />
                      <div>
                        <p className="font-medium text-foreground">#{order.id}</p>
                        <p className="text-sm text-muted-foreground">{order.restaurantName} → {order.clientName}</p>
                      </div>
                    </div>
                    <p className="font-bold text-foreground">{order.total.toFixed(2)}€</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </LivreurLayout>
  );
}
