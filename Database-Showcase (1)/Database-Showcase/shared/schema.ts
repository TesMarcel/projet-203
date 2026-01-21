import { pgTable, text, serial, integer, date, time, timestamp, pgEnum } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === ENUMS ===
export const jourSemaineEnum = pgEnum("jour_semaine", ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi']);
export const statutVoeuEnum = pgEnum("statut_voeu", ['EN_ATTENTE', 'VALIDE', 'REFUSE']);

// === TABLE DEFINITIONS ===

export const departements = pgTable("departement", {
  id: serial("id_departement").primaryKey(),
  nom: text("nom_departement").notNull(),
});

export const filieres = pgTable("filiere", {
  id: serial("id_filiere").primaryKey(),
  nom: text("nom_filiere").notNull(),
  idDepartement: integer("id_departement").notNull().references(() => departements.id),
});

export const classes = pgTable("classe", {
  id: serial("id_classe").primaryKey(),
  nom: text("nom_classe").notNull(),
  effectif: integer("effectif").notNull(),
  anneeAcademique: text("annee_academique").notNull(),
  idFiliere: integer("id_filiere").notNull().references(() => filieres.id),
});

export const salles = pgTable("salle", {
  id: serial("id_salle").primaryKey(),
  nom: text("nom_salle").notNull(),
  capacite: integer("capacite").notNull(),
});

export const enseignants = pgTable("enseignant", {
  id: serial("id_enseignant").primaryKey(),
  nom: text("nom").notNull(),
  prenom: text("prenom").notNull(),
  email: text("email").notNull().unique(),
  login: text("login").notNull().unique(),
  motDePasse: text("mot_de_passe").notNull(),
});

export const ues = pgTable("ue", {
  id: serial("id_ue").primaryKey(),
  code: text("code_ue").notNull().unique(),
  nom: text("nom_ue").notNull(),
  idEnseignant: integer("id_enseignant").notNull().references(() => enseignants.id),
});

export const creneaux = pgTable("creneau_horaire", {
  id: serial("id_creneau").primaryKey(),
  jour: jourSemaineEnum("jour_semaine").notNull(),
  heureDebut: time("heure_debut").notNull(),
  heureFin: time("heure_fin").notNull(),
});

export const voeux = pgTable("voeu", {
  id: serial("id_voeu").primaryKey(),
  idEnseignant: integer("id_enseignant").notNull().references(() => enseignants.id),
  idCreneau: integer("id_creneau").notNull().references(() => creneaux.id),
  semestre: text("semestre").notNull(),
  dateSoumission: timestamp("date_soumission").defaultNow(),
  statut: statutVoeuEnum("statut").default('EN_ATTENTE'),
});

export const seances = pgTable("seance", {
  id: serial("id_seance").primaryKey(),
  dateCours: date("date_cours").notNull(), // Stored as string YYYY-MM-DD by driver usually
  semestre: text("semestre").notNull(),
  idUe: integer("id_ue").notNull().references(() => ues.id),
  idClasse: integer("id_classe").notNull().references(() => classes.id),
  idSalle: integer("id_salle").notNull().references(() => salles.id),
  idCreneau: integer("id_creneau").notNull().references(() => creneaux.id),
});

export const historique = pgTable("historique", {
  id: serial("id_historique").primaryKey(),
  dateAction: timestamp("date_action").defaultNow(),
  typeAction: text("type_action").notNull(),
  description: text("description"),
  auteur: text("auteur").notNull(),
});

// === RELATIONS ===

export const departementsRelations = relations(departements, ({ many }) => ({
  filieres: many(filieres),
}));

export const filieresRelations = relations(filieres, ({ one, many }) => ({
  departement: one(departements, {
    fields: [filieres.idDepartement],
    references: [departements.id],
  }),
  classes: many(classes),
}));

export const classesRelations = relations(classes, ({ one, many }) => ({
  filiere: one(filieres, {
    fields: [classes.idFiliere],
    references: [filieres.id],
  }),
  seances: many(seances),
}));

export const enseignantsRelations = relations(enseignants, ({ many }) => ({
  ues: many(ues),
  voeux: many(voeux),
}));

export const uesRelations = relations(ues, ({ one, many }) => ({
  enseignant: one(enseignants, {
    fields: [ues.idEnseignant],
    references: [enseignants.id],
  }),
  seances: many(seances),
}));

export const creneauxRelations = relations(creneaux, ({ many }) => ({
  voeux: many(voeux),
  seances: many(seances),
}));

export const sallesRelations = relations(salles, ({ many }) => ({
  seances: many(seances),
}));

export const voeuxRelations = relations(voeux, ({ one }) => ({
  enseignant: one(enseignants, {
    fields: [voeux.idEnseignant],
    references: [enseignants.id],
  }),
  creneau: one(creneaux, {
    fields: [voeux.idCreneau],
    references: [creneaux.id],
  }),
}));

export const seancesRelations = relations(seances, ({ one }) => ({
  ue: one(ues, {
    fields: [seances.idUe],
    references: [ues.id],
  }),
  classe: one(classes, {
    fields: [seances.idClasse],
    references: [classes.id],
  }),
  salle: one(salles, {
    fields: [seances.idSalle],
    references: [salles.id],
  }),
  creneau: one(creneaux, {
    fields: [seances.idCreneau],
    references: [creneaux.id],
  }),
}));

// === INSERTS SCHEMAS ===

export const insertDepartementSchema = createInsertSchema(departements).omit({ id: true });
export const insertFiliereSchema = createInsertSchema(filieres).omit({ id: true });
export const insertClasseSchema = createInsertSchema(classes).omit({ id: true });
export const insertSalleSchema = createInsertSchema(salles).omit({ id: true });
export const insertEnseignantSchema = createInsertSchema(enseignants).omit({ id: true });
export const insertUESchema = createInsertSchema(ues).omit({ id: true });
export const insertCreneauSchema = createInsertSchema(creneaux).omit({ id: true });
export const insertVoeuSchema = createInsertSchema(voeux).omit({ id: true, dateSoumission: true });
export const insertSeanceSchema = createInsertSchema(seances).omit({ id: true });
export const insertHistoriqueSchema = createInsertSchema(historique).omit({ id: true, dateAction: true });

// === EXPORT TYPES ===

export type Departement = typeof departements.$inferSelect;
export type Filiere = typeof filieres.$inferSelect;
export type Classe = typeof classes.$inferSelect;
export type Salle = typeof salles.$inferSelect;
export type Enseignant = typeof enseignants.$inferSelect;
export type UE = typeof ues.$inferSelect;
export type Creneau = typeof creneaux.$inferSelect;
export type Voeu = typeof voeux.$inferSelect;
export type Seance = typeof seances.$inferSelect;
export type Historique = typeof historique.$inferSelect;

export type InsertDepartement = z.infer<typeof insertDepartementSchema>;
export type InsertFiliere = z.infer<typeof insertFiliereSchema>;
export type InsertClasse = z.infer<typeof insertClasseSchema>;
export type InsertSalle = z.infer<typeof insertSalleSchema>;
export type InsertEnseignant = z.infer<typeof insertEnseignantSchema>;
export type InsertUE = z.infer<typeof insertUESchema>;
export type InsertCreneau = z.infer<typeof insertCreneauSchema>;
export type InsertVoeu = z.infer<typeof insertVoeuSchema>;
export type InsertSeance = z.infer<typeof insertSeanceSchema>;
export type InsertHistorique = z.infer<typeof insertHistoriqueSchema>;

// Joined types for API responses
export type SeanceDetail = Seance & {
  ue: UE;
  classe: Classe;
  salle: Salle;
  creneau: Creneau;
  enseignant?: Enseignant; // Via UE
};

export type VoeuDetail = Voeu & {
  enseignant: Enseignant;
  creneau: Creneau;
};
