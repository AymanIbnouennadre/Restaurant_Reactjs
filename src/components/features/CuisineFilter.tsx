import { cn } from '@/lib/utils';
import { cuisineTypes } from '@/data/mockData';

interface CuisineFilterProps {
  selected: string;
  onSelect: (id: string) => void;
}

export function CuisineFilter({ selected, onSelect }: CuisineFilterProps) {
  return (
    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
      {cuisineTypes.map((cuisine) => (
        <button
          key={cuisine.id}
          onClick={() => onSelect(cuisine.id)}
          className={cn(
            "flex flex-shrink-0 items-center gap-2 rounded-full border-2 px-5 py-2.5 text-sm font-medium transition-all duration-200",
            selected === cuisine.id
              ? "border-primary bg-primary text-primary-foreground shadow-md"
              : "border-border bg-card text-foreground hover:border-primary/50 hover:bg-accent"
          )}
        >
          <span className="text-lg">{cuisine.icon}</span>
          <span>{cuisine.name}</span>
        </button>
      ))}
    </div>
  );
}
