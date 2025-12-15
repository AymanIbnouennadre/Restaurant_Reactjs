import { useState } from 'react';
import { 
  Package, 
  MapPin,
  Phone,
  Navigation,
  CheckCircle,
  Truck,
  Clock,
  Filter
} from 'lucide-react';
import { LivreurLayout } from '@/components/layout/LivreurLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { mockOrders } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { Order, OrderStatus } from '@/types';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const statusConfig: Record<string, { label: string; color: string; icon: any }> = {
  ready: { label: 'À récupérer', color: 'bg-warning/10 text-warning border-warning', icon: Clock },
  picked_up: { label: 'Récupérée', color: 'bg-info/10 text-info border-info', icon: Package },
  delivering: { label: 'En livraison', color: 'bg-primary/10 text-primary border-primary', icon: Truck },
  delivered: { label: 'Livrée', color: 'bg-success/10 text-success border-success', icon: CheckCircle },
};

export default function LivreurOrders() {
  const { user } = useAuth();
  const [orders, setOrders] = useState<Order[]>(
    mockOrders.filter(o => o.livreurId === user?.id || o.livreurId === 'livreur1')
  );
  const [filterStatus, setFilterStatus] = useState<string>('all');

  const filteredOrders = filterStatus === 'all' 
    ? orders 
    : orders.filter(o => o.status === filterStatus);

  const updateOrderStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(prev => prev.map(o => 
      o.id === orderId ? { ...o, status: newStatus, updatedAt: new Date().toISOString() } : o
    ));
    
    const statusLabels: Record<string, string> = {
      picked_up: 'Commande récupérée',
      delivering: 'Livraison en cours',
      delivered: 'Commande livrée avec succès!'
    };
    toast.success(statusLabels[newStatus] || 'Statut mis à jour');
  };

  return (
    <LivreurLayout currentPage="orders">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Mes Livraisons
          </h1>
          <p className="text-muted-foreground">
            Gérez vos livraisons assignées
          </p>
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
          {Object.entries(statusConfig).map(([status, config]) => {
            const count = orders.filter(o => o.status === status).length;
            return (
              <Button
                key={status}
                size="sm"
                variant={filterStatus === status ? 'default' : 'outline'}
                onClick={() => setFilterStatus(status)}
                className="gap-2"
              >
                <config.icon className="h-4 w-4" />
                {config.label} ({count})
              </Button>
            );
          })}
        </div>

        {/* Orders List */}
        {filteredOrders.length === 0 ? (
          <Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <Filter className="h-12 w-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium text-foreground">Aucune livraison</p>
              <p className="text-muted-foreground">Aucune livraison ne correspond à ce filtre</p>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const status = statusConfig[order.status];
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
                          <p className="text-xs text-muted-foreground">
                            {new Date(order.createdAt).toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>

                      {/* Locations */}
                      <div className="space-y-3">
                        {/* Restaurant */}
                        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground text-sm font-bold shrink-0">
                            R
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground truncate">{order.restaurantName}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">{order.restaurantAddress}</span>
                            </p>
                          </div>
                          <Button size="sm" variant="outline" className="shrink-0">
                            <Navigation className="h-4 w-4" />
                          </Button>
                        </div>

                        {/* Client */}
                        <div className="flex items-start gap-3 p-3 rounded-lg bg-muted/50">
                          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-secondary text-secondary-foreground text-sm font-bold shrink-0">
                            C
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="font-medium text-foreground">{order.clientName}</p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3 shrink-0" />
                              <span className="truncate">{order.clientAddress}</span>
                            </p>
                            <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                              <Phone className="h-3 w-3 shrink-0" />
                              {order.clientPhone}
                            </p>
                          </div>
                          <div className="flex gap-1 shrink-0">
                            <Button size="sm" variant="outline">
                              <Navigation className="h-4 w-4" />
                            </Button>
                            <Button size="sm" variant="outline">
                              <Phone className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* Items */}
                      <div className="rounded-lg bg-muted/30 p-3">
                        <p className="text-sm font-medium text-foreground mb-2">Articles :</p>
                        <ul className="space-y-1 text-sm text-muted-foreground">
                          {order.items.map((item) => (
                            <li key={item.id}>{item.quantity}x {item.name}</li>
                          ))}
                        </ul>
                        {order.specialInstructions && (
                          <p className="mt-2 pt-2 border-t border-border text-sm text-warning">
                            Note: {order.specialInstructions}
                          </p>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2">
                        {order.status === 'ready' && (
                          <Button 
                            className="flex-1"
                            onClick={() => updateOrderStatus(order.id, 'picked_up')}
                          >
                            <Package className="h-4 w-4 mr-2" />
                            Commande récupérée
                          </Button>
                        )}
                        {order.status === 'picked_up' && (
                          <Button 
                            className="flex-1"
                            onClick={() => updateOrderStatus(order.id, 'delivering')}
                          >
                            <Truck className="h-4 w-4 mr-2" />
                            Démarrer la livraison
                          </Button>
                        )}
                        {order.status === 'delivering' && (
                          <Button 
                            className="flex-1"
                            variant="success"
                            onClick={() => updateOrderStatus(order.id, 'delivered')}
                          >
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Commande livrée
                          </Button>
                        )}
                        {order.status === 'delivered' && (
                          <div className="flex-1 flex items-center justify-center gap-2 text-success">
                            <CheckCircle className="h-5 w-5" />
                            <span className="font-medium">Livraison terminée</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </LivreurLayout>
  );
}
