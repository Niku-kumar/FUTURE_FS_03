import { Button } from '@/components/ui/button';
import { Smartphone, Star, Download } from 'lucide-react';

const AppDownload = () => {
  return (
    <section className="py-24 bg-gradient-hero overflow-hidden relative">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-8 animate-slide-up">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full">
                <Download className="w-4 h-4" />
                <span className="text-sm font-semibold">Download Now</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Get the Ola App for the Best{' '}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  Experience
                </span>
              </h2>

              <p className="text-xl text-muted-foreground">
                Download the Ola app and enjoy seamless booking, real-time tracking, and exclusive offers. Available on iOS and Android.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <div className="text-3xl font-bold">10M+</div>
                  <div className="text-muted-foreground">Downloads</div>
                </div>
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-3xl font-bold">4.8</span>
                    <Star className="w-6 h-6 fill-accent text-accent" />
                  </div>
                  <div className="text-muted-foreground">App Rating</div>
                </div>
              </div>

              {/* Download buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-foreground text-background hover:opacity-90 gap-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Download on the</div>
                    <div className="font-semibold">App Store</div>
                  </div>
                </Button>

                <Button size="lg" variant="outline" className="border-2 gap-3">
                  <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3.609 1.814L13.792 12 3.61 22.186a.996.996 0 0 1-.61-.92V2.734a1 1 0 0 1 .609-.92zm10.89 10.893l2.302 2.302-10.937 6.333 8.635-8.635zm3.199-3.198l2.807 1.626a1 1 0 0 1 0 1.73l-2.808 1.626L15.206 12l2.492-2.491zM5.864 2.658L16.802 8.99l-2.303 2.303-8.635-8.635z"/>
                  </svg>
                  <div className="text-left">
                    <div className="text-xs">Get it on</div>
                    <div className="font-semibold">Google Play</div>
                  </div>
                </Button>
              </div>
            </div>

            {/* Right mockup */}
            <div className="relative animate-fade-in" style={{ animationDelay: '0.2s' }}>
              <div className="relative w-full max-w-md mx-auto">
                <div className="absolute inset-0 bg-gradient-primary rounded-[3rem] blur-2xl opacity-30 animate-pulse-glow" />
                <div className="relative bg-gradient-to-br from-foreground to-foreground/90 rounded-[3rem] p-4 shadow-2xl">
                  <div className="bg-background rounded-[2.5rem] overflow-hidden aspect-[9/19]">
                    {/* Mock phone screen */}
                    <div className="w-full h-full bg-gradient-hero p-6 flex flex-col">
                      <div className="flex items-center justify-between mb-8">
                        <div className="text-sm font-semibold">9:41</div>
                        <div className="flex gap-1">
                          <div className="w-4 h-4 bg-foreground/20 rounded" />
                          <div className="w-4 h-4 bg-foreground/20 rounded" />
                          <div className="w-4 h-4 bg-foreground/20 rounded" />
                        </div>
                      </div>
                      <div className="flex-grow flex items-center justify-center">
                        <Smartphone className="w-24 h-24 text-primary/20" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppDownload;
