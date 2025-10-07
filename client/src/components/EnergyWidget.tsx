import { Card } from '@/components/ui/card';
import { Battery, Sun, Zap, TrendingUp } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const mockEnergyData = [
  { time: '00:00', production: 0, consumption: 120 },
  { time: '06:00', production: 450, consumption: 200 },
  { time: '12:00', production: 1200, consumption: 350 },
  { time: '18:00', production: 600, consumption: 480 },
  { time: '24:00', production: 0, consumption: 150 },
];

export default function EnergyWidget() {
  return (
    <Card className="p-6 h-full flex flex-col" data-testid="widget-energy">
      <div className="flex items-center gap-3 mb-6">
        <Battery className="w-6 h-6 text-chart-2" />
        <div>
          <h2 className="text-2xl font-semibold">Energie</h2>
          <p className="text-sm text-muted-foreground">Batterij & Solar</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
          <Sun className="w-8 h-8 text-chart-3" />
          <div>
            <p className="text-sm text-muted-foreground">Solar</p>
            <p className="text-xl font-mono font-semibold">850W</p>
          </div>
        </div>
        <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
          <Zap className="w-8 h-8 text-chart-1" />
          <div>
            <p className="text-sm text-muted-foreground">Verbruik</p>
            <p className="text-xl font-mono font-semibold">320W</p>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
          <div className="h-full bg-chart-2" style={{ width: '78%' }} />
        </div>
        <span className="text-sm font-mono font-semibold">78%</span>
      </div>

      <div className="flex-1 mt-4">
        <div className="flex items-center gap-2 mb-2">
          <TrendingUp className="w-4 h-4 text-chart-2" />
          <p className="text-sm text-muted-foreground">Productie vs Verbruik</p>
        </div>
        <ResponsiveContainer width="100%" height={100}>
          <AreaChart data={mockEnergyData}>
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" fontSize={10} />
            <Tooltip />
            <Area 
              type="monotone" 
              dataKey="production" 
              stroke="hsl(var(--chart-2))" 
              fill="hsl(var(--chart-2))"
              fillOpacity={0.3}
            />
            <Area 
              type="monotone" 
              dataKey="consumption" 
              stroke="hsl(var(--chart-3))" 
              fill="hsl(var(--chart-3))"
              fillOpacity={0.3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
