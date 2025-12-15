import { Link } from 'react-router-dom';
import { ArrowLeft, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useCart } from '@/contexts/CartContext';
import { useState } from 'react';
import { toast } from 'sonner';

const Cart = () => {
  const { items, updateQuantity, removeItem, clearCart, getSubtotal, getDeliveryFee, getTotal } = useCart();
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [instructions, setInstructions] = useState('');

  const handleCheckout = () => {
    if (!deliveryAddress.trim()) {
      toast.error('Veuillez entrer votre adresse de livraison');
      return;
    }
    
    toast.success('Commande validée !', {
      description: 'Vous allez recevoir une confirmation par email.',
    });
    clearCart();
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container py-16 text-center">
          <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-muted">
            <ShoppingBag className="h-12 w-12 text-muted-foreground" />
          </div>
          <h1 className="mb-4 font-display text-2xl font-bold text-foreground">
            Votre panier est vide
          </h1>
          <p className="mb-8 text-muted-foreground">
            Découvrez nos restaurants et ajoutez des délicieux plats !
          </p>
          <Link to="/restaurants">
            <Button variant="gradient" size="lg">
              Explorer les restaurants
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="container py-8">
        {/* Back Link */}
        <Link
          to="/restaurants"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Continuer mes achats
        </Link>

        <h1 className="mb-8 font-display text-3xl font-bold text-foreground">
          Mon panier
        </h1>

        <div className="lg:flex lg:gap-8">
          {/* Cart Items */}
          <div className="flex-1 space-y-4">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 rounded-xl bg-card p-4 shadow-sm"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-24 w-24 flex-shrink-0 rounded-lg object-cover"
                />
                <div className="flex flex-1 flex-col">
                  <div className="mb-1 flex items-start justify-between">
                    <div>
                      <h3 className="font-display font-semibold text-foreground">
                        {item.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {item.restaurantName}
                      </p>
                    </div>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="rounded-lg p-1.5 text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-auto flex items-center justify-between">
                    <span className="text-lg font-bold text-foreground">
                      {(item.price * item.quantity).toFixed(2)} €
                    </span>
                    <div className="flex items-center gap-2 rounded-lg border border-border bg-muted/50">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-l-lg transition-colors hover:bg-muted"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center font-medium">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="flex h-8 w-8 items-center justify-center rounded-r-lg transition-colors hover:bg-muted"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {/* Clear Cart */}
            <button
              onClick={clearCart}
              className="flex items-center gap-2 text-sm font-medium text-destructive hover:underline"
            >
              <Trash2 className="h-4 w-4" />
              Vider le panier
            </button>
          </div>

          {/* Order Summary */}
          <aside className="mt-8 lg:mt-0 lg:w-96">
            <div className="sticky top-24 rounded-2xl bg-card p-6 shadow-lg">
              <h2 className="mb-6 font-display text-xl font-bold text-foreground">
                Récapitulatif
              </h2>

              {/* Delivery Address */}
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Adresse de livraison
                </label>
                <Input
                  placeholder="123 Rue de la Paix, Paris"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                />
              </div>

              {/* Instructions */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-medium text-foreground">
                  Instructions (optionnel)
                </label>
                <textarea
                  placeholder="Code porte, étage, etc."
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  className="flex min-h-[80px] w-full rounded-lg border-2 border-input bg-card px-4 py-2 text-sm transition-all focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                />
              </div>

              {/* Totals */}
              <div className="mb-6 space-y-3 border-t border-border pt-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Sous-total</span>
                  <span className="font-medium text-foreground">
                    {getSubtotal().toFixed(2)} €
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Frais de livraison</span>
                  <span className="font-medium text-foreground">
                    {getDeliveryFee().toFixed(2)} €
                  </span>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-3">
                  <span className="text-lg font-bold text-foreground">Total</span>
                  <span className="text-lg font-bold text-primary">
                    {getTotal().toFixed(2)} €
                  </span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                variant="gradient"
                size="lg"
                className="w-full"
                onClick={handleCheckout}
              >
                Valider la commande
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                En validant, vous acceptez nos conditions générales de vente
              </p>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Cart;
