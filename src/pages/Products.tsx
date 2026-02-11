import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Search, Filter, Download, Upload, MoreHorizontal, Package } from "lucide-react";
import { useState } from "react";

const mockProducts = [
  { id: 1, sku: "NB-001", name: "Notebook Dell i7", category: "Eletrônicos", cost: 3200, price: 4500, stock: 45, min: 10, status: "Ativo" },
  { id: 2, sku: "MS-034", name: "Mouse Logitech MX", category: "Periféricos", cost: 180, price: 300, stock: 128, min: 30, status: "Ativo" },
  { id: 3, sku: "MN-012", name: "Monitor LG 27\"", category: "Eletrônicos", cost: 1400, price: 2000, stock: 22, min: 15, status: "Ativo" },
  { id: 4, sku: "TC-089", name: "Teclado Mecânico", category: "Periféricos", cost: 200, price: 350, stock: 89, min: 25, status: "Ativo" },
  { id: 5, sku: "WC-056", name: "Webcam HD 1080p", category: "Periféricos", cost: 120, price: 200, stock: 63, min: 20, status: "Ativo" },
  { id: 6, sku: "HD-023", name: "HD Externo 1TB", category: "Armazenamento", cost: 280, price: 420, stock: 3, min: 10, status: "Ativo" },
  { id: 7, sku: "CB-078", name: "Cabo HDMI 2m", category: "Acessórios", cost: 15, price: 35, stock: 3, min: 50, status: "Ativo" },
  { id: 8, sku: "FN-045", name: "Fone Bluetooth", category: "Áudio", cost: 95, price: 180, stock: 4, min: 25, status: "Inativo" },
];

const Products = () => {
  const [search, setSearch] = useState("");
  const filtered = mockProducts.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase()) || p.sku.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Produtos</h1>
            <p className="text-muted-foreground text-sm mt-1">Gerencie seu catálogo de produtos</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm"><Upload className="h-4 w-4 mr-1.5" />Importar</Button>
            <Button variant="outline" size="sm"><Download className="h-4 w-4 mr-1.5" />Exportar</Button>
            <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Novo Produto</Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center justify-between">
              <CardTitle className="text-base font-semibold flex items-center gap-2">
                <Package className="h-4 w-4 text-primary" />
                Lista de Produtos
              </CardTitle>
              <div className="flex gap-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Buscar produto ou SKU..."
                    className="pl-9 h-9 w-64 text-sm"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                  />
                </div>
                <Button variant="outline" size="sm"><Filter className="h-4 w-4" /></Button>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">SKU</TableHead>
                  <TableHead className="text-xs">Produto</TableHead>
                  <TableHead className="text-xs">Categoria</TableHead>
                  <TableHead className="text-xs text-right">Custo</TableHead>
                  <TableHead className="text-xs text-right">Preço</TableHead>
                  <TableHead className="text-xs text-right">Margem</TableHead>
                  <TableHead className="text-xs text-right">Estoque</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((p) => {
                  const margin = (((p.price - p.cost) / p.price) * 100).toFixed(0);
                  const lowStock = p.stock <= p.min;
                  return (
                    <TableRow key={p.id}>
                      <TableCell className="text-xs text-muted-foreground font-mono">{p.sku}</TableCell>
                      <TableCell className="text-sm font-medium">{p.name}</TableCell>
                      <TableCell className="text-sm">{p.category}</TableCell>
                      <TableCell className="text-sm text-right">R$ {p.cost.toLocaleString("pt-BR")}</TableCell>
                      <TableCell className="text-sm text-right font-medium">R$ {p.price.toLocaleString("pt-BR")}</TableCell>
                      <TableCell className="text-sm text-right">
                        <Badge variant="secondary" className="text-[10px] bg-success/10 text-success border-0">{margin}%</Badge>
                      </TableCell>
                      <TableCell className={`text-sm text-right font-medium ${lowStock ? "text-destructive" : ""}`}>
                        {p.stock}
                        {lowStock && <span className="text-[10px] ml-1">⚠</span>}
                      </TableCell>
                      <TableCell>
                        <Badge variant={p.status === "Ativo" ? "default" : "secondary"} className="text-[10px]">
                          {p.status}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </TableCell>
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

export default Products;
