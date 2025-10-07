import { Card } from '@/components/ui/card';
import { Heart, Activity, Moon, TrendingUp } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';

const mockHeartRate = [
  { value: 65 }, { value: 68 }, { value: 72 }, { value: 70 }, { value: 73 }, 
  { value: 75 }, { value: 71 }, { value: 69 }, { value: 67 }, { value: 70 },
];

export default function HealthWidget() {
  return (
    <Card className="p-6 h-full" data-testid="widget-health">
      <div className="flex items-center gap-3 mb-6">
        <Heart className="w-6 h-6 text-chart-5" />
        <div>
          <h2 className="text-2xl font-semibold">Gezondheid</h2>
          <p className="text-sm text-muted-foreground">Dagelijkse statistieken</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="p-4 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-5 h-5 text-chart-5" />
            <span className="text-sm text-muted-foreground">Hartslag</span>
          </div>
          <p className="text-2xl font-mono font-semibold">72 <span className="text-sm text-muted-foreground">bpm</span></p>
        </div>
        <div className="p-4 rounded-lg bg-muted/30">
          <div className="flex items-center gap-2 mb-2">
            <Moon className="w-5 h-5 text-chart-4" />
            <span className="text-sm text-muted-foreground">Slaap</span>
          </div>
          <p className="text-2xl font-mono font-semibold">7.5 <span className="text-sm text-muted-foreground">uur</span></p>
        </div>
      </div>

      <div>
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-4 h-4 text-muted-foreground" />
          <p className="text-sm text-muted-foreground">HRV Trend</p>
        </div>
        <ResponsiveContainer width="100%" height={80}>
          <AreaChart data={mockHeartRate}>
            <Area 
              type="monotone" 
              dataKey="value" 
              stroke="hsl(var(--chart-5))" 
              fill="hsl(var(--chart-5))"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
