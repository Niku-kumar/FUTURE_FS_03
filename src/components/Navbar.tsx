import { Car, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-lg border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="bg-gradient-primary p-2 rounded-lg">
              <Car className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">Ola</span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <a href="/#features" className="text-foreground hover:text-primary transition-colors font-medium">
              Features
            </a>
            <a href="/#ride" className="text-foreground hover:text-primary transition-colors font-medium">
              Book a Ride
            </a>
            <a href="/driver-portal" className="text-foreground hover:text-primary transition-colors font-medium">
              Driver Portal
            </a>
            <a href="/#support" className="text-foreground hover:text-primary transition-colors font-medium">
              Support
            </a>
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost">Login</Button>
            <Button className="bg-gradient-primary hover:opacity-90">Sign Up</Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-6 animate-fade-in">
            <div className="flex flex-col gap-4">
              <a href="/#features" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Features
              </a>
              <a href="/#ride" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Book a Ride
              </a>
              <a href="/driver-portal" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Driver Portal
              </a>
              <a href="/#support" className="text-foreground hover:text-primary transition-colors font-medium py-2">
                Support
              </a>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Button variant="ghost" className="w-full">Login</Button>
                <Button className="w-full bg-gradient-primary hover:opacity-90">Sign Up</Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
