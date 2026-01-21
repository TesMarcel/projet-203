import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useVoeux, useUpdateVoeu } from "@/hooks/use-university-data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Check, X, Clock } from "lucide-react";
import { format } from "date-fns";
import { fr } from "date-fns/locale";
import { useToast } from "@/hooks/use-toast";

export default function Wishes() {
  const { data: voeux, isLoading } = useVoeux();
  const updateVoeu = useUpdateVoeu();
  const { toast } = useToast();

  const handleStatusChange = (id: number, status: 'VALIDE' | 'REFUSE') => {
    updateVoeu.mutate(
      { id, statut: status },
      {
        onSuccess: () => {
          toast({
            title: status === 'VALIDE' ? "Vœu validé" : "Vœu refusé",
            description: "Le statut a été mis à jour avec succès.",
            variant: status === 'VALIDE' ? "default" : "destructive",
          });
        }
      }
    );
  };

  if (isLoading) return <Layout><div>Chargement...</div></Layout>;

  return (
    <Layout>
      <PageHeader 
        title="Vœux des Enseignants" 
        description="Validez ou refusez les demandes de créneaux soumises par les enseignants."
      />

      <div className="space-y-4">
        {voeux?.map((voeu: any) => (
          <div 
            key={voeu.id}
            className="group bg-white rounded-xl border border-border p-4 hover:shadow-md transition-all flex flex-col md:flex-row md:items-center gap-4 justify-between"
          >
            <div className="flex items-start gap-4">
              <div className={`p-3 rounded-full shrink-0 ${
                voeu.statut === 'VALIDE' ? 'bg-green-100 text-green-600' :
                voeu.statut === 'REFUSE' ? 'bg-red-100 text-red-600' :
                'bg-amber-100 text-amber-600'
              }`}>
                <Clock className="h-5 w-5" />
              </div>
              
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-bold text-lg">{voeu.enseignant.nom} {voeu.enseignant.prenom}</span>
                  <Badge variant="outline" className="text-xs">{voeu.semestre}</Badge>
                </div>
                <p className="text-muted-foreground">
                  Souhaite le créneau du <span className="font-medium text-foreground">{voeu.creneau.jour}</span> de <span className="font-medium text-foreground">{voeu.creneau.heureDebut}</span> à <span className="font-medium text-foreground">{voeu.creneau.heureFin}</span>
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  Soumis le {voeu.dateSoumission ? format(new Date(voeu.dateSoumission), 'dd MMMM yyyy', { locale: fr }) : '-'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 pl-14 md:pl-0">
              {voeu.statut === 'EN_ATTENTE' ? (
                <>
                  <Button 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700 text-white"
                    onClick={() => handleStatusChange(voeu.id, 'VALIDE')}
                    disabled={updateVoeu.isPending}
                  >
                    <Check className="h-4 w-4 mr-1" /> Valider
                  </Button>
                  <Button 
                    size="sm" 
                    variant="destructive"
                    onClick={() => handleStatusChange(voeu.id, 'REFUSE')}
                    disabled={updateVoeu.isPending}
                  >
                    <X className="h-4 w-4 mr-1" /> Refuser
                  </Button>
                </>
              ) : (
                <Badge className={
                  voeu.statut === 'VALIDE' ? 'bg-green-100 text-green-700 hover:bg-green-100' : 'bg-red-100 text-red-700 hover:bg-red-100'
                }>
                  {voeu.statut}
                </Badge>
              )}
            </div>
          </div>
        ))}

        {voeux?.length === 0 && (
          <div className="text-center py-12 bg-white rounded-xl border border-dashed text-muted-foreground">
            Aucun vœu en attente pour le moment.
          </div>
        )}
      </div>
    </Layout>
  );
}
