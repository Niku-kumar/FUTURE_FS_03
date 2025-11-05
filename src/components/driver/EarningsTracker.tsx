import { DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { Card } from '@/components/ui/card';

interface EarningsPeriod {
  period: string;
  amount: number;
  change: number;
}

const earningsData: EarningsPeriod[] = [
  { period: 'Today', amount: 234, change: 12 },
  { period: 'This Week', amount: 1456, change: 8 },
  { period: 'This Month', amount: 5823, change: -3 },
  { period: 'Total', amount: 34567, change: 15 },
];

const dailyEarnings = [
  { day: 'Mon', amount: 180 },
  { day: 'Tue', amount: 220 },
  { day: 'Wed', amount: 195 },
  { day: 'Thu', amount: 245 },
  { day: 'Fri', amount: 280 },
  { day: 'Sat', amount: 310 },
  { day: 'Sun', amount: 260 },
];

const EarningsTracker = () => {
  const maxEarning = Math.max(...dailyEarnings.map(d => d.amount));

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Earnings Overview</h2>
        <p className="text-muted-foreground">Track your earnings and growth</p>
      </div>

      {/* Earnings Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {earningsData.map((item, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-muted-foreground">{item.period}</span>
              <div className={`flex items-center gap-1 text-xs font-semibold ${
                item.change >= 0 ? 'text-primary' : 'text-destructive'
              }`}>
                {item.change >= 0 ? (
                  <TrendingUp className="w-3 h-3" />
                ) : (
                  <TrendingDown className="w-3 h-3" />
                )}
                {Math.abs(item.change)}%
              </div>
            </div>
            <div className="flex items-baseline gap-2">
              <DollarSign className="w-5 h-5 text-primary" />
              <span className="text-3xl font-bold">{item.amount.toLocaleString()}</span>
            </div>
          </Card>
        ))}
      </div>

      {/* Weekly Chart */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6">This Week's Earnings</h3>
        <div className="space-y-4">
          {dailyEarnings.map((day, index) => (
            <div key={index} className="space-y-2">
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium w-12">{day.day}</span>
                <span className="font-semibold">${day.amount}</span>
              </div>
              <div className="relative h-3 bg-muted rounded-full overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-gradient-primary rounded-full transition-all duration-500"
                  style={{ width: `${(day.amount / maxEarning) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default EarningsTracker;
