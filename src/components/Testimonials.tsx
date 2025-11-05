import { Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'Daily Commuter',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
    rating: 5,
    text: "Ola has transformed my daily commute. The drivers are always professional, and I never have to wait more than a couple of minutes. Absolutely love it!",
  },
  {
    name: 'Michael Chen',
    role: 'Business Professional',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Michael',
    rating: 5,
    text: "The Prime service is perfect for client meetings. Clean cars, professional drivers, and always on time. It's my go-to for business travel.",
  },
  {
    name: 'Emily Rodriguez',
    role: 'Student',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emily',
    rating: 5,
    text: "As a student on a budget, Ola Share has been a lifesaver. Safe, affordable, and eco-friendly. Plus, I've met some interesting people!",
  },
  {
    name: 'David Thompson',
    role: 'Night Shift Worker',
    image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=David',
    rating: 5,
    text: "Working late nights, safety is my priority. With Ola's real-time tracking and verified drivers, my family and I feel secure. Highly recommend!",
  },
];

const Testimonials = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            What Our{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Riders Say
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Join millions of satisfied customers who trust Ola for their daily journeys.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-border animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full bg-primary/10"
                />
                <div>
                  <h4 className="font-semibold">{testimonial.name}</h4>
                  <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                ))}
              </div>

              <p className="text-muted-foreground leading-relaxed italic">
                "{testimonial.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
