import { Card, CardContent } from '@/components/ui/card';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';

export default function CollectionsPreviewSection() {
  const collections = [
    {
      name: 'Tops',
      description: 'Elegant and versatile pieces for every occasion',
      gradient: 'from-blush/20 to-lavender/20'
    },
    {
      name: 'One piece',
      description: 'Effortless style in a single statement',
      gradient: 'from-lavender/20 to-ivory/20'
    },
    {
      name: 'Bodycons',
      description: 'Confidence-boosting silhouettes',
      gradient: 'from-ivory/20 to-blush/20'
    },
    {
      name: 'Gowns',
      description: 'Grace and elegance for special moments',
      gradient: 'from-blush/20 to-lavender/20'
    }
  ];

  return (
    <section id="collections" className="py-24 sm:py-32 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            heading="Our Collections"
            description="Discover pieces that celebrate your unique journey"
            className="mb-16"
          />
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {collections.map((collection, index) => (
            <Reveal key={index} delay={index * 75}>
              <Card
                className="group cursor-pointer border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2"
                tabIndex={0}
                role="button"
                aria-label={`View ${collection.name} collection`}
              >
                <CardContent className="p-0">
                  <div
                    className={`h-64 bg-gradient-to-br ${collection.gradient} flex items-center justify-center relative overflow-hidden`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent group-hover:from-background/80 transition-all duration-300"></div>
                    <div className="relative z-10 text-center p-6">
                      <h3 className="text-2xl font-serif text-foreground mb-2 group-hover:scale-105 transition-transform duration-300">
                        {collection.name}
                      </h3>
                      <p className="text-sm text-muted-foreground opacity-90">
                        {collection.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
