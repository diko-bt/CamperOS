import LayoutSwitcher from '../LayoutSwitcher';
import { WidgetProvider } from '@/contexts/WidgetContext';

export default function LayoutSwitcherExample() {
  return (
    <WidgetProvider>
      <div className="p-8">
        <LayoutSwitcher />
      </div>
    </WidgetProvider>
  );
}
