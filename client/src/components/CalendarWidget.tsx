import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Calendar, Clock } from 'lucide-react';

const mockEvents = [
  { id: 1, title: 'Tanken', time: '09:00', type: 'task' },
  { id: 2, title: 'Campingplaats Reservering', time: '14:30', type: 'meeting' },
  { id: 3, title: 'Onderhoud Camper', time: '16:00', type: 'reminder' },
];

export default function CalendarWidget() {
  return (
    <Card className="p-6 h-full" data-testid="widget-calendar">
      <div className="flex items-center gap-3 mb-6">
        <Calendar className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-2xl font-semibold">Agenda</h2>
          <p className="text-sm text-muted-foreground">Vandaag, 7 Oktober</p>
        </div>
      </div>

      <div className="space-y-3">
        {mockEvents.map(event => (
          <div 
            key={event.id} 
            className="flex items-center gap-4 p-3 rounded-lg hover-elevate active-elevate-2 cursor-pointer"
            data-testid={`event-${event.id}`}
          >
            <div className="flex items-center gap-2 min-w-20">
              <Clock className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-mono">{event.time}</span>
            </div>
            <div className="flex-1">
              <p className="font-medium">{event.title}</p>
            </div>
            <Badge variant={event.type === 'meeting' ? 'default' : 'secondary'}>
              {event.type}
            </Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
