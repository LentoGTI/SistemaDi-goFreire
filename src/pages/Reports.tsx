import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, BarChart3, TrendingUp, Package, DollarSign } from "lucide-react";

const reports = [
  { title: "Estoque Atual", desc: "Posição completa do estoque", icon: Package, color: "text-info" },
  { title: "Relatório Financeiro", desc: "Receitas, custos e lucro", icon: DollarSign, color: "text-success" },
  { title: "Movimentações", desc: "Histórico por período", icon: BarChart3, color: "text-accent" },
  { title: "Produtos Mais Vendidos", desc: "Ranking de vendas", icon: TrendingUp, color: "text-warning" },
  { title: "Menor Giro", desc: "Produtos com baixa rotação", icon: FileText, color: "text-destructive" },
  { title: "Relatório de Lucro", desc: "Margem e rentabilidade", icon: DollarSign, color: "text-success" },
];

const Reports = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Relatórios</h1>
          <p className="text-muted-foreground text-sm mt-1">Gere relatórios detalhados e exporte em PDF, Excel ou CSV</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {reports.map((r) => (
            <Card key={r.title} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center gap-2">
                  <r.icon className={`h-5 w-5 ${r.color}`} />
                  {r.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">{r.desc}</p>
                <div className="flex gap-2">
                  <Button size="sm" variant="outline" className="text-xs"><Download className="h-3 w-3 mr-1" />PDF</Button>
                  <Button size="sm" variant="outline" className="text-xs"><Download className="h-3 w-3 mr-1" />Excel</Button>
                  <Button size="sm" variant="outline" className="text-xs"><Download className="h-3 w-3 mr-1" />CSV</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Reports;
