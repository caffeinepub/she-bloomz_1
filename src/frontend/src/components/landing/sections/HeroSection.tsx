import { Button } from '@/components/ui/button';
import Reveal from '../Reveal';

export default function HeroSection() {
  const scrollToCollections = () => {
    const element = document.getElementById('collections');
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="/assets/generated/shebloomz-hero-bg.dim_1920x1080.png"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/70 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20 pb-16">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Logo */}
          <Reveal>
            <div className="flex justify-center mb-8">
              <img
                src="/assets/brand/shebloomz-logo.jpeg"
                alt="She Bloomz"
                className="h-32 sm:h-40 w-auto object-contain"
              />
            </div>
          </Reveal>

          {/* Tagline */}
          <Reveal delay={100}>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-foreground tracking-tight leading-tight">
              Rise in Style
            </h1>
          </Reveal>

          {/* Supporting Copy */}
          <Reveal delay={200}>
            <p className="text-lg sm:text-xl md:text-2xl text-foreground/80 max-w-2xl mx-auto leading-relaxed font-light">
              Celebrating women's growth, confidence, and individuality through fashion
            </p>
          </Reveal>

          {/* CTA */}
          <Reveal delay={300}>
            <div className="pt-8">
              <Button
                onClick={scrollToCollections}
                size="lg"
                className="px-8 py-6 text-base font-medium rounded-full shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Explore Collections
              </Button>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Decorative Bottom Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
}
