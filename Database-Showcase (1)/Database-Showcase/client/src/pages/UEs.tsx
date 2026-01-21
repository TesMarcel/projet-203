import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useUEs, useCreateUE, useEnseignants } from "@/hooks/use-university-data";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, BookOpen } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";

export default function UEs() {
  const { data: ues } = useUEs();
  const { data: enseignants } = useEnseignants();

  return (
    <Layout>
      <PageHeader title="Unités d'Enseignement" description="Catalogue des cours dispensés.">
        <CreateUEDialog enseignants={enseignants || []} />
      </PageHeader>

      <div className="bg-white rounded-xl shadow-sm border border-border overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">Code</TableHead>
              <TableHead>Intitulé</TableHead>
              <TableHead>Enseignant Responsable</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ues?.map((ue) => {
              const prof = enseignants?.find(e => e.id === ue.idEnseignant);
              return (
                <TableRow key={ue.id} className="hover:bg-muted/20">
                  <TableCell className="font-mono font-medium text-primary">{ue.code}</TableCell>
                  <TableCell className="font-medium">{ue.nom}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-secondary flex items-center justify-center text-xs font-bold text-secondary-foreground">
                        {prof ? `${prof.prenom[0]}${prof.nom[0]}` : '?'}
                      </div>
                      <span className="text-sm">{prof ? `${prof.prenom} ${prof.nom}` : 'Non assigné'}</span>
                    </div>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>
    </Layout>
  );
}

function CreateUEDialog({ enseignants }: { enseignants: any[] }) {
  const { toast } = useToast();
  const createMutation = useCreateUE();
  const [open, setOpen] = useState(false);
  const [data, setData] = useState({ code: "", nom: "", idEnseignant: 0 });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMutation.mutate(data, {
      onSuccess: () => {
        toast({ title: "UE créée" });
        setOpen(false);
        setData({ code: "", nom: "", idEnseignant: 0 });
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button><Plus className="mr-2 h-4 w-4" /> Nouvelle UE</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Ajouter une UE</DialogTitle></DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label>Code UE</Label>
            <Input value={data.code} onChange={e => setData({...data, code: e.target.value})} required placeholder="INF101" />
          </div>
          <div className="space-y-2">
            <Label>Intitulé</Label>
            <Input value={data.nom} onChange={e => setData({...data, nom: e.target.value})} required placeholder="Algorithmique" />
          </div>
          <div className="space-y-2">
            <Label>Responsable</Label>
            <Select onValueChange={v => setData({...data, idEnseignant: parseInt(v)})}>
              <SelectTrigger><SelectValue placeholder="Choisir un enseignant" /></SelectTrigger>
              <SelectContent>
                {enseignants.map(e => (
                  <SelectItem key={e.id} value={String(e.id)}>{e.prenom} {e.nom}</SelectItem>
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
