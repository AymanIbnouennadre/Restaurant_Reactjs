import { Plus, Leaf, Flame } from 'lucide-react';
import { MenuItem } from '@/types';
import { Button } from '@/components/ui/button';
import { useCart } from '@/contexts/CartContext';
import { toast } from 'sonner';

interface MenuItemCardProps {
  item: MenuItem;
  restaurantId: string;
  restaurantName: string;
}

export function MenuItemCard({ item, restaurantId, restaurantName }: MenuItemCardProps) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    addItem(item, restaurantId, restaurantName);
    toast.success(`${item.name} ajouté au panier`, {
      description: `${item.price.toFixed(2)} €`,
    });
  };

  return (
    <div className="group flex gap-4 rounded-xl bg-card p-4 shadow-sm transition-all duration-200 hover:shadow-md">
      {/* Content */}
      <div className="flex flex-1 flex-col">
        <div className="mb-1 flex items-center gap-2">
          <h4 className="font-display font-semibold text-foreground">{item.name}</h4>
          {item.popular && (
            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
              Populaire
            </span>
          )}
        </div>
        
        <p className="mb-2 text-sm text-muted-foreground line-clamp-2">
          {item.description}
        </p>
        
        <div className="mt-auto flex items-center gap-3">
          <span className="text-lg font-bold text-foreground">
            {item.price.toFixed(2)} €
          </span>
          {item.vegetarian && (
            <span className="flex items-center gap-1 text-xs text-success">
              <Leaf className="h-3 w-3" />
              Végé
            </span>
          )}
          {item.spicy && (
            <span className="flex items-center gap-1 text-xs text-destructive">
              <Flame className="h-3 w-3" />
              Épicé
            </span>
          )}
        </div>
      </div>

      {/* Image & Add Button */}
      <div className="relative flex-shrink-0">
        <img
          src={item.image}
          alt={item.name}
          className="h-24 w-24 rounded-lg object-cover sm:h-28 sm:w-28"
        />
        <Button
          size="icon"
          variant="default"
          className="absolute -bottom-2 -right-2 h-9 w-9 rounded-full shadow-lg"
          onClick={handleAddToCart}
        >
          <Plus className="h-5 w-5" />
        </Button>
      </div>
    </div>
  );
}
