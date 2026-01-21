import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useClasses, useCreateClasse, useFilieres, useCreateFiliere, useDepartements } from "@/hooks/use-university-data";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Plus, GraduationCap } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";

export default function Classes() {
  const { data: classes } = useClasses();
  const { data: filieres } = useFilieres();
  
  return (
    <Layout>
      <PageHeader title="Classes & Filières" description="Organisation pédagogique des groupes d'étudiants.">
        <CreateClasseDialog filieres={filieres || []} />
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {classes?.map((classe) => {
          const filiere = filieres?.find(f => f.id === classe.idFiliere);
          return (
            <Card key={classe.id} className="hover:shadow-lg transition-shadow border-border/60">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-display font-bold text-xl">{classe.nom}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{filiere?.nom || "Filière inconnue"}</p>
                  </div>
                  <div className="bg-primary/10 p-2 rounded-lg text-primary">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                </div>
                <div className="mt-6 flex items-center justify-between text-sm">
                  <div className="bg-secondary px-3 py-1 rounded-full font-medium text-secondary-foreground">
                    {classe.effectif} étudiants
                  </div>
                  <div className="text-muted-foreground">
                    {classe.anneeAcademique}
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </Layout>
  );
}

function CreateClasseDialog({ filieres }: { filieres: any[] }) {
  const { toast } = useToast();
  const createMutation = useCreateClasse();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({
    nom: "",
    effectif: 0,
    anneeAcademique: "2023-2024",
    idFiliere: 0
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(data, {
      onSuccess: () => {
        toast({ title: "Classe créée" });
        setOpen(false);
        setData({ nom: "", effectif: 0, anneeAcademique: "2023-2024", idFiliere: 0 });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button><Plus className="mr-2 h-4 w-4" /> Nouvelle Classe</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Ajouter une classe</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Nom</Label>
            <Input value={data.nom} onChange={e => setData({...data, nom: e.target.value})} required placeholder="L3 Informatique" />
          </div>
          <div className="space-y-2">
            <Label>Effectif</Label>
            <Input type="number" value={data.effectif} onChange={e => setData({...data, effectif: parseInt(e.target.value)})} required />
          </div>
          <div className="space-y-2">
            <Label>Année Académique</Label>
            <Input value={data.anneeAcademique} onChange={e => setData({...data, anneeAcademique: e.target.value})} required />
          </div>
          <div className="space-y-2">
            <Label>Filière</Label>
            <Select onValueChange={v => setData({...data, idFiliere: parseInt(v)})}>
              <SelectTrigger><SelectValue placeholder="Choisir une filière" /></SelectTrigger>
              <SelectContent>
                {filieres.map(f => (
                  <SelectItem key={f.id} value={String(f.id)}>{f.nom}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" disabled={createMutation.isPending} className="w-full">Créer</Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
