import { MapPin, Search, CreditCard, Car } from 'lucide-react';

const steps = [
  {
    icon: MapPin,
    title: 'Set Your Location',
    description: 'Enter your pickup and drop-off locations in the app',
    step: '01',
  },
  {
    icon: Search,
    title: 'Choose Your Ride',
    description: 'Select from our range of ride options that fit your needs',
    step: '02',
  },
  {
    icon: CreditCard,
    title: 'Confirm & Pay',
    description: 'Review your fare and pay securely through the app',
    step: '03',
  },
  {
    icon: Car,
    title: 'Enjoy Your Ride',
    description: 'Track your driver in real-time and enjoy a safe journey',
    step: '04',
  },
];

const HowItWorks = () => {
  return (
    <section className="py-24 bg-gradient-hero">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              It Works
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Getting from A to B has never been easier. Here's how to book your ride in four simple steps.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className="relative animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="bg-card rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border">
                  <div className="absolute -top-4 -right-4 text-6xl font-bold text-primary/10">
                    {step.step}
                  </div>
                  <div className="bg-gradient-primary p-4 rounded-2xl inline-flex mb-6 relative z-10">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
                {index < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-primary to-transparent" />
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
