import { useWidgets } from '@/contexts/WidgetContext';
import WeatherWidget from '@/components/WeatherWidget';
import CalendarWidget from '@/components/CalendarWidget';
import EnergyWidget from '@/components/EnergyWidget';
import SmartHomeWidget from '@/components/SmartHomeWidget';
import MultimediaWidget from '@/components/MultimediaWidget';
import MapsWidget from '@/components/MapsWidget';
import CinemaWidget from '@/components/CinemaWidget';
import HealthWidget from '@/components/HealthWidget';
import FinanceWidget from '@/components/FinanceWidget';
import DashboardHeader from '@/components/DashboardHeader';
import { useRef, useEffect } from 'react';

const widgetComponents = {
  weather: WeatherWidget,
  calendar: CalendarWidget,
  energy: EnergyWidget,
  smarthome: SmartHomeWidget,
  multimedia: MultimediaWidget,
  maps: MapsWidget,
  cinema: CinemaWidget,
  health: HealthWidget,
  finance: FinanceWidget,
  communication: () => <div className="h-full flex items-center justify-center text-muted-foreground">Communication Widget</div>,
  camera: () => <div className="h-full flex items-center justify-center text-muted-foreground">Camera Widget</div>,
  news: () => <div className="h-full flex items-center justify-center text-muted-foreground">News Widget</div>,
  'ai-studio': () => <div className="h-full flex items-center justify-center text-muted-foreground">AI Studio Widget</div>,
  creative: () => <div className="h-full flex items-center justify-center text-muted-foreground">Creative Widget</div>,
};

export default function Dashboard() {
  const { activeWidgets, layoutMode } = useWidgets();
  const sliderRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (layoutMode === 'slider' && sliderRef.current) {
      const centerIndex = Math.floor(activeWidgets.length / 2);
      const slider = sliderRef.current;
      const cardWidth = slider.offsetWidth * 0.85;
      const gap = slider.offsetWidth * 0.04;
      slider.scrollLeft = centerIndex * (cardWidth + gap);
    }
  }, [layoutMode, activeWidgets.length]);

  if (layoutMode === 'rail') {
    return (
      <div className="min-h-screen bg-background">
        <DashboardHeader />
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {activeWidgets.map(widgetId => {
              const Widget = widgetComponents[widgetId];
              return (
                <div key={widgetId} className="min-h-[400px]">
                  <Widget />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (layoutMode === 'bottom') {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <DashboardHeader />
        <div className="flex-1 p-6 pb-24">
          <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
            {activeWidgets.map(widgetId => {
              const Widget = widgetComponents[widgetId];
              return (
                <div key={widgetId} className="min-h-[400px]">
                  <Widget />
                </div>
              );
            })}
          </div>
        </div>
        <div className="fixed bottom-0 left-0 right-0 border-t bg-background/95 backdrop-blur p-4">
          <div className="flex justify-around max-w-2xl mx-auto">
            {activeWidgets.slice(0, 5).map((widgetId, index) => (
              <button
                key={widgetId}
                className="flex flex-col items-center gap-1 p-2 rounded-lg hover-elevate active-elevate-2"
                data-testid={`bottom-nav-${index}`}
              >
                <div className="w-6 h-6 rounded-full bg-primary/20" />
                <span className="text-xs capitalize">{widgetId}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <DashboardHeader />
      <div 
        ref={sliderRef}
        className="flex gap-[4vw] p-6 overflow-x-auto snap-x snap-mandatory scrollbar-hide"
        style={{ scrollBehavior: 'smooth' }}
      >
        {activeWidgets.map((widgetId, index) => {
          const Widget = widgetComponents[widgetId];
          const isCenter = index === Math.floor(activeWidgets.length / 2);
          return (
            <div 
              key={widgetId}
              className="flex-shrink-0 snap-center transition-transform duration-300"
              style={{ 
                width: '85vw',
                maxWidth: '800px',
                transform: isCenter ? 'scale(1.05)' : 'scale(1)',
              }}
            >
              <div className="h-[75vh] max-h-[600px]">
                <Widget />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
