import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TrendingUp } from "lucide-react";

const products = [
  { name: "Notebook Dell i7", sku: "NB-001", vendas: 142, receita: "R$ 498.200", trend: "+18%" },
  { name: "Mouse Logitech MX", sku: "MS-034", vendas: 298, receita: "R$ 89.400", trend: "+24%" },
  { name: "Monitor LG 27\"", sku: "MN-012", vendas: 87, receita: "R$ 174.000", trend: "+9%" },
  { name: "Teclado Mecânico", sku: "TC-089", vendas: 195, receita: "R$ 58.500", trend: "+15%" },
  { name: "Webcam HD 1080p", sku: "WC-056", vendas: 163, receita: "R$ 32.600", trend: "+31%" },
];

export function TopProductsTable() {
  return (
    <Card>
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <TrendingUp className="h-4 w-4 text-success" />
          Top 5 Produtos Mais Vendidos
        </CardTitle>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="text-xs">Produto</TableHead>
              <TableHead className="text-xs">SKU</TableHead>
              <TableHead className="text-xs text-right">Vendas</TableHead>
              <TableHead className="text-xs text-right">Receita</TableHead>
              <TableHead className="text-xs text-right">Trend</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {products.map((p) => (
              <TableRow key={p.sku}>
                <TableCell className="text-sm font-medium">{p.name}</TableCell>
                <TableCell className="text-xs text-muted-foreground">{p.sku}</TableCell>
                <TableCell className="text-sm text-right">{p.vendas}</TableCell>
                <TableCell className="text-sm text-right">{p.receita}</TableCell>
                <TableCell className="text-right">
                  <Badge variant="secondary" className="text-[10px] bg-success/10 text-success border-0">
                    {p.trend}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
