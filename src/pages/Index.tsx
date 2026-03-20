import { useState, useMemo } from "react";
import Navbar from "@/components/store/Navbar";
import HeroSection from "@/components/store/HeroSection";
import ProductCard from "@/components/store/ProductCard";
import CategoryFilter from "@/components/store/CategoryFilter";
import CartDrawer from "@/components/store/CartDrawer";
import Footer from "@/components/store/Footer";
import { useCart } from "@/hooks/use-cart";
import { products, type Category } from "@/lib/store-data";

const Index = () => {
  const [activeCategory, setActiveCategory] = useState<Category>("All");
  const cart = useCart();

  const filtered = useMemo(
    () =>
      activeCategory === "All"
        ? products
        : products.filter((p) => p.category === activeCategory),
    [activeCategory]
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar cartCount={cart.totalItems} onCartClick={() => cart.setIsOpen(true)} />
      <HeroSection />

      <section id="products" className="store-container py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-foreground mb-2 text-balance">
              Our Collection
            </h2>
            <p className="text-muted-foreground text-lg">
              {filtered.length} {filtered.length === 1 ? "product" : "products"}
            </p>
          </div>
          <CategoryFilter active={activeCategory} onChange={setActiveCategory} />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((product, i) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={cart.addItem}
              index={i}
            />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p className="text-lg">No products in this category yet.</p>
          </div>
        )}
      </section>

      <section className="store-container pb-16">
        <div className="bg-secondary rounded-2xl p-8 sm:p-12 lg:p-16 text-center"
          style={{ animation: "fadeUp 0.6s cubic-bezier(0.16,1,0.3,1) both" }}
        >
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-secondary-foreground mb-3 text-balance">
            Join the Baloch's Community
          </h2>
          <p className="text-muted-foreground max-w-md mx-auto mb-6">
            Get early access to new arrivals and exclusive offers.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-4 py-3 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring text-sm"
            />
            <button className="px-6 py-3 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:brightness-110 active:scale-[0.97] transition-all duration-200">
              Subscribe
            </button>
          </form>
        </div>
      </section>

      <Footer />

      <CartDrawer
        isOpen={cart.isOpen}
        onClose={() => cart.setIsOpen(false)}
        items={cart.items}
        onRemove={cart.removeItem}
        onUpdateQty={cart.updateQuantity}
        total={cart.totalPrice}
      />
    </div>
  );
};

export default Index;
