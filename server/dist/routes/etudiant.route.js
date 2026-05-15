"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const validate_1 = require("../middleware/validate");
const zode_1 = require("../zode");
const etudiantController_1 = require("../controller/etudiantController");
const router = (0, express_1.Router)();
// CREATE
router.post("/etudiants", (0, validate_1.validate)(zode_1.EtudiantSchema), etudiantController_1.createEtudiant);
// UPDATE
router.put("/etudiants/:id", (0, validate_1.validate)(zode_1.EtudiantSchema), etudiantController_1.updateEtudiant);
// DELETE
router.delete("/etudiants/:id", etudiantController_1.deleteEtudiant);
// GET ALL
router.get("/etudiants", etudiantController_1.getEtudiants);
// GET BY ID
router.get("/etudiants/:id", etudiantController_1.getEtudiantById);
exports.default = router;
