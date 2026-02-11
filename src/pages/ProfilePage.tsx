import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { User, Mail, Shield, Camera, Clock, Monitor } from "lucide-react";

const activities = [
  { action: "Login realizado", date: "11/02/2026 08:15", ip: "189.45.32.12" },
  { action: "Produto editado: Notebook Dell i7", date: "10/02/2026 16:40", ip: "189.45.32.12" },
  { action: "Relatório exportado", date: "10/02/2026 14:22", ip: "189.45.32.12" },
  { action: "Novo usuário criado: João Lima", date: "09/02/2026 11:30", ip: "200.18.67.45" },
];

const ProfilePage = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Perfil</h1>
          <p className="text-muted-foreground text-sm mt-1">Gerencie suas informações pessoais</p>
        </div>

        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row items-start gap-6">
              <div className="relative">
                <div className="h-24 w-24 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground text-2xl font-bold">
                  DF
                </div>
                <button className="absolute -bottom-1 -right-1 h-8 w-8 rounded-full bg-accent flex items-center justify-center text-accent-foreground shadow-sm">
                  <Camera className="h-4 w-4" />
                </button>
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold">Diêgo Freire</h2>
                <p className="text-sm text-muted-foreground flex items-center gap-1.5 mt-1">
                  <Mail className="h-3.5 w-3.5" />diego@gestaopro.com
                </p>
                <div className="flex gap-2 mt-3">
                  <Badge className="bg-primary/10 text-primary border-0">
                    <Shield className="h-3 w-3 mr-1" />Super Admin
                  </Badge>
                  <Badge variant="secondary" className="bg-success/10 text-success border-0">
                    <div className="h-1.5 w-1.5 rounded-full bg-success mr-1" />Online
                  </Badge>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <User className="h-4 w-4 text-primary" />
              Dados Pessoais
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Nome Completo</Label>
                <Input defaultValue="Diêgo Freire" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Email</Label>
                <Input defaultValue="diego@gestaopro.com" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Cargo</Label>
                <Input defaultValue="Administrador Geral" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Telefone</Label>
                <Input defaultValue="(11) 99999-9999" />
              </div>
            </div>
            <Button size="sm">Salvar Alterações</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              Atividades Recentes
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {activities.map((a, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                  <div>
                    <p className="text-sm font-medium">{a.action}</p>
                    <p className="text-xs text-muted-foreground">{a.date}</p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Monitor className="h-3 w-3" />{a.ip}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default ProfilePage;
