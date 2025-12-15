import { useState } from 'react';
import { 
  Clock,
  CheckCircle,
  ChefHat,
  Truck,
  Phone,
  MapPin,
  Filter
} from 'lucide-react';
import { RestaurantLayout } from '@/components/layout/RestaurantLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockOrders, restaurants } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Order, OrderStatus } from '@/types';
import { cn } from '@/lib/utils';

const statusConfig: Record<OrderStatus, { label: string; color: string; icon: any }> = {
  pending: { label: 'En attente', color: 'bg-warning/10 text-warning border-warning/20', icon: Clock },
  confirmed: { label: 'Confirmée', color: 'bg-info/10 text-info border-info/20', icon: CheckCircle },
  preparing: { label: 'En préparation', color: 'bg-primary/10 text-primary border-primary/20', icon: ChefHat },
  ready: { label: 'Prête', color: 'bg-success/10 text-success border-success/20', icon: CheckCircle },
  picked_up: { label: 'Récupérée', color: 'bg-secondary/10 text-secondary border-secondary/20', icon: Truck },
  delivering: { label: 'En livraison', color: 'bg-secondary/10 text-secondary border-secondary/20', icon: Truck },
  delivered: { label: 'Livrée', color: 'bg-success/10 text-success border-success/20', icon: CheckCircle },
  cancelled: { label: 'Annulée', color: 'bg-destructive/10 text-destructive border-destructive/20', icon: Clock },
};

const statusFlow: OrderStatus[] = ['pending', 'confirmed', 'preparing', 'ready'];

export default function RestaurantOrders() {
  const { user } = useAuth();
  const restaurant = restaurants.find(r => r.ownerId === user?.id) || restaurants[0];
  const [orders, setOrders] = useState<Order[]>(mockOrders.filter(o => o.restaurantId === restaurant.id));
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all');

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(o => o.status === filterStatus);

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date().toISOString() } : o
    ));
  };

  const getNextStatus = (currentStatus: OrderStatus): OrderStatus | null => {
    const currentIndex = statusFlow.indexOf(currentStatus);
    if (currentIndex >= 0 && currentIndex < statusFlow.length - 1) {
      return statusFlow[currentIndex + 1];
    }
    return null;
  };

  return (
    <RestaurantLayout currentPage="orders">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
              Commandes
            </h1>
            <p className="text-muted-foreground">
              Gérez les commandes de votre restaurant
            </p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant={filterStatus === 'all' ? 'default' : 'outline'}
            onClick={() => setFilterStatus('all')}
          >
            Toutes ({orders.length})
          </Button>
          {Object.entries(statusConfig).slice(0, 4).map(([status, config]) => {
            const count = orders.filter(o => o.status === status).length;
            return (
              <Button
                key={status}
                size="sm"
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status as OrderStatus)}
                className="gap-2"
              >
                <config.icon className="h-4 w-4" />
                {config.label} ({count})
              </Button>
            );
          })}
        </div>

        {/* Orders List */}
        <div className="space-y-4">
          {filteredOrders.length === 0 ? (
            <Card>
              <CardContent className="flex flex-col items-center justify-center py-12">
                <Filter className="h-12 w-12 text-muted-foreground mb-4" />
                <p className="text-lg font-medium text-foreground">Aucune commande</p>
                <p className="text-muted-foreground">Aucune commande ne correspond à ce filtre</p>
              </CardContent>
            </Card>
          ) : (
            filteredOrders.map((order) => {
              const status = statusConfig[order.status];
              const StatusIcon = status.icon;
              const nextStatus = getNextStatus(order.status);

              return (
                <Card key={order.id} className={cn("border-l-4", status.color.includes('border') ? status.color.split(' ')[2] : 'border-border')}>
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                      {/* Order Info */}
                      <div className="flex-1 space-y-4">
                        <div className="flex items-center gap-4">
                          <div className={cn("flex h-12 w-12 items-center justify-center rounded-full", status.color.split(' ')[0])}>
                            <StatusIcon className={cn("h-6 w-6", status.color.split(' ')[1])} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="font-display text-lg font-bold text-foreground">#{order.id}</h3>
                              <span className={cn("inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium", status.color)}>
                                {status.label}
                              </span>
                            </div>
                            <p className="text-sm text-muted-foreground">
                              {new Date(order.createdAt).toLocaleString('fr-FR')}
                            </p>
                          </div>
                        </div>

                        {/* Customer Info */}
                        <div className="grid gap-3 sm:grid-cols-2">
                          <div className="flex items-center gap-2 text-sm">
                            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                              {order.clientName.charAt(0)}
                            </div>
                            <div>
                              <p className="font-medium text-foreground">{order.clientName}</p>
                              <p className="text-muted-foreground flex items-center gap-1">
                                <Phone className="h-3 w-3" />
                                {order.clientPhone}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 text-sm">
                            <MapPin className="h-4 w-4 text-muted-foreground mt-0.5" />
                            <p className="text-muted-foreground">{order.clientAddress}</p>
                          </div>
                        </div>

                        {/* Items */}
                        <div className="rounded-lg bg-muted/50 p-3">
                          <p className="text-sm font-medium text-foreground mb-2">Articles :</p>
                          <ul className="space-y-1">
                            {order.items.map((item) => (
                              <li key={item.id} className="flex justify-between text-sm">
                                <span className="text-muted-foreground">
                                  {item.quantity}x {item.name}
                                </span>
                                <span className="font-medium text-foreground">
                                  {(item.price * item.quantity).toFixed(2)}€
                                </span>
                              </li>
                            ))}
                          </ul>
                          <div className="mt-2 pt-2 border-t border-border flex justify-between">
                            <span className="font-medium text-foreground">Total</span>
                            <span className="font-bold text-foreground">{order.total.toFixed(2)}€</span>
                          </div>
                        </div>

                        {/* Livreur Info */}
                        {order.livreurName && (
                          <div className="flex items-center gap-2 text-sm">
                            <Truck className="h-4 w-4 text-secondary" />
                            <span className="text-muted-foreground">Livreur:</span>
                            <span className="font-medium text-foreground">{order.livreurName}</span>
                            <span className="text-muted-foreground">({order.livreurPhone})</span>
                          </div>
                        )}
                      </div>

                      {/* Actions */}
                      <div className="flex flex-col gap-2 lg:items-end">
                        {order.status === 'pending' && (
                          <>
                            <Button 
                              onClick={() => updateOrderStatus(order.id, 'confirmed')}
                              className="w-full lg:w-auto"
                            >
                              Accepter la commande
                            </Button>
                            <Button 
                              variant="outline"
                              onClick={() => updateOrderStatus(order.id, 'cancelled')}
                              className="w-full lg:w-auto text-destructive"
                            >
                              Refuser
                            </Button>
                          </>
                        )}
                        {nextStatus && order.status !== 'pending' && (
                          <Button 
                            onClick={() => updateOrderStatus(order.id, nextStatus)}
                            className="w-full lg:w-auto"
                          >
                            Marquer comme "{statusConfig[nextStatus].label}"
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })
          )}
        </div>
      </div>
    </RestaurantLayout>
  );
}
