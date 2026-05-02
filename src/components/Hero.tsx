import heroBg from "@/assets/hero-bg.jpg";

const SteamLine = ({ className }: { className?: string }) => (
  <div className={`absolute w-1 rounded-full bg-foreground/20 blur-[2px] ${className}`} />
);

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background image */}
      <img
        src={heroBg}
        alt="Coffee shop ambiance"
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-background/70" />

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 flex flex-col items-center text-center">
        {/* Floating coffee cup with steam */}
        <div className="animate-float mb-8 relative">
          <div className="relative">
            {/* Steam lines */}
            <SteamLine className="h-8 left-[30%] -top-10 animate-steam" />
            <SteamLine className="h-10 left-[50%] -top-12 animate-steam-delayed" />
            <SteamLine className="h-7 left-[70%] -top-9 animate-steam-slow" />
            {/* Cup emoji */}
            <span className="text-7xl md:text-8xl select-none" role="img" aria-label="Coffee cup">
              ☕
            </span>
          </div>
        </div>

        <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 animate-fade-up">
          Crafted with <span className="text-primary italic">Passion</span>
        </h1>
        <p className="font-body text-lg md:text-xl text-muted-foreground max-w-xl mb-8 animate-fade-up" style={{ animationDelay: "0.2s" }}>
          Premium artisan coffee, handcrafted pastries, and an ambiance that feels like home.
        </p>
        <div className="flex gap-4 animate-fade-up" style={{ animationDelay: "0.4s" }}>
          <a
            href="#menu"
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-body font-semibold hover:bg-primary/90 transition-all hover:scale-105"
          >
            View Menu
          </a>
          <a
            href="#about"
            className="px-8 py-3 rounded-lg border border-border text-foreground font-body font-semibold hover:bg-secondary transition-all hover:scale-105"
          >
            Our Story
          </a>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default Hero;
