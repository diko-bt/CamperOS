import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Play, Pause, SkipBack, SkipForward, Volume2 } from 'lucide-react';
import { Slider } from '@/components/ui/slider';
import { useState } from 'react';

export default function MultimediaWidget() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState([65]);

  return (
    <Card className="p-6 h-full" data-testid="widget-multimedia">
      <div className="flex flex-col h-full">
        <h2 className="text-2xl font-semibold mb-6">Multimedia</h2>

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
              data-testid="slider-progress"
            />
            <div className="flex justify-between text-xs text-muted-foreground font-mono">
              <span>2:15</span>
              <span>5:43</span>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <Button size="icon" variant="ghost" data-testid="button-previous">
              <SkipBack className="w-5 h-5" />
            </Button>
            <Button 
              size="icon" 
              className="w-14 h-14"
              onClick={() => setIsPlaying(!isPlaying)}
              data-testid="button-play-pause"
            >
              {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
            </Button>
            <Button size="icon" variant="ghost" data-testid="button-next">
              <SkipForward className="w-5 h-5" />
            </Button>
          </div>

          <div className="flex items-center gap-3">
            <Volume2 className="w-5 h-5 text-muted-foreground" />
            <Slider 
              value={volume} 
              onValueChange={setVolume}
              max={100}
              className="flex-1"
              data-testid="slider-volume"
            />
            <span className="text-sm font-mono min-w-10 text-right">{volume}%</span>
          </div>
        </div>
      </div>
    </Card>
  );
}
