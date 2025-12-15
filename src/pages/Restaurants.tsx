import { useState, useMemo } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { RestaurantCard } from '@/components/features/RestaurantCard';
import { CuisineFilter } from '@/components/features/CuisineFilter';
import { restaurants } from '@/data/mockData';
import { Button } from '@/components/ui/button';

const Restaurants = () => {
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'rating' | 'delivery' | 'price'>('rating');

  const filteredRestaurants = useMemo(() => {
    let result = restaurants;

    // Filter by search
    if (searchQuery) {
      result = result.filter(
        r =>
          r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          r.cuisine.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by cuisine (simplified - in real app would match cuisine type)
    if (selectedCuisine !== 'all') {
      result = result.filter(r =>
        r.cuisine.toLowerCase().includes(selectedCuisine.toLowerCase())
      );
    }

    // Sort
    switch (sortBy) {
      case 'rating':
        result = [...result].sort((a, b) => b.rating - a.rating);
        break;
      case 'delivery':
        result = [...result].sort((a, b) => 
          parseInt(a.deliveryTime) - parseInt(b.deliveryTime)
        );
        break;
      case 'price':
        result = [...result].sort((a, b) => a.deliveryFee - b.deliveryFee);
        break;
    }

    return result;
  }, [selectedCuisine, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground md:text-4xl">
            Tous les restaurants
          </h1>
          <p className="mt-2 text-muted-foreground">
            {filteredRestaurants.length} restaurants disponibles
          </p>
        </div>

        {/* Search & Filters */}
        <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Search */}
          <div className="relative max-w-md flex-1">
            <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              placeholder="Rechercher un restaurant..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border-2 border-border bg-card py-3 pl-12 pr-4 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
            />
          </div>

          {/* Sort Options */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-muted-foreground">Trier par:</span>
            <div className="flex gap-2">
              <Button
                variant={sortBy === 'rating' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('rating')}
                className="gap-1"
              >
                <Star className="h-4 w-4" />
                Note
              </Button>
              <Button
                variant={sortBy === 'delivery' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('delivery')}
              >
                Temps
              </Button>
              <Button
                variant={sortBy === 'price' ? 'default' : 'outline'}
                size="sm"
                onClick={() => setSortBy('price')}
              >
                Prix
              </Button>
            </div>
          </div>
        </div>

        {/* Cuisine Filter */}
        <div className="mb-8">
          <CuisineFilter
            selected={selectedCuisine}
            onSelect={setSelectedCuisine}
          />
        </div>

        {/* Restaurants Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRestaurants.map((restaurant, index) => (
              <div
                key={restaurant.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <div className="mb-4 text-6xl">🔍</div>
            <h3 className="mb-2 font-display text-xl font-bold text-foreground">
              Aucun restaurant trouvé
            </h3>
            <p className="text-muted-foreground">
              Essayez de modifier vos critères de recherche
            </p>
            <Button
              variant="outline"
              className="mt-4"
              onClick={() => {
                setSearchQuery('');
                setSelectedCuisine('all');
              }}
            >
              Réinitialiser les filtres
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default Restaurants;
