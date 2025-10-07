import WidgetManager from '../WidgetManager';
import { WidgetProvider } from '@/contexts/WidgetContext';

export default function WidgetManagerExample() {
  return (
    <WidgetProvider>
      <div className="p-8">
        <WidgetManager />
      </div>
    </WidgetProvider>
  );
}
