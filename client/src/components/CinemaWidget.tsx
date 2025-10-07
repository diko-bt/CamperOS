import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Film, Clock, Star } from 'lucide-react';

const mockMovies = [
  { id: 1, title: 'The Explorer', time: '20:30', rating: 8.5 },
  { id: 2, title: 'Road Stories', time: '21:15', rating: 7.8 },
];

export default function CinemaWidget() {
  return (
    <Card className="p-6 h-full" data-testid="widget-cinema">
      <div className="flex items-center gap-3 mb-6">
        <Film className="w-6 h-6 text-primary" />
        <div>
          <h2 className="text-2xl font-semibold">Bioscoop</h2>
          <p className="text-sm text-muted-foreground">Nu in de bioscoop</p>
        </div>
      </div>

      <div className="space-y-4">
        {mockMovies.map(movie => (
          <div 
            key={movie.id}
            className="p-4 rounded-lg border hover-elevate active-elevate-2"
            data-testid={`movie-${movie.id}`}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3 className="font-semibold mb-1">{movie.title}</h3>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  <span className="font-mono">{movie.time}</span>
                </div>
              </div>
              <Badge variant="secondary" className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-current" />
                {movie.rating}
              </Badge>
            </div>
            <Button size="sm" variant="outline" className="w-full" data-testid={`button-book-${movie.id}`}>
              Boek Tickets
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
