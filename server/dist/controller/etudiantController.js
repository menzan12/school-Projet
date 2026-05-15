"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getEtudiantById = exports.getEtudiants = exports.deleteEtudiant = exports.updateEtudiant = exports.createEtudiant = void 0;
const db_1 = require("../db");
const zode_1 = require("../zode");
//CREATE (Créer Etudiant)
const createEtudiant = (req, res) => {
    const db = (0, db_1.getDB)();
    const result = zode_1.EtudiantSchema.safeParse(req.body);
    if (!result.success)
        return res.status(400).json(result.error);
    const { nomE, prenomE, genreE, date_naissance, id_classe } = result.data;
    const sql = `INSERT INTO etudiant(nomE, prenomE, genreE, date_naissance, id_classe) 
               VALUES(?, ?, ?, ?, ?)`;
    db.run(sql, [nomE, prenomE, genreE, date_naissance, id_classe], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({
            message: "Étudiant créé",
            id_etudiant: this.lastID,
            nomE,
            prenomE,
            genreE,
            date_naissance,
            id_classe,
        });
    });
};
exports.createEtudiant = createEtudiant;
//UPDATE  (Modifier Etudiant)
const updateEtudiant = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const result = zode_1.EtudiantSchema.safeParse(req.body);
    if (!result.success)
        return res.status(400).json(result.error);
    const { nomE, prenomE, genreE, date_naissance, id_classe } = result.data;
    const sql = `UPDATE etudiant 
               SET nomE=?, prenomE=?, genreE=?, date_naissance=?, id_classe=?
               WHERE id_etudiant=?`;
    db.run(sql, [nomE, prenomE, genreE, date_naissance, id_classe, id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({
            message: "Étudiant mis à jour",
            id_etudiant: id,
            nomE,
            prenomE,
            genreE,
            date_naissance,
            id_classe,
        });
    });
};
exports.updateEtudiant = updateEtudiant;
//DELETE   (supprimer Etudiant)
const deleteEtudiant = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const sql = `DELETE FROM etudiant WHERE id_etudiant=?`;
    db.run(sql, [id], function (err) {
        if (err)
            return res.status(500).json({ message: err.message });
        res.json({ message: "Étudiant supprimé", id_etudiant: id });
    });
};
exports.deleteEtudiant = deleteEtudiant;
// GET récupéré touts les Etudiants
const getEtudiants = (req, res) => {
    const db = (0, db_1.getDB)();
    const sql = `SELECT * FROM etudiant`;
    db.all(sql, [], (err, rows) => {
        if (err)
            return res.status(500).json({ message: err.message });
        console.log(rows);
        res.json(rows);
    });
};
exports.getEtudiants = getEtudiants;
//GET récupéré un Etudiant son ID
const getEtudiantById = (req, res) => {
    const db = (0, db_1.getDB)();
    const id = Number(req.params.id);
    const sql = `SELECT * FROM etudiant WHERE id_etudiant=?`;
    db.get(sql, [id], (err, row) => {
        if (err)
            return res.status(500).json({ message: err.message });
        if (!row)
            return res.status(404).json({ message: "Étudiant non trouvé" });
        res.json({ message: "Étudiant trouvé", data: row });
    });
};
exports.getEtudiantById = getEtudiantById;
