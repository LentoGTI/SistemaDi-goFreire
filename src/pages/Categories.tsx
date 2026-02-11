import AppLayout from "@/components/AppLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Plus, FolderTree, ChevronRight } from "lucide-react";

const categories = [
  { name: "Eletrônicos", count: 342, subs: ["Notebooks", "Desktops", "Componentes"] },
  { name: "Periféricos", count: 218, subs: ["Mouses", "Teclados", "Webcams"] },
  { name: "Armazenamento", count: 89, subs: ["HDs", "SSDs", "Pen Drives"] },
  { name: "Acessórios", count: 156, subs: ["Cabos", "Adaptadores", "Suportes"] },
  { name: "Áudio", count: 74, subs: ["Fones", "Caixas de Som", "Microfones"] },
  { name: "Redes", count: 63, subs: ["Roteadores", "Switches", "Cabos de Rede"] },
];

const Categories = () => {
  return (
    <AppLayout>
      <div className="space-y-6 animate-fade-in">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight">Categorias</h1>
            <p className="text-muted-foreground text-sm mt-1">Organize produtos em categorias hierárquicas</p>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1.5" />Nova Categoria</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat) => (
            <Card key={cat.name} className="hover:shadow-md transition-shadow cursor-pointer group">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FolderTree className="h-4 w-4 text-primary" />
                    {cat.name}
                  </div>
                  <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">{cat.count}</p>
                <p className="text-xs text-muted-foreground mb-3">produtos</p>
                <div className="flex flex-wrap gap-1.5">
                  {cat.subs.map((sub) => (
                    <Badge key={sub} variant="secondary" className="text-[10px] font-normal">
                      {sub}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
};

export default Categories;
