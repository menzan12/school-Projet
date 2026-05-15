"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const zode_1 = require("../zode");
const noteController_1 = require("../controller/noteController");
const router = (0, express_1.Router)();
// --- ROUTES DES NOTES ---
// CREATE : Créer une note ou des notes (Bulk)
// Note: Si tu envoies un tableau, assure-toi que ton middleware 'validate' supporte les arrays, 
// sinon utilise-le uniquement pour les objets simples.
router.post("/notes", noteController_1.createNote);
// UPDATE : Modifier une note via son ID
router.put("/notes/:id", (0, validate_1.validate)(zode_1.NoteSchema), noteController_1.updateNote);
// DELETE : Supprimer une note via son ID
router.delete("/notes/:id", noteController_1.deleteNote);
// GET : Récupérer toutes les notes d'un étudiant (pour son bulletin)
router.get("/notes/etudiant/:idEtudiant", noteController_1.getNotesByEtudiant);
// GET : Recherche filtrée (par classe, matière et semestre)
router.get("/notes/recherche", noteController_1.getNotesByClasseMatiere);
exports.default = router;
