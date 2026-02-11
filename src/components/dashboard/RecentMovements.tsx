import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight } from "lucide-react";

const movements = [
  { type: "entrada", product: "Notebook Dell i7", qty: 50, user: "Carlos Silva", time: "Há 12 min" },
  { type: "saida", product: "Mouse Logitech MX", qty: 15, user: "Ana Costa", time: "Há 28 min" },
  { type: "transferencia", product: "Monitor LG 27\"", qty: 8, user: "Diêgo Freire", time: "Há 1h" },
  { type: "entrada", product: "Teclado Mecânico", qty: 100, user: "Maria Santos", time: "Há 2h" },
  { type: "saida", product: "Webcam HD 1080p", qty: 22, user: "João Lima", time: "Há 3h" },
];

const typeConfig = {
  entrada: { icon: ArrowDownLeft, label: "Entrada", className: "text-success bg-success/10" },
  saida: { icon: ArrowUpRight, label: "Saída", className: "text-destructive bg-destructive/10" },
  transferencia: { icon: ArrowLeftRight, label: "Transf.", className: "text-info bg-info/10" },
};

export function RecentMovements() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">Movimentações Recentes</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {movements.map((m, i) => {
            const config = typeConfig[m.type as keyof typeof typeConfig];
            const Icon = config.icon;
            return (
              <div key={i} className="flex items-center gap-3 py-2 border-b border-border/50 last:border-0">
                <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 ${config.className}`}>
                  <Icon className="h-4 w-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{m.product}</p>
                  <p className="text-[11px] text-muted-foreground">{m.user} · {m.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-semibold">{m.type === "saida" ? "-" : "+"}{m.qty}</p>
                  <p className="text-[10px] text-muted-foreground">{config.label}</p>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
