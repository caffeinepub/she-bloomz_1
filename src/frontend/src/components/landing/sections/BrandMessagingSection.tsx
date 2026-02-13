import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, TrendingUp, Heart } from 'lucide-react';
import SectionHeading from '../SectionHeading';
import Reveal from '../Reveal';

export default function BrandMessagingSection() {
  const messages = [
    {
      icon: Heart,
      title: 'Why She Bloomz Exists',
      subtitle: 'Our Cause',
      content:
        'Women today are confident, ambitious, and expressive — but they often struggle to find clothing that truly reflects both their strength and femininity. Many brands either focus only on trends or only on comfort, ignoring the emotional connection women seek with what they wear. She Bloomz exists to celebrate women\'s growth, confidence, and individuality through fashion.',
      accent: 'blush'
    },
    {
      icon: TrendingUp,
      title: 'What\'s Missing in the Market',
      subtitle: 'The Gap We Fill',
      content:
        'Too many women\'s clothing brands are either mass-produced and generic, or expensive but emotionally disconnected. Very few brands focus on women\'s inner growth, combine modern fashion with empowerment, and speak directly to everyday women who are rising in life. The market lacks a women-centric fashion brand that blends modern design with a message of confidence, growth, and self-rise.',
      accent: 'lavender'
    },
    {
      icon: Sparkles,
      title: 'The Emotional Connection',
      subtitle: 'Our Story',
      content:
        'Every woman starts somewhere. She faces doubts, challenges, and expectations — but with time, courage, and self-belief, she blooms. She Bloomz represents that journey: from quiet confidence to bold expression, from hesitation to rising in style, from being unnoticed to standing out gracefully. Just like a flower, she doesn\'t compete — she blooms.',
      accent: 'ivory'
    }
  ];

  return (
    <section
      id="messaging"
      className="relative py-24 sm:py-32"
      style={{
        backgroundImage: 'url(/assets/generated/shebloomz-pattern.dim_1024x1024.png)',
        backgroundSize: '400px 400px',
        backgroundRepeat: 'repeat',
        backgroundBlendMode: 'soft-light',
        backgroundColor: 'oklch(var(--muted) / 0.3)'
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background/80"></div>
      
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            heading="The She Bloomz Journey"
            description="Discover the story behind our brand and what makes us different"
            className="mb-16"
          />
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {messages.map((message, index) => {
            const Icon = message.icon;
            return (
              <Reveal key={index} delay={index * 100}>
                <Card
                  className="h-full border-none shadow-md hover:shadow-xl transition-all duration-300 bg-card/90 backdrop-blur-sm group"
                >
                  <CardHeader className="text-center pb-4">
                    <div className="flex justify-center mb-4">
                      <div className="p-4 rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                        <Icon className="h-8 w-8 text-primary" />
                      </div>
                    </div>
                    <div className="text-sm font-medium text-primary mb-2 tracking-wide uppercase">
                      {message.subtitle}
                    </div>
                    <CardTitle className="text-2xl font-serif leading-tight">
                      {message.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {message.content}
                    </p>
                  </CardContent>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
