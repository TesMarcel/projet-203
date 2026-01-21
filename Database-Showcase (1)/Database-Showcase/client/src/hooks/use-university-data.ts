import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import { 
  type InsertDepartement, type InsertFiliere, type InsertClasse, 
  type InsertSalle, type InsertEnseignant, type InsertUE, type InsertCreneau,
  type InsertVoeu, type InsertSeance
} from "@shared/schema";

// --- DEPARTEMENTS ---
export function useDepartements() {
  return useQuery({
    queryKey: [api.departements.list.path],
    queryFn: async () => {
      const res = await fetch(api.departements.list.path);
      if (!res.ok) throw new Error("Failed to fetch departements");
      return api.departements.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateDepartement() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertDepartement) => {
      const res = await fetch(api.departements.create.path, {
        method: api.departements.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create departement");
      return api.departements.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.departements.list.path] }),
  });
}

// --- FILIERES ---
export function useFilieres() {
  return useQuery({
    queryKey: [api.filieres.list.path],
    queryFn: async () => {
      const res = await fetch(api.filieres.list.path);
      if (!res.ok) throw new Error("Failed to fetch filieres");
      return api.filieres.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateFiliere() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertFiliere) => {
      const res = await fetch(api.filieres.create.path, {
        method: api.filieres.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create filiere");
      return api.filieres.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.filieres.list.path] }),
  });
}

// --- SALLES ---
export function useSalles() {
  return useQuery({
    queryKey: [api.salles.list.path],
    queryFn: async () => {
      const res = await fetch(api.salles.list.path);
      if (!res.ok) throw new Error("Failed to fetch salles");
      return api.salles.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSalle() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSalle) => {
      const res = await fetch(api.salles.create.path, {
        method: api.salles.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create salle");
      return api.salles.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.salles.list.path] }),
  });
}

// --- CRENEAUX ---
export function useCreneaux() {
  return useQuery({
    queryKey: [api.creneaux.list.path],
    queryFn: async () => {
      const res = await fetch(api.creneaux.list.path);
      if (!res.ok) throw new Error("Failed to fetch creneaux");
      return api.creneaux.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateCreneau() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertCreneau) => {
      const res = await fetch(api.creneaux.create.path, {
        method: api.creneaux.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create creneau");
      return api.creneaux.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.creneaux.list.path] }),
  });
}

// --- ENSEIGNANTS ---
export function useEnseignants() {
  return useQuery({
    queryKey: [api.enseignants.list.path],
    queryFn: async () => {
      const res = await fetch(api.enseignants.list.path);
      if (!res.ok) throw new Error("Failed to fetch enseignants");
      return api.enseignants.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateEnseignant() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertEnseignant) => {
      const res = await fetch(api.enseignants.create.path, {
        method: api.enseignants.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create enseignant");
      return api.enseignants.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.enseignants.list.path] }),
  });
}

// --- CLASSES ---
export function useClasses() {
  return useQuery({
    queryKey: [api.classes.list.path],
    queryFn: async () => {
      const res = await fetch(api.classes.list.path);
      if (!res.ok) throw new Error("Failed to fetch classes");
      return api.classes.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateClasse() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertClasse) => {
      const res = await fetch(api.classes.create.path, {
        method: api.classes.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create classe");
      return api.classes.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.classes.list.path] }),
  });
}

// --- UES ---
export function useUEs() {
  return useQuery({
    queryKey: [api.ues.list.path],
    queryFn: async () => {
      const res = await fetch(api.ues.list.path);
      if (!res.ok) throw new Error("Failed to fetch UEs");
      return api.ues.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateUE() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertUE) => {
      const res = await fetch(api.ues.create.path, {
        method: api.ues.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create UE");
      return api.ues.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.ues.list.path] }),
  });
}

// --- VOEUX ---
export function useVoeux() {
  return useQuery({
    queryKey: [api.voeux.list.path],
    queryFn: async () => {
      const res = await fetch(api.voeux.list.path);
      if (!res.ok) throw new Error("Failed to fetch voeux");
      return api.voeux.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateVoeu() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertVoeu) => {
      const res = await fetch(api.voeux.create.path, {
        method: api.voeux.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create voeu");
      return api.voeux.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.voeux.list.path] }),
  });
}

export function useUpdateVoeu() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: number } & Partial<InsertVoeu>) => {
      const url = buildUrl(api.voeux.update.path, { id });
      const res = await fetch(url, {
        method: api.voeux.update.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updates),
      });
      if (!res.ok) throw new Error("Failed to update voeu");
      return api.voeux.update.responses[200].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.voeux.list.path] }),
  });
}

// --- SEANCES ---
export function useSeances(filters?: { idClasse?: string; idEnseignant?: string; semestre?: string }) {
  // Construct query string for cache key stability
  const queryString = filters ? JSON.stringify(filters) : '';
  
  return useQuery({
    queryKey: [api.seances.list.path, queryString],
    queryFn: async () => {
      // Manually build URL with query params since buildUrl handles path params
      let url = api.seances.list.path;
      if (filters) {
        const params = new URLSearchParams();
        if (filters.idClasse) params.append('idClasse', filters.idClasse);
        if (filters.idEnseignant) params.append('idEnseignant', filters.idEnseignant);
        if (filters.semestre) params.append('semestre', filters.semestre);
        url += `?${params.toString()}`;
      }
      
      const res = await fetch(url);
      if (!res.ok) throw new Error("Failed to fetch seances");
      return api.seances.list.responses[200].parse(await res.json());
    },
  });
}

export function useCreateSeance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertSeance) => {
      const res = await fetch(api.seances.create.path, {
        method: api.seances.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("Failed to create seance");
      return api.seances.create.responses[201].parse(await res.json());
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.seances.list.path] }),
  });
}

export function useDeleteSeance() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const url = buildUrl(api.seances.delete.path, { id });
      const res = await fetch(url, { method: api.seances.delete.method });
      if (!res.ok) throw new Error("Failed to delete seance");
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [api.seances.list.path] }),
  });
}

// --- HISTORIQUE ---
export function useHistorique() {
  return useQuery({
    queryKey: [api.historique.list.path],
    queryFn: async () => {
      const res = await fetch(api.historique.list.path);
      if (!res.ok) throw new Error("Failed to fetch historique");
      return api.historique.list.responses[200].parse(await res.json());
    },
  });
}
