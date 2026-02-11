import { Package, FolderTree, Users, ArrowLeftRight, TrendingUp, DollarSign, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Produtos", value: "1.248", change: "+12%", icon: Package, color: "text-info" },
  { label: "Categorias", value: "34", change: "+3", icon: FolderTree, color: "text-success" },
  { label: "Usuários", value: "18", change: "+2", icon: Users, color: "text-accent" },
  { label: "Movimentações", value: "3.872", change: "+8%", icon: ArrowLeftRight, color: "text-warning" },
  { label: "Receita Mensal", value: "R$ 184.320", change: "+15%", icon: TrendingUp, color: "text-success" },
  { label: "Lucro Bruto", value: "R$ 52.940", change: "+9%", icon: DollarSign, color: "text-info" },
  { label: "Estoque Baixo", value: "7", change: "Alerta", icon: AlertTriangle, color: "text-destructive" },
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-4">
      {stats.map((stat) => (
        <div key={stat.label} className="stat-card group">
          <div className="flex items-center justify-between mb-3">
            <stat.icon className={`h-5 w-5 ${stat.color}`} />
            <span className={`text-[11px] font-medium px-1.5 py-0.5 rounded-full ${
              stat.change.includes("+") ? "bg-success/10 text-success" : 
              stat.change === "Alerta" ? "bg-destructive/10 text-destructive" : "bg-muted text-muted-foreground"
            }`}>
              {stat.change}
            </span>
          </div>
          <p className="text-xl font-bold tracking-tight">{stat.value}</p>
          <p className="text-xs text-muted-foreground mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
