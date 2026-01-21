import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useHistorique } from "@/hooks/use-university-data";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { fr } from "date-fns/locale";

export default function History() {
  const { data: historique } = useHistorique();

  return (
    <Layout>
      <PageHeader title="Historique" description="Journal des actions effectuées sur la plateforme." />
      
      <div className="space-y-4 max-w-4xl">
        {historique?.map((item) => (
          <Card key={item.id} className="border-l-4 border-l-primary shadow-sm">
            <CardContent className="p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-lg">{item.typeAction}</p>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-primary">{item.auteur}</p>
                <p className="text-xs text-muted-foreground">
                  {item.dateAction ? format(new Date(item.dateAction), 'dd MMM yyyy HH:mm', { locale: fr }) : '-'}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </Layout>
  );
}
