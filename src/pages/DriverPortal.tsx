import { useState } from 'react';
import { Car, DollarSign, TrendingUp, Star } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import EarningsTracker from '@/components/driver/EarningsTracker';
import TripHistory from '@/components/driver/TripHistory';
import PerformanceMetrics from '@/components/driver/PerformanceMetrics';

const DriverPortal = () => {
  const [activeTab, setActiveTab] = useState('earnings');

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <div className="bg-foreground text-background py-8 shadow-xl">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="bg-primary p-3 rounded-xl">
                <Car className="w-8 h-8 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">Driver Portal</h1>
                <p className="text-background/70">Welcome back, John Smith</p>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-6">
              <div className="text-right">
                <div className="text-sm text-background/70">Status</div>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                  <span className="font-semibold">Active</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="container mx-auto px-6 -mt-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card className="p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Today's Earnings</div>
                <div className="text-3xl font-bold text-primary">$234</div>
              </div>
              <div className="bg-primary/10 p-3 rounded-xl">
                <DollarSign className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Trips Today</div>
                <div className="text-3xl font-bold text-primary">12</div>
              </div>
              <div className="bg-accent/10 p-3 rounded-xl">
                <TrendingUp className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
          </Card>

          <Card className="p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground mb-1">Rating</div>
                <div className="flex items-center gap-2">
                  <div className="text-3xl font-bold text-primary">4.8</div>
                  <Star className="w-5 h-5 fill-accent text-accent" />
                </div>
              </div>
              <div className="bg-accent/10 p-3 rounded-xl">
                <Star className="w-6 h-6 text-accent-foreground" />
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 pb-12">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="grid w-full max-w-3xl grid-cols-3 mx-auto">
            <TabsTrigger value="earnings" className="text-base">
              <DollarSign className="w-4 h-4 mr-2" />
              Earnings
            </TabsTrigger>
            <TabsTrigger value="trips" className="text-base">
              <Car className="w-4 h-4 mr-2" />
              Trip History
            </TabsTrigger>
            <TabsTrigger value="performance" className="text-base">
              <TrendingUp className="w-4 h-4 mr-2" />
              Performance
            </TabsTrigger>
          </TabsList>

          <TabsContent value="earnings" className="space-y-6">
            <EarningsTracker />
          </TabsContent>

          <TabsContent value="trips" className="space-y-6">
            <TripHistory />
          </TabsContent>

          <TabsContent value="performance" className="space-y-6">
            <PerformanceMetrics />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default DriverPortal;
