import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Building2, Globe, Phone, MapPin, Save } from "lucide-react";

const SettingsPage = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in max-w-3xl">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Configurações</h1>
          <p className="text-muted-foreground text-sm mt-1">Configure os parâmetros do sistema</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold flex items-center gap-2">
              <Building2 className="h-4 w-4 text-primary" />
              Dados da Empresa
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-sm">Nome da Empresa</Label>
                <Input defaultValue="GestãoPro Ltda." />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">CNPJ</Label>
                <Input defaultValue="12.345.678/0001-90" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm flex items-center gap-1.5"><MapPin className="h-3.5 w-3.5" />Endereço</Label>
                <Input defaultValue="Rua Principal, 100 - São Paulo, SP" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm flex items-center gap-1.5"><Phone className="h-3.5 w-3.5" />Telefone</Label>
                <Input defaultValue="(11) 99999-9999" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm flex items-center gap-1.5"><Globe className="h-3.5 w-3.5" />Moeda</Label>
                <Input defaultValue="BRL (R$)" />
              </div>
              <div className="space-y-2">
                <Label className="text-sm">Fuso Horário</Label>
                <Input defaultValue="America/Sao_Paulo (UTC-3)" />
              </div>
            </div>
            <Button size="sm" className="mt-2"><Save className="h-4 w-4 mr-1.5" />Salvar Configurações</Button>
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
};

export default SettingsPage;
