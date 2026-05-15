"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteMatiere = exports.updateMatiere = exports.getMatiereById = exports.getMatieres = exports.createMatiere = void 0;
const db_1 = require("../db");
const zode_1 = require("../zode");
// CREATE : Ajouter une nouvelle matière
const createMatiere = (req, res) => {
    const db = (0, db_1.getDB)();
    // Validation avec Zod
    const result = zode_1.MatiereSchema.safeParse(req.body);
    if (!result.success)
        return res.status(400).json(result.error);
    const { nomM, coefficientM } = result.data;
    const sql = `INSERT INTO matiere (nomM, coefficientM) VALUES (?, ?)`;
    db.run(sql, [nomM, coefficientM], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({
            message: "Matière créée avec succès",
            id_matiere: this.lastID,
            nomM,
            coefficientM,
        });
    });
};
exports.createMatiere = createMatiere;
// GET ALL : Récupérer toutes les matières
const getMatieres = (req, res) => {
    const db = (0, db_1.getDB)();
    const sql = `SELECT * FROM matiere ORDER BY nomM ASC`;
    db.all(sql, [], (err, rows) => {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json(rows);
    });
};
exports.getMatieres = getMatieres;
// GET BY ID : Récupérer une matière spécifique
const getMatiereById = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const sql = `SELECT * FROM matiere WHERE id_matiere = ?`;
    db.get(sql, [id], (err, row) => {
        if (err)
            return res.status(500).json({ message: err.message });
        if (!row)
            return res.status(404).json({ message: "Matière non trouvée" });
        res.json(row);
    });
};
exports.getMatiereById = getMatiereById;
// UPDATE : Modifier une matière
const updateMatiere = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const result = zode_1.MatiereSchema.safeParse(req.body);
    if (!result.success)
        return res.status(400).json(result.error);
    const { nomM, coefficientM } = result.data;
    const sql = `UPDATE matiere SET nomM = ?, coefficientM = ? WHERE id_matiere = ?`;
    db.run(sql, [nomM, coefficientM, id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({
            message: "Matière mise à jour",
            id_matiere: id,
            nomM,
            coefficientM,
        });
    });
};
exports.updateMatiere = updateMatiere;
// DELETE : Supprimer une matière
const deleteMatiere = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const sql = `DELETE FROM matiere WHERE id_matiere = ?`;
    db.run(sql, [id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({ message: "Matière supprimée", id_matiere: id });
    });
};
exports.deleteMatiere = deleteMatiere;
