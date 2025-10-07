import DashboardHeader from '../DashboardHeader';
import { ThemeProvider } from '@/contexts/ThemeContext';
import { WidgetProvider } from '@/contexts/WidgetContext';

export default function DashboardHeaderExample() {
  return (
    <ThemeProvider>
      <WidgetProvider>
        <DashboardHeader />
      </WidgetProvider>
    </ThemeProvider>
  );
}
