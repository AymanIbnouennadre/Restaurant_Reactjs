import { useState } from 'react';
import { 
  Plus,
  Edit,
  Trash2,
  Search,
  ToggleLeft,
  ToggleRight,
  Leaf,
  Flame
} from 'lucide-react';
import { RestaurantLayout } from '@/components/layout/RestaurantLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { menuItems, restaurants } from '@/data/mockData';
import { useAuth } from '@/contexts/AuthContext';
import { MenuItem } from '@/types';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from 'sonner';

export default function RestaurantMenu() {
  const { user } = useAuth();
  const restaurant = restaurants.find(r => r.ownerId === user?.id) || restaurants[0];
  const [items, setItems] = useState<MenuItem[]>(menuItems[restaurant.id] || []);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    image: '',
    category: '',
    vegetarian: false,
    spicy: false,
  });

  const categories = ['all', ...new Set(items.map(item => item.category))];
  
  const filteredItems = items.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleAvailability = (itemId: string) => {
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, available: !item.available } : item
    ));
    toast.success('Disponibilité mise à jour');
  };

  const handleAddItem = () => {
    const newItem: MenuItem = {
      id: `new-${Date.now()}`,
      name: formData.name,
      description: formData.description,
      price: parseFloat(formData.price),
      image: formData.image || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80',
      category: formData.category,
      vegetarian: formData.vegetarian,
      spicy: formData.spicy,
      available: true,
      restaurantId: restaurant.id,
    };
    setItems(prev => [...prev, newItem]);
    setIsAddDialogOpen(false);
    resetForm();
    toast.success('Plat ajouté avec succès');
  };

  const handleEditItem = () => {
    if (!editingItem) return;
    setItems(prev => prev.map(item => 
      item.id === editingItem.id 
        ? {
            ...item,
            name: formData.name,
            description: formData.description,
            price: parseFloat(formData.price),
            image: formData.image,
            category: formData.category,
            vegetarian: formData.vegetarian,
            spicy: formData.spicy,
          }
        : item
    ));
    setEditingItem(null);
    resetForm();
    toast.success('Plat modifié avec succès');
  };

  const handleDeleteItem = (itemId: string) => {
    setItems(prev => prev.filter(item => item.id !== itemId));
    toast.success('Plat supprimé');
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      image: '',
      category: '',
      vegetarian: false,
      spicy: false,
    });
  };

  const openEditDialog = (item: MenuItem) => {
    setEditingItem(item);
    setFormData({
      name: item.name,
      description: item.description,
      price: item.price.toString(),
      image: item.image,
      category: item.category,
      vegetarian: item.vegetarian || false,
      spicy: item.spicy || false,
    });
  };

  return (
    <RestaurantLayout currentPage="menu">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground lg:text-3xl">
              Gestion du Menu
            </h1>
            <p className="text-muted-foreground">
              {items.length} plats • {items.filter(i => i.available).length} disponibles
            </p>
          </div>
          
          <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2">
                <Plus className="h-4 w-4" />
                Ajouter un plat
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Ajouter un plat</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <Input
                  placeholder="Nom du plat"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                />
                <Input
                  placeholder="Description"
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                />
                <Input
                  type="number"
                  step="0.01"
                  placeholder="Prix (€)"
                  value={formData.price}
                  onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                />
                <Input
                  placeholder="URL de l'image"
                  value={formData.image}
                  onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                />
                <Input
                  placeholder="Catégorie"
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                />
                <div className="flex gap-4">
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.vegetarian}
                      onChange={(e) => setFormData({ ...formData, vegetarian: e.target.checked })}
                      className="rounded"
                    />
                    <span className="text-sm">Végétarien</span>
                  </label>
                  <label className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={formData.spicy}
                      onChange={(e) => setFormData({ ...formData, spicy: e.target.checked })}
                      className="rounded"
                    />
                    <span className="text-sm">Épicé</span>
                  </label>
                </div>
                <Button onClick={handleAddItem} className="w-full">
                  Ajouter
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Filters */}
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Rechercher un plat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
              >
                {category === 'all' ? 'Tous' : category}
              </Button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <Card key={item.id} className={cn(!item.available && "opacity-60")}>
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-40 w-full object-cover rounded-t-lg"
                  />
                  <div className="absolute top-2 right-2 flex gap-1">
                    {item.vegetarian && (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-success text-success-foreground">
                        <Leaf className="h-4 w-4" />
                      </span>
                    )}
                    {item.spicy && (
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-destructive text-destructive-foreground">
                        <Flame className="h-4 w-4" />
                      </span>
                    )}
                  </div>
                  {!item.available && (
                    <div className="absolute inset-0 flex items-center justify-center bg-foreground/50 rounded-t-lg">
                      <span className="rounded-full bg-card px-3 py-1 text-sm font-medium">
                        Indisponible
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-medium text-foreground">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{item.category}</p>
                    </div>
                    <span className="text-lg font-bold text-primary">{item.price.toFixed(2)}€</span>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2 mb-4">{item.description}</p>
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => toggleAvailability(item.id)}
                      className="flex items-center gap-2 text-sm"
                    >
                      {item.available ? (
                        <>
                          <ToggleRight className="h-6 w-6 text-success" />
                          <span className="text-success">Disponible</span>
                        </>
                      ) : (
                        <>
                          <ToggleLeft className="h-6 w-6 text-muted-foreground" />
                          <span className="text-muted-foreground">Indisponible</span>
                        </>
                      )}
                    </button>
                    <div className="flex gap-1">
                      <Dialog open={editingItem?.id === item.id} onOpenChange={(open) => !open && setEditingItem(null)}>
                        <DialogTrigger asChild>
                          <Button 
                            size="icon" 
                            variant="ghost"
                            onClick={() => openEditDialog(item)}
                          >
                            <Edit className="h-4 w-4" />
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Modifier le plat</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4 pt-4">
                            <Input
                              placeholder="Nom du plat"
                              value={formData.name}
                              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                            <Input
                              placeholder="Description"
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                            <Input
                              type="number"
                              step="0.01"
                              placeholder="Prix (€)"
                              value={formData.price}
                              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                            />
                            <Input
                              placeholder="URL de l'image"
                              value={formData.image}
                              onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            />
                            <Input
                              placeholder="Catégorie"
                              value={formData.category}
                              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                            />
                            <div className="flex gap-4">
                              <label className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={formData.vegetarian}
                                  onChange={(e) => setFormData({ ...formData, vegetarian: e.target.checked })}
                                  className="rounded"
                                />
                                <span className="text-sm">Végétarien</span>
                              </label>
                              <label className="flex items-center gap-2">
                                <input
                                  type="checkbox"
                                  checked={formData.spicy}
                                  onChange={(e) => setFormData({ ...formData, spicy: e.target.checked })}
                                  className="rounded"
                                />
                                <span className="text-sm">Épicé</span>
                              </label>
                            </div>
                            <Button onClick={handleEditItem} className="w-full">
                              Enregistrer
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>
                      <Button 
                        size="icon" 
                        variant="ghost"
                        onClick={() => handleDeleteItem(item.id)}
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </RestaurantLayout>
  );
}
