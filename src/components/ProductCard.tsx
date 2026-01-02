import { Star, ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Product, useCart } from '@/context/CartContext';
import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';

interface ProductCardProps {
  product: Product;
}

const ProductCard = ({ product }: ProductCardProps) => {
  const { addToCart } = useCart();

  const hasDiscount = product.originalPrice && product.originalPrice > product.price;
  const discountPercent = hasDiscount
    ? Math.round(((product.originalPrice! - product.price) / product.originalPrice!) * 100)
    : 0;

  return (
    <div className="group bg-card rounded-2xl overflow-hidden shadow-turf hover:shadow-turf-lg transition-all duration-300 animate-fade-up">
      {/* Image */}
      <Link to={`/shop/${product.id}`} className="block relative overflow-hidden">
        <div className="aspect-square bg-secondary">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-destructive text-destructive-foreground text-xs font-bold px-2 py-1 rounded-lg">
            -{discountPercent}%
          </span>
        )}
        {!product.inStock && (
          <div className="absolute inset-0 bg-background/80 flex items-center justify-center">
            <span className="font-semibold text-muted-foreground">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs font-medium text-muted-foreground uppercase tracking-wide">
            {product.brand}
          </span>
          <div className="flex items-center gap-1">
            <Star className="w-3 h-3 fill-turf-warning text-turf-warning" />
            <span className="text-xs font-medium">{product.rating}</span>
          </div>
        </div>

        <Link to={`/shop/${product.id}`}>
          <h3 className="font-semibold text-sm mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg">{product.price} MAD</span>
            {hasDiscount && (
              <span className="text-sm text-muted-foreground line-through">
                {product.originalPrice} MAD
              </span>
            )}
          </div>
          <Button
            size="sm"
            variant="ghost"
            className={cn(
              "h-9 w-9 p-0 rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground",
              !product.inStock && "opacity-50 pointer-events-none"
            )}
            onClick={() => addToCart(product)}
            disabled={!product.inStock}
          >
            <ShoppingCart className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
