import { Link } from 'react-router-dom';
import { Star, Clock, Bike } from 'lucide-react';
import { Restaurant } from '@/types';
import { cn } from '@/lib/utils';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export function RestaurantCard({ restaurant }: RestaurantCardProps) {
  return (
    <Link
      to={`/restaurant/${restaurant.id}`}
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-2xl bg-card shadow-md transition-all duration-300",
        "hover:shadow-card-hover hover:-translate-y-1",
        !restaurant.isOpen && "opacity-60"
      )}
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
        
        {/* Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
          {restaurant.featured && (
            <span className="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground shadow-lg">
              ⭐ Populaire
            </span>
          )}
          {restaurant.promo && (
            <span className="rounded-full bg-success px-3 py-1 text-xs font-semibold text-success-foreground shadow-lg">
              {restaurant.promo}
            </span>
          )}
        </div>

        {/* Closed badge */}
        {!restaurant.isOpen && (
          <div className="absolute inset-0 flex items-center justify-center bg-foreground/40">
            <span className="rounded-full bg-card px-4 py-2 text-sm font-semibold text-foreground">
              Fermé
            </span>
          </div>
        )}

        {/* Rating on image */}
        <div className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-card/95 px-2.5 py-1 shadow-lg backdrop-blur-sm">
          <Star className="h-4 w-4 fill-warning text-warning" />
          <span className="text-sm font-bold text-foreground">{restaurant.rating}</span>
          <span className="text-xs text-muted-foreground">({restaurant.reviewCount})</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <h3 className="mb-1 font-display text-lg font-bold text-foreground group-hover:text-primary transition-colors">
          {restaurant.name}
        </h3>
        <p className="mb-3 text-sm text-muted-foreground">{restaurant.cuisine}</p>
        
        {/* Info row */}
        <div className="mt-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-1 text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{restaurant.deliveryTime}</span>
          </div>
          <div className="flex items-center gap-1 text-muted-foreground">
            <Bike className="h-4 w-4" />
            <span>
              {restaurant.deliveryFee === 0 ? (
                <span className="font-medium text-success">Gratuit</span>
              ) : (
                `${restaurant.deliveryFee.toFixed(2)} €`
              )}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
