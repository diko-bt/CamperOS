import ThemeToggle from './ThemeToggle';
import WidgetManager from './WidgetManager';
import LayoutSwitcher from './LayoutSwitcher';
import { Clock } from 'lucide-react';
import { useEffect, useState } from 'react';

export default function DashboardHeader() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Smart Dashboard</h1>
          <div className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span className="font-mono">
              {time.toLocaleTimeString('nl-NL', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <LayoutSwitcher />
          <WidgetManager />
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
