import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, SkipBack, SkipForward, Volume2, Eye } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';
import { useWidgetPermission } from '@/hooks/use-widget-permission';

export default function MultimediaWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([65]);
  const { canEdit, isReadOnly } = useWidgetPermission('multimedia');

  const handlePlayPause = () => {
    if (!canEdit) {
      console.warn('View-only mode: cannot control playback');
      return;
    }
    setIsPlaying(!isPlaying);
  };

  const handleVolumeChange = (value: number[]) => {
    if (!canEdit) {
      console.warn('View-only mode: cannot adjust volume');
      return;
    }
    setVolume(value);
  };

  return (
    <Card className="p-6 h-full" data-testid="widget-multimedia">
      <div className="flex flex-col h-full">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold">Multimedia</h2>
          {isReadOnly && (
            <Badge variant="outline" className="text-xs">
              <Eye className="w-3 h-3 mr-1" />
              Alleen-lezen
            </Badge>
          )}
        </div>

        <div className="flex-1 flex flex-col justify-center">
          <div className="bg-muted/50 rounded-2xl aspect-square max-w-48 mx-auto mb-6 flex items-center justify-center">
            <span className="text-6xl">🎵</span>
          </div>

          <div className="text-center mb-6">
            <h3 className="text-xl font-semibold mb-1">Road Trip Mix</h3>
            <p className="text-sm text-muted-foreground">Favorite Playlist</p>
          </div>

          <div className="mb-6">
            <Slider 
              value={[45]} 
              max={100} 
              className="mb-2"
              disabled={!canEdit}
              data-testid="slider-progress"
            />
            <div className="flex justify-between text-xs text-muted-foreground font-mono">
              <span>2:15</span>
              <span>5:43</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <Button size="icon" variant="ghost" disabled={!canEdit} data-testid="button-previous">
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              className="w-14 h-14"
              onClick={handlePlayPause}
              disabled={!canEdit}
              data-testid="button-play-pause"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            <Button size="icon" variant="ghost" disabled={!canEdit} data-testid="button-next">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-muted-foreground" />
            <Slider 
              value={volume} 
              onValueChange={handleVolumeChange}
              max={100}
              className="flex-1"
              disabled={!canEdit}
              data-testid="slider-volume"
            />
            <span className="text-sm font-mono min-w-10 text-right">{volume}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
