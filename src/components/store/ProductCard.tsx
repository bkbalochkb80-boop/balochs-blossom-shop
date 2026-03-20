import { Star, Plus } from "lucide-react";
import type { Product } from "@/lib/store-data";

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  index: number;
}

const ProductCard = ({ product, onAddToCart, index }: ProductCardProps) => (
  <div
    className="group bg-card rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300"
    style={{ animation: `fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) ${0.1 + index * 0.08}s both` }}
  >
    <div className="relative aspect-[5/6] overflow-hidden bg-muted">
      <img
        src={product.image}
        alt={product.name}
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <button
        onClick={() => onAddToCart(product)}
        className="absolute bottom-3 right-3 w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300 hover:bg-accent active:scale-90 shadow-lg"
        aria-label={`Add ${product.name} to cart`}
      >
        <Plus size={18} />
      </button>
    </div>
    <div className="p-4 sm:p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1.5">
        {product.category}
      </p>
      <h3 className="font-display text-lg font-semibold text-card-foreground mb-1 leading-snug">
        {product.name}
      </h3>
      <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{product.description}</p>
      <div className="flex items-center justify-between">
        <span className="text-lg font-bold text-foreground tabular-nums">${product.price}</span>
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          <Star size={14} className="fill-accent text-accent" />
          <span className="tabular-nums">{product.rating}</span>
          <span className="text-xs">({product.reviews})</span>
        </div>
      </div>
    </div>
  </div>
);

export default ProductCard;
