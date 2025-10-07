import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import { useUser } from './UserContext';
import type { WidgetId, WidgetState, LayoutMode, WidgetConfig } from '@shared/schema';

interface WidgetContextType {
  widgets: Map<WidgetId, WidgetConfig>;
  layoutMode: LayoutMode;
  setLayoutMode: (mode: LayoutMode) => void;
  toggleWidget: (id: WidgetId) => void;
  setWidgetState: (id: WidgetId, state: WidgetState) => void;
  activeWidgets: WidgetId[];
}

const WidgetContext = createContext<WidgetContextType | undefined>(undefined);

export function WidgetProvider({ children }: { children: ReactNode }) {
  const { currentUser, updateProfile } = useUser();
  const [layoutMode, setLayoutModeState] = useState<LayoutMode>('rail');
  const [widgets, setWidgets] = useState<Map<WidgetId, WidgetConfig>>(new Map());

  // Sync widgets and layout with current user
  useEffect(() => {
    if (currentUser) {
      setLayoutModeState(currentUser.layoutMode);
      const widgetMap = new Map<WidgetId, WidgetConfig>();
      currentUser.widgets.forEach(widget => {
        widgetMap.set(widget.id, widget);
      });
      setWidgets(widgetMap);
    }
  }, [currentUser?.id]);

  const activeWidgets = Array.from(widgets.values())
    .filter(w => w.state === 'active' && w.permission !== 'hidden')
    .sort((a, b) => a.position - b.position)
    .map(w => w.id);

  const setLayoutMode = async (mode: LayoutMode) => {
    if (currentUser) {
      setLayoutModeState(mode);
      await updateProfile(currentUser.id, { layoutMode: mode });
    }
  };

  const toggleWidget = async (id: WidgetId) => {
    if (!currentUser || currentUser.role !== 'admin') {
      console.warn('Only admins can toggle widgets');
      return;
    }

    setWidgets(prev => {
      const newMap = new Map(prev);
      const widget = newMap.get(id);
      if (widget) {
        widget.state = widget.state === 'active' ? 'disabled' : 'active';
      } else {
        newMap.set(id, { id, state: 'active', position: newMap.size, permission: 'full' });
      }
      
      // Update user profile with new widget configuration
      const widgetsArray = Array.from(newMap.values());
      updateProfile(currentUser.id, { widgets: widgetsArray });
      
      return newMap;
    });
  };

  const setWidgetState = async (id: WidgetId, state: WidgetState) => {
    if (!currentUser || currentUser.role !== 'admin') {
      console.warn('Only admins can change widget state');
      return;
    }

    setWidgets(prev => {
      const newMap = new Map(prev);
      const widget = newMap.get(id);
      if (widget) {
        widget.state = state;
      }
      
      // Update user profile with new widget configuration
      const widgetsArray = Array.from(newMap.values());
      updateProfile(currentUser.id, { widgets: widgetsArray });
      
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
