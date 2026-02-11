import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Shield, Lock, Eye, Edit, Trash2, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const roles = [
  {
    name: "Super Admin",
    desc: "Acesso total ao sistema",
    modules: { dashboard: "total", produtos: "total", movimentacoes: "total", categorias: "total", relatorios: "total", usuarios: "total", configuracoes: "total" },
  },
  {
    name: "Administrador",
    desc: "Acesso administrativo sem configurações avançadas",
    modules: { dashboard: "total", produtos: "total", movimentacoes: "total", categorias: "total", relatorios: "total", usuarios: "leitura", configuracoes: "nenhum" },
  },
  {
    name: "Gerente",
    desc: "Gerenciamento operacional",
    modules: { dashboard: "total", produtos: "editar", movimentacoes: "total", categorias: "leitura", relatorios: "total", usuarios: "nenhum", configuracoes: "nenhum" },
  },
  {
    name: "Operador",
    desc: "Operações básicas de estoque",
    modules: { dashboard: "leitura", produtos: "leitura", movimentacoes: "editar", categorias: "leitura", relatorios: "nenhum", usuarios: "nenhum", configuracoes: "nenhum" },
  },
];

const permIcon: Record<string, { icon: any; className: string }> = {
  total: { icon: Check, className: "text-success" },
  editar: { icon: Edit, className: "text-info" },
  leitura: { icon: Eye, className: "text-warning" },
  nenhum: { icon: Lock, className: "text-muted-foreground/40" },
};

const modules = ["dashboard", "produtos", "movimentacoes", "categorias", "relatorios", "usuarios", "configuracoes"];

const Permissions = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Permissões</h1>
          <p className="text-muted-foreground text-sm mt-1">Gerencie os níveis de acesso por perfil</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Shield className="h-4 w-4 text-primary" />
              Matriz de Permissões
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-2 text-xs font-medium text-muted-foreground">Perfil</th>
                    {modules.map((m) => (
                      <th key={m} className="text-center py-3 px-2 text-xs font-medium text-muted-foreground capitalize">{m}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {roles.map((role) => (
                    <tr key={role.name} className="border-b border-border/50">
                      <td className="py-3 px-2">
                        <p className="font-medium text-sm">{role.name}</p>
                        <p className="text-[11px] text-muted-foreground">{role.desc}</p>
                      </td>
                      {modules.map((m) => {
                        const perm = role.modules[m as keyof typeof role.modules];
                        const config = permIcon[perm];
                        const Icon = config.icon;
                        return (
                          <td key={m} className="text-center py-3 px-2">
                            <div className="flex items-center justify-center">
                              <Icon className={`h-4 w-4 ${config.className}`} />
                            </div>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex gap-4 mt-4 text-[11px] text-muted-foreground">
              <span className="flex items-center gap-1"><Check className="h-3 w-3 text-success" />Total</span>
              <span className="flex items-center gap-1"><Edit className="h-3 w-3 text-info" />Editar</span>
              <span className="flex items-center gap-1"><Eye className="h-3 w-3 text-warning" />Leitura</span>
              <span className="flex items-center gap-1"><Lock className="h-3 w-3 text-muted-foreground/40" />Nenhum</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default Permissions;
