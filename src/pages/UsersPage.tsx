import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, MoreHorizontal, Users as UsersIcon } from "lucide-react";

const users = [
  { name: "Diêgo Freire", email: "diego@gestaopro.com", role: "Super Admin", status: "online", lastAccess: "Agora" },
  { name: "Carlos Silva", email: "carlos@gestaopro.com", role: "Administrador", status: "online", lastAccess: "Há 5 min" },
  { name: "Ana Costa", email: "ana@gestaopro.com", role: "Gerente", status: "offline", lastAccess: "Há 2h" },
  { name: "Maria Santos", email: "maria@gestaopro.com", role: "Operador", status: "offline", lastAccess: "Há 1 dia" },
  { name: "João Lima", email: "joao@gestaopro.com", role: "Operador", status: "online", lastAccess: "Há 15 min" },
];

const roleColors: Record<string, string> = {
  "Super Admin": "bg-primary/10 text-primary",
  "Administrador": "bg-info/10 text-info",
  "Gerente": "bg-warning/10 text-warning",
  "Operador": "bg-secondary text-secondary-foreground",
};

const UsersPage = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Usuários</h1>
            <p className="text-muted-foreground text-sm mt-1">Gerencie usuários e níveis de acesso</p>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Novo Usuário</Button>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <UsersIcon className="h-4 w-4 text-primary" />
              Todos os Usuários
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="text-xs">Usuário</TableHead>
                  <TableHead className="text-xs">Email</TableHead>
                  <TableHead className="text-xs">Perfil</TableHead>
                  <TableHead className="text-xs">Status</TableHead>
                  <TableHead className="text-xs">Último Acesso</TableHead>
                  <TableHead className="text-xs w-10"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {users.map((u) => (
                  <TableRow key={u.email}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-xs font-semibold text-primary">
                          {u.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <span className="text-sm font-medium">{u.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{u.email}</TableCell>
                    <TableCell>
                      <Badge variant="secondary" className={`text-[10px] border-0 ${roleColors[u.role]}`}>{u.role}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <div className={`h-2 w-2 rounded-full ${u.status === "online" ? "bg-success" : "bg-muted-foreground/30"}`} />
                        <span className="text-xs text-muted-foreground capitalize">{u.status}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">{u.lastAccess}</TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default UsersPage;
