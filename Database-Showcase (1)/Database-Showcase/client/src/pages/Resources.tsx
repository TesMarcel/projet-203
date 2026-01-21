import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useSalles, useCreneaux, useCreateSalle, useCreateCreneau } from "@/hooks/use-university-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { InsertSalle, InsertCreneau } from "@shared/schema";

export default function Resources() {
  return (
    <Layout>
      <PageHeader 
        title="Ressources" 
        description="Gérez les salles de cours et les créneaux horaires disponibles."
      />

      <Tabs defaultValue="salles" className="space-y-6">
        <TabsList className="bg-white p-1 border border-border rounded-xl">
          <TabsTrigger value="salles" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Salles</TabsTrigger>
          <TabsTrigger value="creneaux" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">Créneaux Horaires</TabsTrigger>
        </TabsList>

        <TabsContent value="salles">
          <SallesTab />
        </TabsContent>

        <TabsContent value="creneaux">
          <CreneauxTab />
        </TabsContent>
      </Tabs>
    </Layout>
  );
}

function SallesTab() {
  const { data: salles } = useSalles();
  const createSalle = useCreateSalle();
  const { toast } = useToast();
  const [newSalle, setNewSalle] = useState({ nom: "", capacite: 30 });

  const handleCreate = () => {
    createSalle.mutate(newSalle, {
      onSuccess: () => {
        toast({ title: "Salle créée" });
        setNewSalle({ nom: "", capacite: 30 });
      }
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card className="md:col-span-2">
        <CardHeader>
          <CardTitle>Liste des Salles</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {salles?.map((salle) => (
              <div key={salle.id} className="p-4 rounded-lg bg-secondary/50 border border-border flex flex-col items-center text-center">
                <span className="font-bold text-lg">{salle.nom}</span>
                <span className="text-xs text-muted-foreground">{salle.capacite} places</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Nouvelle Salle</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Nom de la salle</Label>
            <Input 
              placeholder="Ex: A101" 
              value={newSalle.nom}
              onChange={(e) => setNewSalle({ ...newSalle, nom: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <Label>Capacité</Label>
            <Input 
              type="number"
              value={newSalle.capacite}
              onChange={(e) => setNewSalle({ ...newSalle, capacite: parseInt(e.target.value) })}
            />
          </div>
          <Button onClick={handleCreate} disabled={createSalle.isPending} className="w-full">
            <Plus className="mr-2 h-4 w-4" /> Ajouter
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function CreneauxTab() {
  const { data: creneaux } = useCreneaux();
  // Simplified for brevity - assume similar structure to SallesTab
  return (
    <Card>
      <CardHeader><CardTitle>Créneaux Définis</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-2">
          {creneaux?.map((c) => (
            <div key={c.id} className="flex items-center justify-between p-3 border rounded-lg bg-white">
              <span className="font-medium w-24">{c.jour}</span>
              <span className="font-mono text-sm bg-muted px-2 py-1 rounded">{c.heureDebut} - {c.heureFin}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
