import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, ArrowDownLeft, ArrowUpRight, ArrowLeftRight, Settings2 } from "lucide-react";

const movements = [
  { id: 1, type: "entrada", product: "Notebook Dell i7", qty: 50, user: "Carlos Silva", date: "11/02/2026 14:32", reason: "Compra fornecedor" },
  { id: 2, type: "saida", product: "Mouse Logitech MX", qty: 15, user: "Ana Costa", date: "11/02/2026 13:18", reason: "Venda cliente" },
  { id: 3, type: "transferencia", product: "Monitor LG 27\"", qty: 8, user: "Diêgo Freire", date: "11/02/2026 11:45", reason: "Transf. filial SP" },
  { id: 4, type: "entrada", product: "Teclado Mecânico", qty: 100, user: "Maria Santos", date: "10/02/2026 16:20", reason: "Reposição" },
  { id: 5, type: "saida", product: "Webcam HD 1080p", qty: 22, user: "João Lima", date: "10/02/2026 10:05", reason: "Venda e-commerce" },
  { id: 6, type: "ajuste", product: "Cabo HDMI 2m", qty: -5, user: "Diêgo Freire", date: "09/02/2026 09:30", reason: "Ajuste inventário" },
];

const typeConfig: Record<string, { icon: any; label: string; className: string }> = {
  entrada: { icon: ArrowDownLeft, label: "Entrada", className: "bg-success/10 text-success" },
  saida: { icon: ArrowUpRight, label: "Saída", className: "bg-destructive/10 text-destructive" },
  transferencia: { icon: ArrowLeftRight, label: "Transferência", className: "bg-info/10 text-info" },
  ajuste: { icon: Settings2, label: "Ajuste", className: "bg-warning/10 text-warning" },
};

const Movements = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Movimentações</h1>
            <p className="text-muted-foreground text-sm mt-1">Registro de todas as movimentações de estoque</p>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Nova Movimentação</Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-semibold">Histórico</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Buscar..." className="pl-9 h-9 w-56 text-sm" />
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Tipo</TableHead>
                  <TableHead className="text-xs">Produto</TableHead>
                  <TableHead className="text-xs text-right">Qtd</TableHead>
                  <TableHead className="text-xs">Motivo</TableHead>
                  <TableHead className="text-xs">Responsável</TableHead>
                  <TableHead className="text-xs">Data</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {movements.map((m) => {
                  const config = typeConfig[m.type];
                  const Icon = config.icon;
                  return (
                    <TableRow key={m.id}>
                      <TableCell>
                        <Badge variant="secondary" className={`text-[10px] border-0 gap-1 ${config.className}`}>
                          <Icon className="h-3 w-3" />{config.label}
                        </Badge>
                      </TableCell>
                      <TableCell className="text-sm font-medium">{m.product}</TableCell>
                      <TableCell className="text-sm text-right font-medium">{m.qty > 0 ? `+${m.qty}` : m.qty}</TableCell>
                      <TableCell className="text-sm text-muted-foreground">{m.reason}</TableCell>
                      <TableCell className="text-sm">{m.user}</TableCell>
                      <TableCell className="text-xs text-muted-foreground">{m.date}</TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Movements;
