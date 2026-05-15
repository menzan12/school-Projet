"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getNotesByClasseMatiere = exports.getNotesByEtudiant = exports.deleteNote = exports.updateNote = exports.createNote = void 0;
const db_1 = require("../db");
const zode_1 = require("../zode");
// CREATE (Créer une Note ou plusieurs en Bulk)
const createNote = (req, res) => {
    const db = (0, db_1.getDB)();
    // On vérifie si c'est un tableau (saisie groupée) ou un objet unique
    const isArray = Array.isArray(req.body);
    if (isArray) {
        // Logique Bulk (Saisie groupée pour toute la classe)
        const notes = req.body;
        const placeholders = notes.map(() => "(?, ?, ?, ?, ?, ?)").join(", ");
        const values = notes.flatMap((n) => [
            n.note,
            n.date_compo,
            n.coefficientN,
            n.semestre,
            n.id_etudiant,
            n.id_matiere,
        ]);
        const sql = `INSERT INTO note(note, date_compo, coefficientN, semestre, id_etudiant, id_matiere) 
                 VALUES ${placeholders}`;
        db.run(sql, values, function (err) {
            if (err)
                return res.status(500).json({ message: err.message });
            res.json({
                message: `${this.changes} notes enregistrées`,
                count: this.changes,
            });
        });
    }
    else {
        // Logique unique (Une seule note)
        const result = zode_1.NoteSchema.safeParse(req.body);
        if (!result.success)
            return res.status(400).json(result.error);
        const { note, date_compo, coefficientN, semestre, id_etudiant, id_matiere, } = result.data;
        const sql = `INSERT INTO note(note, date_compo, coefficientN, semestre, id_etudiant, id_matiere) 
                 VALUES(?, ?, ?, ?, ?, ?)`;
        db.run(sql, [note, date_compo, coefficientN, semestre, id_etudiant, id_matiere], function (err) {
            if (err)
                return res.status(500).json({ message: err.message });
            res.json({
                message: "Note créée",
                id_note: this.lastID,
                ...result.data,
            });
        });
    }
};
exports.createNote = createNote;
// UPDATE (Modifier une Note)
const updateNote = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const result = zode_1.NoteSchema.safeParse(req.body);
    if (!result.success)
        return res.status(400).json(result.error);
    const { note, date_compo, coefficientN, semestre, id_etudiant, id_matiere, } = result.data;
    const sql = `UPDATE note 
               SET note=?, date_compo=?, coefficientN=?, semestre=?, id_etudiant=?, id_matiere=?
               WHERE id_note=?`;
    db.run(sql, [note, date_compo, coefficientN, semestre, id_etudiant, id_matiere, id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({ message: "Note mise à jour", id_note: id, ...result.data });
    });
};
exports.updateNote = updateNote;
// DELETE (Supprimer une Note)
const deleteNote = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const sql = `DELETE FROM note WHERE id_note=?`;
    db.run(sql, [id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({ message: "Note supprimée", id_note: id });
    });
};
exports.deleteNote = deleteNote;
// GET (Récupérer toutes les Notes d'un Étudiant spécifique)
const getNotesByEtudiant = (req, res) => {
    const db = (0, db_1.getDB)();
    const id_etudiant = Number(req.params.idEtudiant);
    const sql = `
    SELECT n.*, m.nomM 
    FROM note n
    JOIN matiere m ON n.id_matiere = m.id_matiere
    WHERE n.id_etudiant = ?
    ORDER BY n.date_compo DESC
  `;
    db.all(sql, [id_etudiant], (err, rows) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json(rows);
    });
};
exports.getNotesByEtudiant = getNotesByEtudiant;
// GET (Récupérer les notes d'une classe pour un semestre et une matière donnée)
// Utile pour vérifier si les notes sont déjà saisies dans le carnet
const getNotesByClasseMatiere = (req, res) => {
    const db = (0, db_1.getDB)();
    const { id_classe, id_matiere, semestre } = req.query;
    const sql = `
    SELECT n.*, e.nomE, e.prenomE 
    FROM note n
    JOIN etudiant e ON n.id_etudiant = e.id_etudiant
    WHERE e.id_classe = ? AND n.id_matiere = ? AND n.semestre = ?
  `;
    db.all(sql, [id_classe, id_matiere, semestre], (err, rows) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json(rows);
    });
};
exports.getNotesByClasseMatiere = getNotesByClasseMatiere;
