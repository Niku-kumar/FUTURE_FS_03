import { Star, Target, TrendingUp, Award, Clock, CheckCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

interface Metric {
  icon: any;
  label: string;
  value: string;
  max?: string;
  progress?: number;
  color: 'primary' | 'accent';
}

const metrics: Metric[] = [
  {
    icon: Star,
    label: 'Overall Rating',
    value: '4.8',
    max: '5.0',
    progress: 96,
    color: 'accent',
  },
  {
    icon: Target,
    label: 'Acceptance Rate',
    value: '94',
    max: '100',
    progress: 94,
    color: 'primary',
  },
  {
    icon: CheckCircle,
    label: 'Completion Rate',
    value: '98',
    max: '100',
    progress: 98,
    color: 'primary',
  },
  {
    icon: Clock,
    label: 'Avg. Response Time',
    value: '1.2',
    max: 'min',
    progress: 88,
    color: 'accent',
  },
];

const achievements = [
  { title: '100 Trips Milestone', icon: Award, completed: true },
  { title: 'Perfect Week', icon: Star, completed: true },
  { title: '5-Star Specialist', icon: TrendingUp, completed: true },
  { title: 'Early Bird', icon: Clock, completed: false },
];

const PerformanceMetrics = () => {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">Performance Metrics</h2>
        <p className="text-muted-foreground">Track your performance and achievements</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {metrics.map((metric, index) => {
          const Icon = metric.icon;
          return (
            <Card
              key={index}
              className="p-6 hover:shadow-lg transition-shadow animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`bg-${metric.color}/10 p-3 rounded-xl`}>
                  <Icon className={`w-6 h-6 text-${metric.color}`} />
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold">{metric.value}</div>
                  {metric.max && (
                    <div className="text-sm text-muted-foreground">/ {metric.max}</div>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <div className="text-sm font-medium text-muted-foreground">{metric.label}</div>
                {metric.progress && (
                  <Progress value={metric.progress} className="h-2" />
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Achievements */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Award className="w-5 h-5 text-primary" />
          Achievements
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={index}
                className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
                  achievement.completed
                    ? 'bg-primary/5 border-primary/20'
                    : 'bg-muted/50 border-border opacity-60'
                }`}
              >
                <div
                  className={`p-3 rounded-lg ${
                    achievement.completed
                      ? 'bg-primary/10'
                      : 'bg-muted'
                  }`}
                >
                  <Icon
                    className={`w-5 h-5 ${
                      achievement.completed ? 'text-primary' : 'text-muted-foreground'
                    }`}
                  />
                </div>
                <div className="flex-grow">
                  <div className={`font-semibold ${
                    !achievement.completed && 'text-muted-foreground'
                  }`}>
                    {achievement.title}
                  </div>
                  {achievement.completed && (
                    <div className="text-xs text-primary font-medium mt-1">Unlocked!</div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </Card>

      {/* Weekly Stats */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-4">This Week's Summary</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">42</div>
            <div className="text-sm text-muted-foreground">Total Trips</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">28.5</div>
            <div className="text-sm text-muted-foreground">Hours Online</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">342</div>
            <div className="text-sm text-muted-foreground">Km Driven</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">89%</div>
            <div className="text-sm text-muted-foreground">Uptime</div>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default PerformanceMetrics;
