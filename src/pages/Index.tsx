import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import RideTypes from '@/components/RideTypes';
import Testimonials from '@/components/Testimonials';
import AppDownload from '@/components/AppDownload';
import Footer from '@/components/Footer';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-20">
        <Hero />
        <Stats />
        <Features />
        <HowItWorks />
        <RideTypes />
        <Testimonials />
        <AppDownload />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
