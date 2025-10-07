import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MapPin, Navigation, Fuel, Clock } from 'lucide-react';

export default function MapsWidget() {
  return (
    <Card className="p-6 h-full flex flex-col" data-testid="widget-maps">
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="w-6 h-6 text-chart-1" />
        <div>
          <h2 className="text-2xl font-semibold">Navigatie</h2>
          <p className="text-sm text-muted-foreground">Volgende bestemming</p>
        </div>
      </div>

      <div className="bg-muted/50 rounded-xl h-48 mb-4 flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-chart-1/20 to-chart-2/20" />
        <Navigation className="w-16 h-16 text-muted-foreground/50" />
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Bestemming</span>
          <span className="font-semibold">Camping De Boskant</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Tijd</p>
              <p className="font-semibold font-mono">1:45</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Navigation className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">Afstand</p>
              <p className="font-semibold font-mono">87 km</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Fuel className="w-4 h-4 text-muted-foreground" />
            <div>
              <p className="text-xs text-muted-foreground">CO₂</p>
              <p className="font-semibold font-mono">12 kg</p>
            </div>
          </div>
        </div>
      </div>

      <Button className="w-full" data-testid="button-start-navigation">
        <Navigation className="w-4 h-4 mr-2" />
        Start Navigatie
      </Button>
    </Card>
  );
}
