import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Header } from '@/components/layout/Header';
import { RestaurantCard } from '@/components/features/RestaurantCard';
import { CuisineFilter } from '@/components/features/CuisineFilter';
import { restaurants } from '@/data/mockData';
import { useState } from 'react';

const features = [
  {
    icon: Truck,
    title: "Livraison rapide",
    description: "Recevez vos repas en moins de 30 minutes"
  },
  {
    icon: Shield,
    title: "Paiement sécurisé",
    description: "Vos transactions sont 100% protégées"
  },
  {
    icon: Clock,
    title: "Service 24/7",
    description: "Commandez à tout moment de la journée"
  }
];

const Index = () => {
  const [selectedCuisine, setSelectedCuisine] = useState('all');
  const featuredRestaurants = restaurants.filter(r => r.featured);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-background to-secondary/5" />
        <div className="absolute -right-40 -top-40 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 h-80 w-80 rounded-full bg-secondary/10 blur-3xl" />
        
        <div className="container relative py-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-2 text-sm font-medium text-primary">
              <span className="animate-pulse-slow">🔥</span>
              <span>Plus de 100 restaurants partenaires</span>
            </div>
            
            <h1 className="mb-6 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl lg:text-7xl">
              Vos plats préférés,{' '}
              <span className="text-gradient">livrés chez vous</span>
            </h1>
            
            <p className="mb-8 text-lg text-muted-foreground md:text-xl">
              Découvrez les meilleurs restaurants de votre ville et faites-vous livrer
              en quelques clics. Rapide, simple et délicieux.
            </p>
            
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link to="/restaurants">
                <Button variant="gradient" size="xl" className="gap-2">
                  Explorer les restaurants
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="outline" size="xl">
                  Créer un compte
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="border-y border-border bg-card py-12">
        <div className="container">
          <div className="grid gap-8 sm:grid-cols-3">
            {features.map((feature, index) => (
              <div
                key={index}
                className="flex flex-col items-center text-center"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/10">
                  <feature.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mb-2 font-display text-lg font-bold text-foreground">
                  {feature.title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Restaurants */}
      <section className="py-16">
        <div className="container">
          <div className="mb-8 flex items-center justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold text-foreground md:text-3xl">
                Restaurants populaires 🔥
              </h2>
              <p className="mt-1 text-muted-foreground">
                Les favoris de nos clients
              </p>
            </div>
            <Link to="/restaurants">
              <Button variant="ghost" className="gap-2">
                Voir tout
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {/* Cuisine Filter */}
          <div className="mb-8">
            <CuisineFilter
              selected={selectedCuisine}
              onSelect={setSelectedCuisine}
            />
          </div>

          {/* Restaurant Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {featuredRestaurants.map((restaurant, index) => (
              <div
                key={restaurant.id}
                className="animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <RestaurantCard restaurant={restaurant} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16">
        <div className="container">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-primary to-[hsl(350,100%,65%)] p-8 md:p-12 lg:p-16">
            <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
            <div className="absolute -bottom-20 -left-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
            
            <div className="relative mx-auto max-w-2xl text-center">
              <h2 className="mb-4 font-display text-3xl font-bold text-primary-foreground md:text-4xl">
                Téléchargez notre app mobile
              </h2>
              <p className="mb-8 text-lg text-primary-foreground/80">
                Commandez encore plus facilement depuis votre smartphone.
                Disponible sur iOS et Android.
              </p>
              <div className="flex flex-col gap-4 sm:flex-row sm:justify-center">
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="gap-2 bg-card text-foreground hover:bg-card/90"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  App Store
                </Button>
                <Button 
                  variant="secondary" 
                  size="lg"
                  className="gap-2 bg-card text-foreground hover:bg-card/90"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 01-.61-.92V2.734a1 1 0 01.609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 010 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                  </svg>
                  Google Play
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary">
                <span className="text-xl">🍽️</span>
              </div>
              <span className="font-display text-xl font-bold">
                Deliv<span className="text-primary">Eat</span>
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2024 DelivEat. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
