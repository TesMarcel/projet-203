import Layout from "@/components/Layout";
import { PageHeader } from "@/components/PageHeader";
import { useEnseignants, useCreateEnseignant } from "@/hooks/use-university-data";
import { Button } from "@/components/ui/button";
import { Plus, Search, Mail, Fingerprint, Trash2, Edit } from "lucide-react";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { insertEnseignantSchema, type InsertEnseignant } from "@shared/schema";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export default function Teachers() {
  const { data: enseignants, isLoading } = useEnseignants();
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);

  const filteredTeachers = enseignants?.filter((t) => 
    t.nom.toLowerCase().includes(search.toLowerCase()) || 
    t.prenom.toLowerCase().includes(search.toLowerCase()) ||
    t.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Layout>
      <PageHeader 
        title="Enseignants" 
        description="Gérez le corps professoral, leurs accès et leurs informations."
      >
        <CreateTeacherDialog open={open} onOpenChange={setOpen} />
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Rechercher par nom, email..." 
            className="pl-10 bg-white"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="h-40 rounded-xl bg-muted animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTeachers?.map((teacher) => (
            <div 
              key={teacher.id} 
              className="bg-white rounded-xl border border-border/60 p-6 hover:shadow-lg transition-all duration-300 group relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary/0 group-hover:bg-primary transition-all duration-300" />
              
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12 border-2 border-white shadow-sm">
                    <AvatarFallback className="bg-primary/10 text-primary font-bold">
                      {teacher.prenom[0]}{teacher.nom[0]}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-bold text-lg leading-none">{teacher.prenom} {teacher.nom}</h3>
                    <p className="text-xs text-muted-foreground mt-1 bg-muted px-2 py-0.5 rounded-full w-fit">Enseignant</p>
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-sm text-muted-foreground">
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary/70" />
                  <span className="truncate">{teacher.email}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Fingerprint className="h-4 w-4 text-primary/70" />
                  <span className="font-mono text-xs bg-slate-100 px-2 py-0.5 rounded">{teacher.login}</span>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border/50 flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-primary">
                  <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive">
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}

          {filteredTeachers?.length === 0 && (
            <div className="col-span-full py-12 text-center text-muted-foreground bg-white rounded-xl border border-dashed border-border">
              <div className="mx-auto h-12 w-12 rounded-full bg-muted flex items-center justify-center mb-4">
                <Users className="h-6 w-6 opacity-50" />
              </div>
              <p>Aucun enseignant trouvé.</p>
            </div>
          )}
        </div>
      )}
    </Layout>
  );
}

function CreateTeacherDialog({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
  const { toast } = useToast();
  const createMutation = useCreateEnseignant();
  
  const form = useForm<InsertEnseignant>({
    resolver: zodResolver(insertEnseignantSchema),
    defaultValues: {
      nom: "",
      prenom: "",
      email: "",
      login: "",
      motDePasse: "",
    },
  });

  function onSubmit(data: InsertEnseignant) {
    createMutation.mutate(data, {
      onSuccess: () => {
        toast({ title: "Succès", description: "L'enseignant a été ajouté avec succès." });
        onOpenChange(false);
        form.reset();
      },
      onError: (err) => {
        toast({ title: "Erreur", description: err.message, variant: "destructive" });
      },
    });
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button className="shadow-lg shadow-primary/20 hover:shadow-primary/30">
          <Plus className="mr-2 h-4 w-4" /> Nouveau Professeur
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Ajouter un enseignant</DialogTitle>
          <DialogDescription>
            Créez un nouveau compte enseignant. Il recevra ses accès par email.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="prenom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Prénom</FormLabel>
                    <FormControl><Input placeholder="Jean" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="nom"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Nom</FormLabel>
                    <FormControl><Input placeholder="Dupont" {...field} /></FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>
            
            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl><Input type="email" placeholder="jean.dupont@univ.fr" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="login"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Login</FormLabel>
                  <FormControl><Input placeholder="jdupont" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="motDePasse"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Mot de passe</FormLabel>
                  <FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="flex justify-end pt-4">
              <Button type="submit" disabled={createMutation.isPending} className="w-full">
                {createMutation.isPending ? "Création..." : "Créer le compte"}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
