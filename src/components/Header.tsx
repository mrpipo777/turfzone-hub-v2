import { Link, useLocation } from 'react-router-dom';
import { ShoppingCart, Menu, X, MapPin, ShoppingBag, User, LogIn } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { useCart } from '@/context/CartContext';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { getItemCount, openCart } = useCart();
  const { user, loading } = useAuth();
  const location = useLocation();
  const itemCount = getItemCount();

  const isActive = (path: string) => location.pathname === path;
  const isShopActive = location.pathname.startsWith('/shop');

  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-gradient-turf rounded-xl flex items-center justify-center shadow-glow group-hover:scale-105 transition-transform">
              <span className="text-primary-foreground font-bold text-lg">TZ</span>
            </div>
            <span className="font-bold text-xl text-foreground hidden sm:block">
              Turf<span className="text-primary">Zone</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            <Link
              to="/"
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                isActive('/') ? "bg-accent text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <MapPin className="w-4 h-4" />
              Book Venue
            </Link>
            <Link
              to="/shop"
              className={cn(
                "px-4 py-2 rounded-lg font-medium transition-colors flex items-center gap-2",
                isShopActive ? "bg-accent text-primary" : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <ShoppingBag className="w-4 h-4" />
              FootStore
            </Link>
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="relative"
              onClick={openCart}
            >
              <ShoppingCart className="w-5 h-5" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground text-xs font-bold rounded-full flex items-center justify-center animate-scale-in">
                  {itemCount}
                </span>
              )}
            </Button>

            {/* Auth button */}
            {!loading && (
              <Link to={user ? '/account' : '/auth'}>
                <Button variant={user ? 'ghost' : 'default'} size="sm" className="hidden md:flex">
                  {user ? (
                    <>
                      <User className="w-4 h-4 mr-2" />
                      Account
                    </>
                  ) : (
                    <>
                      <LogIn className="w-4 h-4 mr-2" />
                      Sign In
                    </>
                  )}
                </Button>
                <Button variant="ghost" size="icon" className="md:hidden">
                  {user ? <User className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                </Button>
              </Link>
            )}

            {/* Mobile menu button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <nav className="md:hidden py-4 border-t border-border animate-fade-up">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-3",
                  isActive('/') ? "bg-accent text-primary" : "text-muted-foreground"
                )}
              >
                <MapPin className="w-5 h-5" />
                Book Venue
              </Link>
              <Link
                to="/shop"
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                  "px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-3",
                  isShopActive ? "bg-accent text-primary" : "text-muted-foreground"
                )}
              >
                <ShoppingBag className="w-5 h-5" />
                FootStore
              </Link>
              <Link
                to={user ? '/account' : '/auth'}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 rounded-lg font-medium transition-colors flex items-center gap-3 text-muted-foreground"
              >
                {user ? <User className="w-5 h-5" /> : <LogIn className="w-5 h-5" />}
                {user ? 'My Account' : 'Sign In'}
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
