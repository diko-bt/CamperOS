import { Card } from '@/components/ui/card';
import { Cloud, Droplets, Wind, Sun } from 'lucide-react';
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis } from 'recharts';

const mockWeatherData = [
  { day: 'Ma', temp: 18 },
  { day: 'Di', temp: 20 },
  { day: 'Wo', temp: 22 },
  { day: 'Do', temp: 19 },
  { day: 'Vr', temp: 21 },
  { day: 'Za', temp: 23 },
  { day: 'Zo', temp: 24 },
];

export default function WeatherWidget() {
  return (
    <Card className="p-6 h-full flex flex-col" data-testid="widget-weather">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-semibold">Weer</h2>
          <p className="text-sm text-muted-foreground">Amsterdam, NL</p>
        </div>
        <Sun className="w-12 h-12 text-chart-3" />
      </div>
      
      <div className="flex items-end gap-2 mb-6">
        <span className="text-5xl font-mono font-semibold">21°</span>
        <span className="text-xl text-muted-foreground mb-2">C</span>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-chart-1" />
          <div>
            <p className="text-sm text-muted-foreground">Vochtigheid</p>
            <p className="font-semibold">65%</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Wind className="w-5 h-5 text-chart-1" />
          <div>
            <p className="text-sm text-muted-foreground">Wind</p>
            <p className="font-semibold">12 km/u</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Cloud className="w-5 h-5 text-chart-1" />
          <div>
            <p className="text-sm text-muted-foreground">Bewolkt</p>
            <p className="font-semibold">40%</p>
          </div>
        </div>
      </div>

      <div className="flex-1">
        <p className="text-sm text-muted-foreground mb-2">7-daagse voorspelling</p>
        <ResponsiveContainer width="100%" height={120}>
          <LineChart data={mockWeatherData}>
            <XAxis dataKey="day" stroke="hsl(var(--muted-foreground))" fontSize={12} />
            <Tooltip />
            <Line 
              type="monotone" 
              dataKey="temp" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={3}
              dot={{ fill: 'hsl(var(--chart-1))' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
}
