import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, Clock, Bike, MapPin, Phone } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { MenuItemCard } from '@/components/features/MenuItemCard';
import { Button } from '@/components/ui/button';
import { restaurants, menuItems } from '@/data/mockData';
import { useCart } from '@/contexts/CartContext';
import { useMemo, useState } from 'react';

const RestaurantMenu = () => {
  const { id } = useParams<{ id: string }>();
  const { items, getTotal } = useCart();
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const restaurant = restaurants.find(r => r.id === id);
  const menu = menuItems[id || ''] || [];

  const categories = useMemo(() => {
    const cats = new Set(menu.map(item => item.category));
    return Array.from(cats);
  }, [menu]);

  const filteredItems = useMemo(() => {
    if (!activeCategory) return menu;
    return menu.filter(item => item.category === activeCategory);
  }, [menu, activeCategory]);

  if (!restaurant) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <div className="mb-4 text-6xl">🍽️</div>
          <h1 className="mb-4 font-display text-2xl font-bold text-foreground">
            Restaurant non trouvé
          </h1>
          <Link to="/restaurants">
            <Button variant="default">Retour aux restaurants</Button>
          </Link>
        </div>
      </div>
    );
  }

  const cartItemsFromRestaurant = items.filter(i => i.restaurantId === id);
  const hasItemsInCart = cartItemsFromRestaurant.length > 0;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Restaurant Header */}
      <div className="relative h-64 overflow-hidden md:h-80">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/40 to-transparent" />
        
        {/* Back Button */}
        <Link
          to="/restaurants"
          className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-card/90 shadow-lg backdrop-blur-sm transition-colors hover:bg-card"
        >
          <ArrowLeft className="h-5 w-5 text-foreground" />
        </Link>

        {/* Restaurant Info */}
        <div className="absolute bottom-0 left-0 right-0 p-6">
          <div className="container">
            {restaurant.promo && (
              <span className="mb-2 inline-block rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground">
                {restaurant.promo}
              </span>
            )}
            <h1 className="mb-2 font-display text-3xl font-bold text-primary-foreground md:text-4xl">
              {restaurant.name}
            </h1>
            <p className="mb-4 text-lg text-primary-foreground/80">
              {restaurant.cuisine}
            </p>
            <div className="flex flex-wrap items-center gap-4 text-sm text-primary-foreground/90">
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-warning text-warning" />
                <span className="font-semibold">{restaurant.rating}</span>
                <span>({restaurant.reviewCount} avis)</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4" />
                <span>{restaurant.deliveryTime}</span>
              </div>
              <div className="flex items-center gap-1">
                <Bike className="h-4 w-4" />
                <span>
                  {restaurant.deliveryFee === 0
                    ? 'Livraison gratuite'
                    : `${restaurant.deliveryFee.toFixed(2)} € de livraison`}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="container py-8">
        <div className="lg:flex lg:gap-8">
          {/* Categories Sidebar */}
          <aside className="mb-6 lg:mb-0 lg:w-48 lg:flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="mb-4 font-display text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Catégories
              </h3>
              <div className="flex flex-wrap gap-2 lg:flex-col">
                <button
                  onClick={() => setActiveCategory(null)}
                  className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                    activeCategory === null
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-foreground hover:bg-muted/80'
                  }`}
                >
                  Tout
                </button>
                {categories.map(category => (
                  <button
                    key={category}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                      activeCategory === category
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-muted text-foreground hover:bg-muted/80'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Menu Items */}
          <div className="flex-1">
            <div className="grid gap-4 md:grid-cols-2">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <MenuItemCard
                    item={item}
                    restaurantId={restaurant.id}
                    restaurantName={restaurant.name}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Floating Cart Button */}
      {hasItemsInCart && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 animate-slide-up">
          <Link to="/cart">
            <Button variant="gradient" size="lg" className="gap-3 shadow-xl">
              <span>Voir le panier</span>
              <span className="rounded-full bg-primary-foreground/20 px-2 py-0.5 text-sm">
                {getTotal().toFixed(2)} €
              </span>
            </Button>
          </Link>
        </div>
      )}
    </div>
  );
};

export default RestaurantMenu;
