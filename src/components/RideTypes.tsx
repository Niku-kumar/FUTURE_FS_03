import { Car, Users, Briefcase, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';

const rideTypes = [
  {
    icon: Car,
    name: 'Ola Mini',
    description: 'Affordable rides for everyday travel',
    price: 'From $5',
    features: ['Compact cars', 'Budget-friendly', 'Solo travelers'],
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    icon: Users,
    name: 'Ola Share',
    description: 'Share your ride, share the cost',
    price: 'From $3',
    features: ['Shared rides', 'Eco-friendly', 'Save up to 50%'],
    gradient: 'from-accent/20 to-accent/5',
    popular: true,
  },
  {
    icon: Briefcase,
    name: 'Ola Prime',
    description: 'Premium comfort for professionals',
    price: 'From $8',
    features: ['Sedan cars', 'Professional drivers', 'Extra space'],
    gradient: 'from-primary/20 to-primary/5',
  },
  {
    icon: Sparkles,
    name: 'Ola Lux',
    description: 'Luxury rides for special occasions',
    price: 'From $15',
    features: ['Premium cars', 'VIP service', 'Top-rated drivers'],
    gradient: 'from-accent/20 to-accent/5',
  },
];

const RideTypes = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Choose Your{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Perfect Ride
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From budget-friendly to luxury, we have the perfect ride option for every journey and occasion.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {rideTypes.map((ride, index) => {
            const Icon = ride.icon;
            return (
              <div
                key={index}
                className="relative group animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {ride.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-10">
                    <span className="bg-gradient-accent text-foreground px-4 py-1 rounded-full text-sm font-semibold shadow-lg">
                      Most Popular
                    </span>
                  </div>
                )}
                <div className={`bg-gradient-to-br ${ride.gradient} rounded-2xl p-6 border-2 border-border hover:border-primary/50 transition-all duration-300 hover:shadow-xl h-full flex flex-col`}>
                  <div className="mb-6">
                    <div className="bg-gradient-primary p-4 rounded-xl inline-flex mb-4 group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">{ride.name}</h3>
                    <p className="text-muted-foreground mb-4">{ride.description}</p>
                    <div className="text-3xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                      {ride.price}
                    </div>
                  </div>
                  
                  <div className="space-y-3 mb-6 flex-grow">
                    {ride.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                        <span className="text-sm text-foreground">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button className="w-full bg-gradient-primary hover:opacity-90">
                    Choose {ride.name}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default RideTypes;
