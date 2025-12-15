import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const result = await login(email, password);
    setLoading(false);

    if (result.success) {
      toast.success('Connexion réussie !');
      // Get user from localStorage to check role
      const savedUser = localStorage.getItem('user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        switch (user.role) {
          case 'restaurant':
            navigate('/restaurant/dashboard');
            break;
          case 'livreur':
            navigate('/livreur/dashboard');
            break;
          case 'admin':
            navigate('/admin/dashboard');
            break;
          default:
            navigate('/');
        }
      } else {
        navigate('/');
      }
    } else {
      toast.error(result.error || 'Email ou mot de passe incorrect');
    }
  };

  return (
    <div className="flex min-h-screen">
      {/* Left side - Form */}
      <div className="flex flex-1 flex-col justify-center px-6 py-12 lg:px-8">
        <div className="mx-auto w-full max-w-md">
          {/* Logo */}
          <Link to="/" className="mb-8 flex items-center justify-center gap-2">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary shadow-lg">
              <span className="text-2xl">🍽️</span>
            </div>
            <span className="font-display text-2xl font-bold text-foreground">
              Deliv<span className="text-primary">Eat</span>
            </span>
          </Link>

          <h1 className="mb-2 text-center font-display text-3xl font-bold text-foreground">
            Bon retour !
          </h1>
          <p className="mb-8 text-center text-muted-foreground">
            Connectez-vous pour accéder à votre compte
          </p>

          {/* Demo credentials */}
          <div className="mb-6 rounded-lg bg-muted/50 p-4 text-sm space-y-2">
            <p className="font-medium text-foreground">Identifiants démo :</p>
            <div className="grid grid-cols-2 gap-2 text-muted-foreground">
              <div>
                <p className="font-medium text-foreground">👤 Client</p>
                <p>client@demo.com</p>
              </div>
              <div>
                <p className="font-medium text-foreground">🏪 Restaurant</p>
                <p>restaurant@demo.com</p>
              </div>
              <div>
                <p className="font-medium text-foreground">🚴 Livreur</p>
                <p>livreur@demo.com</p>
              </div>
              <div>
                <p className="font-medium text-foreground">👨‍💼 Admin</p>
                <p>admin@demo.com</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground pt-2">Mot de passe: demo123</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type="email"
                  placeholder="votre@email.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-12"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-sm font-medium text-foreground">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-12 pr-12"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Forgot Password */}
            <div className="text-right">
              <Link
                to="#"
                className="text-sm font-medium text-primary hover:underline"
              >
                Mot de passe oublié ?
              </Link>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              variant="gradient"
              size="lg"
              className="w-full"
              disabled={loading}
            >
              {loading ? 'Connexion...' : 'Se connecter'}
            </Button>
          </form>

          {/* Register Link */}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Pas encore de compte ?{' '}
            <Link
              to="/register"
              className="font-medium text-primary hover:underline"
            >
              Créer un compte
            </Link>
          </p>
        </div>
      </div>

      {/* Right side - Image */}
      <div className="relative hidden flex-1 lg:block">
        <div className="absolute inset-0 bg-gradient-to-br from-primary to-[hsl(350,100%,65%)]" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1200&q=80')] bg-cover bg-center opacity-20" />
        <div className="absolute inset-0 flex items-center justify-center p-12">
          <div className="max-w-lg text-center text-primary-foreground">
            <h2 className="mb-4 font-display text-4xl font-bold">
              Vos plats préférés à portée de clic
            </h2>
            <p className="text-lg text-primary-foreground/80">
              Rejoignez des milliers d'utilisateurs qui font confiance à DelivEat
              pour leurs repas quotidiens.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
