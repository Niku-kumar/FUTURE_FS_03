import MapView from './MapView';

const MapSection = () => {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            See Available{' '}
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Cabs Nearby
            </span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Real-time tracking of available cabs in your area. Find the closest ride instantly.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="rounded-2xl overflow-hidden shadow-2xl" style={{ height: '600px' }}>
            <MapView />
          </div>
        </div>
      </div>
    </section>
  );
};

export default MapSection;
