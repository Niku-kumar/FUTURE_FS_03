import { MapPin, Clock, DollarSign, Star } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface Trip {
  id: string;
  from: string;
  to: string;
  date: string;
  time: string;
  duration: string;
  distance: string;
  fare: number;
  rating: number;
  status: 'completed' | 'cancelled';
}

const trips: Trip[] = [
  {
    id: '#TR-1234',
    from: 'Downtown Plaza',
    to: 'Airport Terminal 2',
    date: 'Today',
    time: '2:30 PM',
    duration: '45 min',
    distance: '12.5 km',
    fare: 28.50,
    rating: 5,
    status: 'completed',
  },
  {
    id: '#TR-1233',
    from: 'Central Station',
    to: 'Business District',
    date: 'Today',
    time: '11:15 AM',
    duration: '22 min',
    distance: '8.2 km',
    fare: 15.75,
    rating: 4,
    status: 'completed',
  },
  {
    id: '#TR-1232',
    from: 'Mall Road',
    to: 'University Campus',
    date: 'Yesterday',
    time: '6:45 PM',
    duration: '35 min',
    distance: '10.8 km',
    fare: 22.00,
    rating: 5,
    status: 'completed',
  },
  {
    id: '#TR-1231',
    from: 'Residential Area',
    to: 'Shopping Center',
    date: 'Yesterday',
    time: '3:20 PM',
    duration: '18 min',
    distance: '6.5 km',
    fare: 12.50,
    rating: 4,
    status: 'completed',
  },
  {
    id: '#TR-1230',
    from: 'Hotel Grand',
    to: 'Conference Center',
    date: 'Yesterday',
    time: '9:00 AM',
    duration: '0 min',
    distance: '0 km',
    fare: 0,
    rating: 0,
    status: 'cancelled',
  },
];

const TripHistory = () => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold mb-2">Trip History</h2>
          <p className="text-muted-foreground">Your recent rides and earnings</p>
        </div>
        <Badge variant="outline" className="px-4 py-2">
          {trips.filter(t => t.status === 'completed').length} Completed
        </Badge>
      </div>

      <div className="space-y-4">
        {trips.map((trip, index) => (
          <Card
            key={index}
            className={`p-6 hover:shadow-lg transition-all animate-fade-in ${
              trip.status === 'cancelled' ? 'opacity-60' : ''
            }`}
            style={{ animationDelay: `${index * 0.05}s` }}
          >
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              {/* Trip Info */}
              <div className="flex-grow space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm text-muted-foreground">{trip.id}</span>
                  <Badge
                    variant={trip.status === 'completed' ? 'default' : 'destructive'}
                    className={trip.status === 'completed' ? 'bg-primary' : ''}
                  >
                    {trip.status}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex items-start gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg mt-0.5">
                      <MapPin className="w-4 h-4 text-primary" />
                    </div>
                    <div className="flex-grow">
                      <div className="font-semibold">{trip.from}</div>
                      <div className="text-sm text-muted-foreground mt-1">to {trip.to}</div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    <span>{trip.date}, {trip.time}</span>
                  </div>
                  {trip.status === 'completed' && (
                    <>
                      <div className="flex items-center gap-1.5">
                        <span>•</span>
                        <span>{trip.duration}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span>•</span>
                        <span>{trip.distance}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Earnings & Rating */}
              {trip.status === 'completed' && (
                <div className="flex items-center gap-6 lg:flex-col lg:items-end">
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-1">Earnings</div>
                    <div className="flex items-center gap-1 text-2xl font-bold text-primary">
                      <DollarSign className="w-5 h-5" />
                      {trip.fare.toFixed(2)}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground mb-1">Rating</div>
                    <div className="flex items-center gap-1 text-lg font-semibold">
                      <Star className="w-4 h-4 fill-accent text-accent" />
                      {trip.rating}.0
                    </div>
                  </div>
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default TripHistory;
