import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

const data = [
  { month: "Jan", entradas: 42000, saidas: 28000 },
  { month: "Fev", entradas: 38000, saidas: 31000 },
  { month: "Mar", entradas: 51000, saidas: 35000 },
  { month: "Abr", entradas: 47000, saidas: 32000 },
  { month: "Mai", entradas: 55000, saidas: 39000 },
  { month: "Jun", entradas: 61000, saidas: 42000 },
  { month: "Jul", entradas: 58000, saidas: 38000 },
  { month: "Ago", entradas: 64000, saidas: 45000 },
  { month: "Set", entradas: 69000, saidas: 48000 },
  { month: "Out", entradas: 72000, saidas: 51000 },
  { month: "Nov", entradas: 78000, saidas: 54000 },
  { month: "Dez", entradas: 84000, saidas: 59000 },
];

export function RevenueChart() {
  return (
    <Card>
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-semibold">Entradas vs Saídas</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={280}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 15% 90%)" />
            <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220 10% 45%)" />
            <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 45%)" tickFormatter={(v) => `${v / 1000}k`} />
            <Tooltip
              contentStyle={{
                background: "hsl(0 0% 100%)",
                border: "1px solid hsl(220 15% 90%)",
                borderRadius: "8px",
                fontSize: "12px",
              }}
              formatter={(value: number) => [`R$ ${value.toLocaleString("pt-BR")}`, ""]}
            />
            <Legend iconType="circle" iconSize={8} />
            <Line type="monotone" dataKey="entradas" stroke="hsl(200 80% 50%)" strokeWidth={2.5} dot={false} name="Entradas" />
            <Line type="monotone" dataKey="saidas" stroke="hsl(0 72% 51%)" strokeWidth={2.5} dot={false} name="Saídas" />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
