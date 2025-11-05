import { Smartphone, DollarSign, Clock, Shield, Star, Zap } from 'lucide-react';

const features = [
  {
    icon: Smartphone,
    title: 'Easy Booking',
    description: 'Book rides in seconds with our intuitive app. Your ride is just a tap away.',
    color: 'primary',
  },
  {
    icon: DollarSign,
    title: 'Transparent Pricing',
    description: 'Know your fare upfront. No hidden charges, no surprises.',
    color: 'accent',
  },
  {
    icon: Clock,
    title: 'Quick Arrival',
    description: 'Average wait time under 2 minutes. Get where you need to go, fast.',
    color: 'primary',
  },
  {
    icon: Shield,
    title: 'Safe & Secure',
    description: 'Verified drivers, GPS tracking, and 24/7 support for your safety.',
    color: 'accent',
  },
  {
    icon: Star,
    title: 'Top-Rated Drivers',
    description: 'All our drivers are carefully vetted and highly rated by passengers.',
    color: 'primary',
  },
  {
    icon: Zap,
    title: 'Real-Time Tracking',
    description: 'Track your ride in real-time and share your trip with loved ones.',
    color: 'accent',
  },
];

const Features = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Why Choose{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Ola
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Experience the best in modern ride-sharing with features designed for your comfort and convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="group bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 animate-fade-in border border-border"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className={`inline-flex p-4 rounded-2xl mb-6 bg-${feature.color}/10 group-hover:scale-110 transition-transform`}>
                  <Icon className={`w-8 h-8 text-${feature.color}`} />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
