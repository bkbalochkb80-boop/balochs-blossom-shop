import heroImage from "@/assets/hero-store.jpg";

const HeroSection = () => (
  <section className="relative overflow-hidden">
    <div className="absolute inset-0">
      <img
        src={heroImage}
        alt="Baloch's Store interior"
        className="w-full h-full object-cover"
        loading="eager"
      />
      <div className="absolute inset-0 bg-foreground/50" />
    </div>
    <div className="relative store-container py-28 sm:py-40 lg:py-52">
      <div className="max-w-xl" style={{ animation: "fadeUp 0.8s cubic-bezier(0.16,1,0.3,1) 0.2s both" }}>
        <p className="text-sm font-semibold uppercase tracking-widest text-secondary/80 mb-4">
          Curated Collection
        </p>
        <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground leading-[1.1] text-balance mb-6">
          Thoughtfully Made, Beautifully Worn
        </h1>
        <p className="text-lg text-secondary/90 max-w-md mb-8 leading-relaxed">
          Discover our hand-picked selection of sustainable goods crafted with intention and care.
        </p>
        <a
          href="#products"
          className="inline-flex items-center px-7 py-3.5 bg-accent text-accent-foreground font-semibold text-sm rounded-lg hover:brightness-110 active:scale-[0.97] transition-all duration-200 shadow-lg shadow-accent/25"
        >
          Shop Now
        </a>
      </div>
    </div>
  </section>
);

export default HeroSection;
