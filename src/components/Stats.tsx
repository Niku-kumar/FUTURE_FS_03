import { TrendingUp, Users, Globe, Award } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '50M+',
    label: 'Happy Customers',
    color: 'primary',
  },
  {
    icon: Globe,
    value: '500+',
    label: 'Cities Worldwide',
    color: 'accent',
  },
  {
    icon: TrendingUp,
    value: '100M+',
    label: 'Rides Completed',
    color: 'primary',
  },
  {
    icon: Award,
    value: '4.8★',
    label: 'Average Rating',
    color: 'accent',
  },
];

const Stats = () => {
  return (
    <section className="py-20 bg-foreground text-background relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center animate-fade-in"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex p-4 rounded-2xl bg-background/10 mb-4">
                  <Icon className="w-8 h-8" />
                </div>
                <div className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</div>
                <div className="text-background/70 font-medium">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
