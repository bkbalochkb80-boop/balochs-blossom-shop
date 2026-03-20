import { ShoppingBag, Menu, X } from "lucide-react";
import { useState } from "react";

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
}

const Navbar = ({ cartCount, onCartClick }: NavbarProps) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="store-container flex items-center justify-between h-16 sm:h-20">
        <button
          className="sm:hidden p-2 -ml-2 text-foreground active:scale-95 transition-transform"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Menu"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <div className="flex items-center gap-8">
          <a href="/" className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-foreground">
            Baloch's Store
          </a>
          <div className="hidden sm:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <a href="#products" className="hover:text-foreground transition-colors">Shop</a>
            <a href="#categories" className="hover:text-foreground transition-colors">Categories</a>
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
          </div>
        </div>

        <button
          onClick={onCartClick}
          className="relative p-2 -mr-2 text-foreground hover:text-accent transition-colors active:scale-95"
          aria-label="Cart"
        >
          <ShoppingBag size={22} />
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 w-5 h-5 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center"
              style={{ animation: "scaleIn 0.3s cubic-bezier(0.16,1,0.3,1) both" }}
            >
              {cartCount}
            </span>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="sm:hidden border-t border-border bg-background px-4 py-4 space-y-3"
          style={{ animation: "fadeIn 0.3s cubic-bezier(0.16,1,0.3,1) both" }}
        >
          <a href="#products" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>Shop</a>
          <a href="#categories" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>Categories</a>
          <a href="#about" className="block text-sm font-medium text-foreground" onClick={() => setMobileOpen(false)}>About</a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
