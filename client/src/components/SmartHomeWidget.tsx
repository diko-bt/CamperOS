import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Home, Lightbulb, Thermometer, Lock, Eye } from 'lucide-react';
import { useState } from 'react';
import { useWidgetPermission } from '@/hooks/use-widget-permission';

const mockDevices = [
  { id: 1, name: 'Woonkamer Lampen', icon: Lightbulb, status: true },
  { id: 2, name: 'Verwarming', icon: Thermometer, status: false },
  { id: 3, name: 'Deurslot', icon: Lock, status: true },
];

export default function SmartHomeWidget() {
  const [devices, setDevices] = useState(mockDevices);
  const { canEdit, isReadOnly } = useWidgetPermission('smarthome');

  const toggleDevice = (id: number) => {
    if (!canEdit) {
      console.warn('View-only mode: cannot toggle devices');
      return;
    }
    
    setDevices(prev => prev.map(d => 
      d.id === id ? { ...d, status: !d.status } : d
    ));
  };

  return (
    <Card className="p-6 h-full" data-testid="widget-smarthome">
      <div className="flex items-center gap-3 mb-6">
        <Home className="w-6 h-6 text-primary" />
        <div className="flex-1">
          <h2 className="text-2xl font-semibold">Smart Home</h2>
          <p className="text-sm text-muted-foreground">3 apparaten actief</p>
        </div>
        {isReadOnly && (
          <Badge variant="outline" className="text-xs">
            <Eye className="w-3 h-3 mr-1" />
            Alleen-lezen
          </Badge>
        )}
      </div>

      <div className="space-y-3">
        {devices.map(device => {
          const Icon = device.icon;
          return (
            <div 
              key={device.id}
              className="flex items-center justify-between p-3 rounded-lg hover-elevate"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${device.status ? 'bg-chart-1/20' : 'bg-muted'}`}>
                  <Icon className={`w-5 h-5 ${device.status ? 'text-chart-1' : 'text-muted-foreground'}`} />
                </div>
                <span className="font-medium">{device.name}</span>
              </div>
              <Button
                size="sm"
                variant={device.status ? 'default' : 'outline'}
                onClick={() => toggleDevice(device.id)}
                disabled={!canEdit}
                data-testid={`toggle-${device.id}`}
              >
                {device.status ? 'Aan' : 'Uit'}
              </Button>
            </div>
          );
        })}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3">
        <Button 
          variant="outline" 
          className="w-full" 
          disabled={!canEdit}
          data-testid="button-scene-relax"
        >
          Ontspan
        </Button>
        <Button 
          variant="outline" 
          className="w-full" 
          disabled={!canEdit}
          data-testid="button-scene-away"
        >
          Weg
        </Button>
      </div>
    </Card>
  );
}
