import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const data = [
  { category: "Eletrônicos", vendas: 420 },
  { category: "Alimentos", vendas: 380 },
  { category: "Vestuário", vendas: 310 },
  { category: "Limpeza", vendas: 270 },
  { category: "Bebidas", vendas: 240 },
  { category: "Saúde", vendas: 190 },
];

export function SalesByCategoryChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Vendas por Categoria</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 90%)" />
            <XAxis dataKey="category" tick={{ fontSize: 11 }} stroke="hsl(220 10% 45%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 45%)" />
            <Tooltip
              contentStyle={{
                background: "hsl(0 0% 100%)",
                border: "1px solid hsl(220 15% 90%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
            />
            <Bar dataKey="vendas" fill="hsl(215 70% 28%)" radius={[4, 4, 0, 0]} name="Vendas" />
          </BarChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
