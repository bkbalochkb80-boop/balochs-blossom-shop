const Footer = () => (
  <footer id="about" className="bg-primary text-primary-foreground mt-24">
    <div className="store-container py-16 sm:py-20">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-1">
          <h3 className="font-display text-2xl font-bold mb-3">Baloch's Store</h3>
          <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
            Curated goods crafted with intention. Every piece tells a story of sustainable craftsmanship.
          </p>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Shop</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/60">
            <li><a href="#products" className="hover:text-primary-foreground transition-colors">All Products</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Best Sellers</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Company</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/60">
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Our Story</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Sustainability</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Contact</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/80">Support</h4>
          <ul className="space-y-2.5 text-sm text-primary-foreground/60">
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Shipping & Returns</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">FAQ</a></li>
            <li><a href="#" className="hover:text-primary-foreground transition-colors">Size Guide</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-primary-foreground/15 mt-12 pt-8 text-center text-xs text-primary-foreground/50">
        © {new Date().getFullYear()} Baloch's Store. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
