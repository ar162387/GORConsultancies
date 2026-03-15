import heroBg from "@/assets/hero-bg.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      />
      <div className="absolute inset-0 bg-primary/80" />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 via-transparent to-primary/90" />

      <div className="relative z-10 container mx-auto px-6 text-center max-w-4xl">
        <div className="animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
          <div className="gold-divider mb-8" />
          <p className="font-heading text-xs font-semibold uppercase tracking-[0.4em] text-secondary mb-6">
            Business Growth Consultancy
          </p>
        </div>

        <h1
          className="font-heading text-4xl md:text-6xl lg:text-7xl font-bold leading-tight mb-8 text-primary-foreground animate-fade-in"
          style={{ animationDelay: "0.5s", animationFillMode: "both" }}
        >
          Where Ambition Meets{" "}
          <span className="text-gradient-gold">Strategic Excellence</span>
        </h1>

        <p
          className="font-body text-lg md:text-xl text-primary-foreground/70 max-w-2xl mx-auto mb-12 leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.8s", animationFillMode: "both" }}
        >
          We architect bespoke growth systems for your business ready to dominate their market.
          Private strategy. Proven frameworks. Transformational results.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in"
          style={{ animationDelay: "1.1s", animationFillMode: "both" }}
        >
          <a href="#contact" className="btn-premium">
            Schedule Your Discovery Call
          </a>
          <a href="#services" className="btn-outline-premium">
            Explore Our Services
          </a>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-secondary/40 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-secondary/60 rounded-full" />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
