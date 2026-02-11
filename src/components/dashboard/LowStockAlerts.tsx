import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

const alerts = [
  { name: "Cabo HDMI 2m", current: 3, min: 20, pct: 15 },
  { name: "Pen Drive 32GB", current: 5, min: 30, pct: 17 },
  { name: "Carregador USB-C", current: 2, min: 15, pct: 13 },
  { name: "Fone Bluetooth", current: 4, min: 25, pct: 16 },
  { name: "Capa p/ Notebook", current: 1, min: 10, pct: 10 },
];

export function LowStockAlerts() {
  return (
    <Card className="h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-warning" />
          Estoque Baixo
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((item) => (
            <div key={item.name}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="text-sm font-medium truncate">{item.name}</span>
                <span className="text-xs text-destructive font-medium">{item.current}/{item.min}</span>
              </div>
              <Progress value={item.pct} className="h-1.5" />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
