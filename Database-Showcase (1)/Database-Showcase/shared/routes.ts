import { z } from 'zod';
import { 
  insertDepartementSchema, insertFiliereSchema, insertClasseSchema, 
  insertSalleSchema, insertEnseignantSchema, insertUESchema, 
  insertCreneauSchema, insertVoeuSchema, insertSeanceSchema, insertHistoriqueSchema,
  departements, filieres, classes, salles, enseignants, ues, creneaux, voeux, seances, historique
} from './schema';

// Shared Error Schemas
export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  // --- Referentials (Departements, Filieres, Salles, Creneaux) ---
  departements: {
    list: {
      method: 'GET' as const,
      path: '/api/departements',
      responses: { 200: z.array(z.custom<typeof departements.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/departements',
      input: insertDepartementSchema,
      responses: { 201: z.custom<typeof departements.$inferSelect>() },
    },
  },
  filieres: {
    list: {
      method: 'GET' as const,
      path: '/api/filieres',
      responses: { 200: z.array(z.custom<typeof filieres.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/filieres',
      input: insertFiliereSchema,
      responses: { 201: z.custom<typeof filieres.$inferSelect>() },
    },
  },
  salles: {
    list: {
      method: 'GET' as const,
      path: '/api/salles',
      responses: { 200: z.array(z.custom<typeof salles.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/salles',
      input: insertSalleSchema,
      responses: { 201: z.custom<typeof salles.$inferSelect>() },
    },
  },
  creneaux: {
    list: {
      method: 'GET' as const,
      path: '/api/creneaux',
      responses: { 200: z.array(z.custom<typeof creneaux.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/creneaux',
      input: insertCreneauSchema,
      responses: { 201: z.custom<typeof creneaux.$inferSelect>() },
    },
  },

  // --- Actors (Enseignants, Classes) ---
  enseignants: {
    list: {
      method: 'GET' as const,
      path: '/api/enseignants',
      responses: { 200: z.array(z.custom<typeof enseignants.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/enseignants',
      input: insertEnseignantSchema,
      responses: { 201: z.custom<typeof enseignants.$inferSelect>() },
    },
  },
  classes: {
    list: {
      method: 'GET' as const,
      path: '/api/classes',
      responses: { 200: z.array(z.custom<typeof classes.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/classes',
      input: insertClasseSchema,
      responses: { 201: z.custom<typeof classes.$inferSelect>() },
    },
  },

  // --- Curriculum (UEs) ---
  ues: {
    list: {
      method: 'GET' as const,
      path: '/api/ues',
      responses: { 200: z.array(z.custom<typeof ues.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/ues',
      input: insertUESchema,
      responses: { 201: z.custom<typeof ues.$inferSelect>() },
    },
  },

  // --- Core Business (Voeux, Seances) ---
  voeux: {
    list: {
      method: 'GET' as const,
      path: '/api/voeux',
      responses: { 200: z.array(z.any()) }, // VoeuDetail
    },
    create: {
      method: 'POST' as const,
      path: '/api/voeux',
      input: insertVoeuSchema,
      responses: { 201: z.custom<typeof voeux.$inferSelect>() },
    },
    update: {
      method: 'PUT' as const,
      path: '/api/voeux/:id',
      input: insertVoeuSchema.partial(),
      responses: { 200: z.custom<typeof voeux.$inferSelect>() },
    },
  },
  seances: {
    list: {
      method: 'GET' as const,
      path: '/api/seances',
      input: z.object({
        semestre: z.string().optional(),
        idClasse: z.string().optional(),
        idEnseignant: z.string().optional(),
        date: z.string().optional(),
      }).optional(),
      responses: { 200: z.array(z.any()) }, // SeanceDetail
    },
    create: {
      method: 'POST' as const,
      path: '/api/seances',
      input: insertSeanceSchema,
      responses: { 201: z.custom<typeof seances.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/seances/:id',
      responses: { 204: z.void() },
    },
  },
  historique: {
    list: {
      method: 'GET' as const,
      path: '/api/historique',
      responses: { 200: z.array(z.custom<typeof historique.$inferSelect>()) },
    },
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
