import { Button } from '@/components/ui/button';
import { Sidebar, LayoutGrid, Rows3 } from 'lucide-react';
import { useWidgets, type LayoutMode } from '@/contexts/WidgetContext';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export default function LayoutSwitcher() {
  const { layoutMode, setLayoutMode } = useWidgets();

  const layouts: { mode: LayoutMode; label: string; icon: any }[] = [
    { mode: 'rail', label: 'Rail Mode', icon: Sidebar },
    { mode: 'bottom', label: 'Bottom Bar', icon: Rows3 },
    { mode: 'slider', label: 'Slider', icon: LayoutGrid },
  ];

  const currentLayout = layouts.find(l => l.mode === layoutMode);
  const Icon = currentLayout?.icon || Sidebar;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button size="icon" variant="ghost" data-testid="button-layout-switcher">
          <Icon className="w-5 h-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {layouts.map(layout => {
          const LayoutIcon = layout.icon;
          return (
            <DropdownMenuItem
              key={layout.mode}
              onClick={() => setLayoutMode(layout.mode)}
              data-testid={`layout-${layout.mode}`}
            >
              <LayoutIcon className="w-4 h-4 mr-2" />
              {layout.label}
            </DropdownMenuItem>
          );
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
