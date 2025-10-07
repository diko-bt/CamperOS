import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Wallet, TrendingUp, TrendingDown, CreditCard } from 'lucide-react';

export default function FinanceWidget() {
  return (
    <Card className="p-6 h-full" data-testid="widget-finance">
      <div className="flex items-center gap-3 mb-6">
        <Wallet className="w-6 h-6 text-chart-2" />
        <div>
          <h2 className="text-2xl font-semibold">Financiën</h2>
          <p className="text-sm text-muted-foreground">Overzicht</p>
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-muted-foreground mb-2">Totaal Saldo</p>
        <div className="flex items-end gap-2">
          <span className="text-4xl font-mono font-semibold">€ 4,285</span>
          <Badge variant="secondary" className="mb-1 flex items-center gap-1">
            <TrendingUp className="w-3 h-3" />
            +12%
          </Badge>
        </div>
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-2/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-chart-2" />
            </div>
            <div>
              <p className="font-medium">Inkomen</p>
              <p className="text-sm text-muted-foreground">Deze maand</p>
            </div>
          </div>
          <span className="font-mono font-semibold text-chart-2">€ 3,200</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-chart-3/20 flex items-center justify-center">
              <TrendingDown className="w-5 h-5 text-chart-3" />
            </div>
            <div>
              <p className="font-medium">Uitgaven</p>
              <p className="text-sm text-muted-foreground">Deze maand</p>
            </div>
          </div>
          <span className="font-mono font-semibold text-chart-3">€ 1,850</span>
        </div>

        <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="font-medium">Creditcard</p>
              <p className="text-sm text-muted-foreground">Beschikbaar</p>
            </div>
          </div>
          <span className="font-mono font-semibold">€ 2,500</span>
        </div>
      </div>
    </Card>
  );
}
