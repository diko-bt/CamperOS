import { useUser } from '@/contexts/UserContext';
import type { WidgetId } from '@shared/schema';

export function useWidgetPermission(widgetId: WidgetId) {
  const { hasWidgetPermission, getWidgetPermission, isAdmin } = useUser();
  
  const permission = getWidgetPermission(widgetId);
  const canView = hasWidgetPermission(widgetId, 'view-only');
  const canEdit = hasWidgetPermission(widgetId, 'full');
  const isReadOnly = permission === 'view-only';
  
  return {
    permission,
    canView,
    canEdit,
    isReadOnly,
    isAdmin
  };
}
