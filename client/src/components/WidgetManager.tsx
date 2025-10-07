import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from '@/components/ui/dialog';
import { useWidgets } from '@/contexts/WidgetContext';
import { useUser } from '@/contexts/UserContext';
import type { WidgetId } from '@shared/schema';
import { 
  Sliders, Cloud, Calendar, Battery, Home, Music, Map, 
  Film, MessageSquare, Heart, Wallet, Camera, Newspaper 
} from 'lucide-react';

const widgetConfig: Record<WidgetId, { name: string; icon: any; category: string }> = {
  weather: { name: 'Weer', icon: Cloud, category: 'Home & Lifestyle' },
  calendar: { name: 'Agenda', icon: Calendar, category: 'Productiviteit' },
  energy: { name: 'Energie', icon: Battery, category: 'Home & Lifestyle' },
  smarthome: { name: 'Smart Home', icon: Home, category: 'Home & Lifestyle' },
  multimedia: { name: 'Multimedia', icon: Music, category: 'Entertainment' },
  maps: { name: 'Kaarten', icon: Map, category: 'Navigatie' },
  cinema: { name: 'Bioscoop', icon: Film, category: 'Entertainment' },
  communication: { name: 'Communicatie', icon: MessageSquare, category: 'Productiviteit' },
  health: { name: 'Gezondheid', icon: Heart, category: 'Persoonlijk' },
  finance: { name: 'Financiën', icon: Wallet, category: 'Persoonlijk' },
  camera: { name: 'Camera', icon: Camera, category: 'Navigatie' },
  news: { name: 'Nieuws', icon: Newspaper, category: 'Persoonlijk' },
  'ai-studio': { name: 'AI Studio', icon: Sliders, category: 'Productiviteit' },
  creative: { name: 'Creatief', icon: Sliders, category: 'Persoonlijk' },
};

export default function WidgetManager() {
  const { widgets, toggleWidget } = useWidgets();
  const { isAdmin, getWidgetPermission } = useUser();

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button size="icon" variant="ghost" data-testid="button-widget-manager">
          <Sliders className="w-5 h-5" />
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Widget Beheer</DialogTitle>
        </DialogHeader>
        
        {!isAdmin && (
          <div className="text-sm text-muted-foreground mb-4 p-3 bg-muted rounded-md">
            Je hebt alleen-lezen toegang. Alleen admin kan widgets beheren.
          </div>
        )}
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
          {Object.entries(widgetConfig).map(([id, config]) => {
            const Icon = config.icon;
            const widget = widgets.get(id as WidgetId);
            const permission = getWidgetPermission(id as WidgetId);
            const isActive = widget?.state === 'active';
            const isHidden = permission === 'hidden';
            const isViewOnly = permission === 'view-only';
            const canToggle = isAdmin;
            
            return (
              <Card 
                key={id}
                className={`p-4 ${canToggle ? 'cursor-pointer hover-elevate active-elevate-2' : 'opacity-60'} ${isActive ? 'border-primary' : ''}`}
                onClick={() => canToggle && toggleWidget(id as WidgetId)}
                data-testid={`widget-card-${id}`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${isActive ? 'bg-primary/20' : 'bg-muted'}`}>
                      <Icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                    </div>
                    <div>
                      <p className="font-semibold">{config.name}</p>
                      <p className="text-xs text-muted-foreground">{config.category}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge variant={isActive ? 'default' : 'secondary'}>
                      {isActive ? 'Actief' : 'Uit'}
                    </Badge>
                    {isViewOnly && (
                      <Badge variant="outline" className="text-xs">
                        Alleen-lezen
                      </Badge>
                    )}
                    {isHidden && (
                      <Badge variant="outline" className="text-xs">
                        Verborgen
                      </Badge>
                    )}
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
