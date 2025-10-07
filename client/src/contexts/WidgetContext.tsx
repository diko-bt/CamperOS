import { createContext, useContext, useState, type ReactNode } from 'react';

export type WidgetId = 
  | 'weather' 
  | 'calendar' 
  | 'energy' 
  | 'smarthome' 
  | 'multimedia' 
  | 'maps' 
  | 'cinema'
  | 'communication'
  | 'health'
  | 'finance'
  | 'camera'
  | 'news'
  | 'ai-studio'
  | 'creative';

export type WidgetState = 'active' | 'paused' | 'disabled';
export type LayoutMode = 'rail' | 'bottom' | 'slider';

interface WidgetConfig {
  id: WidgetId;
  state: WidgetState;
  position: number;
}

interface WidgetContextType {
  widgets: Map<WidgetId, WidgetConfig>;
  layoutMode: LayoutMode;
  setLayoutMode: (mode: LayoutMode) => void;
  toggleWidget: (id: WidgetId) => void;
  setWidgetState: (id: WidgetId, state: WidgetState) => void;
  activeWidgets: WidgetId[];
}

const WidgetContext = createContext<WidgetContextType | undefined>(undefined);

const defaultWidgets: WidgetId[] = ['weather', 'calendar', 'energy', 'smarthome', 'multimedia', 'maps'];

export function WidgetProvider({ children }: { children: ReactNode }) {
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('rail');
  const [widgets, setWidgets] = useState<Map<WidgetId, WidgetConfig>>(() => {
    const map = new Map<WidgetId, WidgetConfig>();
    defaultWidgets.forEach((id, index) => {
      map.set(id, { id, state: 'active', position: index });
    });
    return map;
  });

  const activeWidgets = Array.from(widgets.values())
    .filter(w => w.state === 'active')
    .sort((a, b) => a.position - b.position)
    .map(w => w.id);

  const toggleWidget = (id: WidgetId) => {
    setWidgets(prev => {
      const newMap = new Map(prev);
      const widget = newMap.get(id);
      if (widget) {
        widget.state = widget.state === 'active' ? 'disabled' : 'active';
      } else {
        newMap.set(id, { id, state: 'active', position: newMap.size });
      }
      return newMap;
    });
  };

  const setWidgetState = (id: WidgetId, state: WidgetState) => {
    setWidgets(prev => {
      const newMap = new Map(prev);
      const widget = newMap.get(id);
      if (widget) {
        widget.state = state;
      }
      return newMap;
    });
  };

  return (
    <WidgetContext.Provider value={{ 
      widgets, 
      layoutMode, 
      setLayoutMode, 
      toggleWidget, 
      setWidgetState,
      activeWidgets 
    }}>
      {children}
    </WidgetContext.Provider>
  );
}

export function useWidgets() {
  const context = useContext(WidgetContext);
  if (!context) throw new Error('useWidgets must be used within WidgetProvider');
  return context;
}
