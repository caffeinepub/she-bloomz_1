import { Heart } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

export default function Footer() {
  return (
    <footer className="bg-muted/30 border-t border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-6">
          {/* Logo and Tagline */}
          <div className="space-y-3">
            <img
              src="/assets/brand/shebloomz-logo.jpeg"
              alt="She Bloomz"
              className="h-16 w-auto object-contain mx-auto"
            />
            <p className="text-lg font-serif text-foreground">Rise in Style</p>
          </div>

          {/* Divider */}
          <div className="flex justify-center py-2">
            <Separator className="max-w-xs" />
          </div>

          {/* Copyright and Attribution */}
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>© 2026 She Bloomz. All rights reserved.</p>
            <p className="flex items-center justify-center gap-1.5">
              Built with{' '}
              <Heart className="h-4 w-4 text-primary fill-primary inline-block" aria-hidden="true" />{' '}
              using{' '}
              <a
                href="https://caffeine.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background rounded-sm transition-all"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
