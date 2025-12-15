import { 
  DollarSign, 
  TrendingUp,
  Calendar,
  CreditCard
} from 'lucide-react';
import { LivreurLayout } from '@/components/layout/LivreurLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { mockDeliveryStats, mockOrders } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';

export default function LivreurEarnings() {
  const { user } = useAuth();
  const stats = mockDeliveryStats;
  const myOrders = mockOrders.filter(o => 
    (o.livreurId === user?.id || o.livreurId === 'livreur1') && o.status === 'delivered'
  );

  // Mock weekly earnings
  const weeklyEarnings = [
    { day: 'Lun', amount: 45.50 },
    { day: 'Mar', amount: 62.30 },
    { day: 'Mer', amount: 38.00 },
    { day: 'Jeu', amount: 71.20 },
    { day: 'Ven', amount: 89.40 },
    { day: 'Sam', amount: 95.60 },
    { day: 'Dim', amount: stats.todayEarnings },
  ];

  const weekTotal = weeklyEarnings.reduce((sum, day) => sum + day.amount, 0);
  const maxEarning = Math.max(...weeklyEarnings.map(d => d.amount));

  return (
    <LivreurLayout currentPage="earnings">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
            Mes Gains
          </h1>
          <p className="text-muted-foreground">
            Suivez vos revenus et performances
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Gains aujourd'hui</p>
                  <p className="text-3xl font-bold text-foreground">{stats.todayEarnings.toFixed(2)}€</p>
                  <p className="text-xs text-success">+12% vs hier</p>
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
                  <p className="text-sm text-muted-foreground">Cette semaine</p>
                  <p className="text-3xl font-bold text-foreground">{weekTotal.toFixed(2)}€</p>
                  <p className="text-xs text-success">+8% vs semaine dernière</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                  <Calendar className="h-6 w-6 text-primary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Ce mois</p>
                  <p className="text-3xl font-bold text-foreground">{stats.totalEarnings.toFixed(0)}€</p>
                  <p className="text-xs text-muted-foreground">{stats.totalDeliveries} livraisons</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary/10">
                  <TrendingUp className="h-6 w-6 text-secondary" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Gain moyen</p>
                  <p className="text-3xl font-bold text-foreground">
                    {(stats.totalEarnings / stats.totalDeliveries).toFixed(2)}€
                  </p>
                  <p className="text-xs text-muted-foreground">Par livraison</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-warning/10">
                  <CreditCard className="h-6 w-6 text-warning" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Weekly Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Gains de la semaine</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-end justify-between gap-2 h-48">
              {weeklyEarnings.map((day, index) => (
                <div key={day.day} className="flex flex-1 flex-col items-center gap-2">
                  <div className="relative w-full flex flex-col items-center">
                    <span className="text-xs font-medium text-foreground mb-1">
                      {day.amount.toFixed(0)}€
                    </span>
                    <div 
                      className={`w-full max-w-[40px] rounded-t-lg transition-all ${
                        index === weeklyEarnings.length - 1 
                          ? 'bg-primary' 
                          : 'bg-primary/30'
                      }`}
                      style={{ 
                        height: `${(day.amount / maxEarning) * 120}px`,
                        minHeight: '20px'
                      }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground">{day.day}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Earnings */}
        <Card>
          <CardHeader>
            <CardTitle>Dernières livraisons</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {myOrders.slice(0, 5).map((order) => (
                <div key={order.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="font-medium text-foreground">#{order.id}</p>
                    <p className="text-sm text-muted-foreground">
                      {order.restaurantName} → {order.clientName}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(order.updatedAt).toLocaleString('fr-FR')}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-success">
                      +{(order.deliveryFee * 0.8).toFixed(2)}€
                    </p>
                    <p className="text-xs text-muted-foreground">Commission</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </LivreurLayout>
  );
}
