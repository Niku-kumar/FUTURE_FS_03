import { ArrowRight, MapPin, Clock, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-hero overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '1s' }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8 animate-fade-in">
            <Shield className="w-4 h-4" />
            <span className="text-sm font-semibold">Safe. Reliable. Affordable.</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-slide-up">
            Your Ride,{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Just a Tap Away
            </span>
          </h1>

          <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto animate-slide-up" style={{ animationDelay: '0.1s' }}>
            Experience the future of urban mobility. Book rides in seconds, track in real-time, and travel with confidence.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <Button size="lg" className="bg-gradient-primary hover:opacity-90 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all">
              Book a Ride
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-full border-2">
              Become a Driver
            </Button>
          </div>

          {/* Quick stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto animate-fade-in" style={{ animationDelay: '0.3s' }}>
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-primary/10 p-3 rounded-full">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-2">500+</h3>
              <p className="text-muted-foreground">Cities Covered</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-accent/10 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-accent-foreground" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-2">&lt;2 min</h3>
              <p className="text-muted-foreground">Average Wait Time</p>
            </div>

            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="flex items-center justify-center mb-3">
                <div className="bg-primary/10 p-3 rounded-full">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
              </div>
              <h3 className="text-3xl font-bold mb-2">4.8★</h3>
              <p className="text-muted-foreground">Safety Rating</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
