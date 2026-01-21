import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {

  // --- Departements ---
  app.get(api.departements.list.path, async (req, res) => {
    const data = await storage.getDepartements();
    res.json(data);
  });
  app.post(api.departements.create.path, async (req, res) => {
    const input = api.departements.create.input.parse(req.body);
    const data = await storage.createDepartement(input);
    res.status(201).json(data);
  });

  // --- Filieres ---
  app.get(api.filieres.list.path, async (req, res) => {
    const data = await storage.getFilieres();
    res.json(data);
  });
  app.post(api.filieres.create.path, async (req, res) => {
    const input = api.filieres.create.input.parse(req.body);
    const data = await storage.createFiliere(input);
    res.status(201).json(data);
  });

  // --- Salles ---
  app.get(api.salles.list.path, async (req, res) => {
    const data = await storage.getSalles();
    res.json(data);
  });
  app.post(api.salles.create.path, async (req, res) => {
    const input = api.salles.create.input.parse(req.body);
    const data = await storage.createSalle(input);
    res.status(201).json(data);
  });

  // --- Creneaux ---
  app.get(api.creneaux.list.path, async (req, res) => {
    const data = await storage.getCreneaux();
    res.json(data);
  });
  app.post(api.creneaux.create.path, async (req, res) => {
    const input = api.creneaux.create.input.parse(req.body);
    const data = await storage.createCreneau(input);
    res.status(201).json(data);
  });

  // --- Enseignants ---
  app.get(api.enseignants.list.path, async (req, res) => {
    const data = await storage.getEnseignants();
    res.json(data);
  });
  app.post(api.enseignants.create.path, async (req, res) => {
    const input = api.enseignants.create.input.parse(req.body);
    const data = await storage.createEnseignant(input);
    res.status(201).json(data);
  });

  // --- Classes ---
  app.get(api.classes.list.path, async (req, res) => {
    const data = await storage.getClasses();
    res.json(data);
  });
  app.post(api.classes.create.path, async (req, res) => {
    const input = api.classes.create.input.parse(req.body);
    const data = await storage.createClasse(input);
    res.status(201).json(data);
  });

  // --- UEs ---
  app.get(api.ues.list.path, async (req, res) => {
    const data = await storage.getUEs();
    res.json(data);
  });
  app.post(api.ues.create.path, async (req, res) => {
    const input = api.ues.create.input.parse(req.body);
    const data = await storage.createUE(input);
    res.status(201).json(data);
  });

  // --- Voeux ---
  app.get(api.voeux.list.path, async (req, res) => {
    const data = await storage.getVoeux();
    res.json(data);
  });
  app.post(api.voeux.create.path, async (req, res) => {
    const input = api.voeux.create.input.parse(req.body);
    const data = await storage.createVoeu(input);
    // Log history
    await storage.createHistorique({
      typeAction: 'CREATION_VOEU',
      description: `Nouveau vœu créé pour l'enseignant ID ${data.idEnseignant}`,
      auteur: 'Système'
    });
    res.status(201).json(data);
  });
  app.put(api.voeux.update.path, async (req, res) => {
    const id = Number(req.params.id);
    const input = api.voeux.update.input.parse(req.body);
    const data = await storage.updateVoeu(id, input);
    // Log history
    await storage.createHistorique({
      typeAction: 'MODIFICATION_VOEU',
      description: `Vœu ID ${id} mis à jour. Statut: ${data.statut}`,
      auteur: 'Administrateur'
    });
    res.json(data);
  });

  // --- Seances ---
  app.get(api.seances.list.path, async (req, res) => {
    const data = await storage.getSeances();
    res.json(data);
  });
  app.post(api.seances.create.path, async (req, res) => {
    const input = api.seances.create.input.parse(req.body);
    const data = await storage.createSeance(input);
    // Log history
    await storage.createHistorique({
      typeAction: 'CREATION_SEANCE',
      description: `Nouvelle séance créée`,
      auteur: 'Système'
    });
    res.status(201).json(data);
  });
  app.delete(api.seances.delete.path, async (req, res) => {
    const id = Number(req.params.id);
    await storage.deleteSeance(id);
    res.status(204).send();
  });

  // --- Historique ---
  app.get(api.historique.list.path, async (req, res) => {
    const data = await storage.getHistorique();
    res.json(data);
  });

  // Seed Database on startup
  seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const depts = await storage.getDepartements();
  if (depts.length > 0) return; // Already seeded

  console.log("Seeding database...");

  // 1. Departements
  const dept = await storage.createDepartement({ nom: 'Sciences et Technologies' });

  // 2. Filieres
  const filiere = await storage.createFiliere({ nom: 'Informatique', idDepartement: dept.id });

  // 3. Classes
  const classe = await storage.createClasse({ nom: 'ICT-L2', effectif: 45, anneeAcademique: '2025/2026', idFiliere: filiere.id });

  // 4. Salles
  const salleA = await storage.createSalle({ nom: 'Salle A (Petite)', capacite: 30 });
  const salleB = await storage.createSalle({ nom: 'Salle B (Moyenne)', capacite: 50 });
  const amphi = await storage.createSalle({ nom: 'Amphi 1 (Grand)', capacite: 100 });

  // 5. Enseignants
  const prof1 = await storage.createEnseignant({ nom: 'Dupont', prenom: 'Jean', email: 'j.dupont@fac.edu', login: 'prof1', motDePasse: 'pass123' });
  const prof2 = await storage.createEnseignant({ nom: 'Martin', prenom: 'Alice', email: 'a.martin@fac.edu', login: 'prof2', motDePasse: 'pass123' });

  // 6. UEs
  const ue1 = await storage.createUE({ code: 'ICT-201', nom: 'Algorithmique Avancée', idEnseignant: prof1.id });
  const ue2 = await storage.createUE({ code: 'ICT-202', nom: 'Base de Données', idEnseignant: prof2.id });

  // 7. Creneaux
  const c1 = await storage.createCreneau({ jour: 'Lundi', heureDebut: '08:00', heureFin: '10:00' });
  const c2 = await storage.createCreneau({ jour: 'Lundi', heureDebut: '10:00', heureFin: '12:00' });
  const c3 = await storage.createCreneau({ jour: 'Mardi', heureDebut: '14:00', heureFin: '16:00' });

  // 8. Voeux
  await storage.createVoeu({ idEnseignant: prof1.id, idCreneau: c1.id, semestre: 'Semestre 1', statut: 'VALIDE' });
  await storage.createVoeu({ idEnseignant: prof2.id, idCreneau: c2.id, semestre: 'Semestre 1', statut: 'VALIDE' });

  // 9. Seances
  // Note: Date needs to be string YYYY-MM-DD
  await storage.createSeance({ 
    dateCours: '2025-10-20', 
    semestre: 'Semestre 1', 
    idUe: ue1.id, 
    idClasse: classe.id, 
    idSalle: salleB.id, 
    idCreneau: c1.id 
  });
  await storage.createSeance({ 
    dateCours: '2025-10-20', 
    semestre: 'Semestre 1', 
    idUe: ue2.id, // Correction: this was created above
    idClasse: classe.id, 
    idSalle: salleB.id, 
    idCreneau: c2.id 
  });

  // 10. Historique
  await storage.createHistorique({ typeAction: 'GENERATION_EDT', description: 'Génération automatique pour ICT-L2', auteur: 'Système' });
  await storage.createHistorique({ typeAction: 'MODIFICATION_VOEU', description: 'Changement statut vœu Enseignant 1', auteur: 'Administrateur' });

  console.log("Database seeded successfully!");
}
