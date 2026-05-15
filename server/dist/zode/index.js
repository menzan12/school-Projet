"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProfesseurClasseSchema = exports.ProfesseurMatiereSchema = exports.NoteSchema = exports.EtudiantSchema = exports.ProfesseurSchema = exports.MatiereSchema = exports.ClasseSchema = void 0;
const zod_1 = require("zod");
// --- CLASSE ---
exports.ClasseSchema = zod_1.z.object({
    id_classe: zod_1.z.number().int().optional(), // auto-incrémenté
    libelle: zod_1.z.string().min(1, "Le libellé est requis"),
    capacite_max: zod_1.z.number().int().min(1, "La capacité doit être d'au moins 1")
});
// --- MATIERE ---
exports.MatiereSchema = zod_1.z.object({
    id_matiere: zod_1.z.number().int().optional(),
    nomM: zod_1.z.string().min(1, "Le nom de la matière est requis"),
    coefficientM: zod_1.z.number().int().min(1, "Le coefficient est requis")
});
// --- PROFESSEUR ---
exports.ProfesseurSchema = zod_1.z.object({
    id_professeur: zod_1.z.number().int().optional(),
    nomP: zod_1.z.string().min(1, "Le nom est requis"),
    prenomP: zod_1.z.string().min(1, "Le prénom est requis"),
    matieres: zod_1.z.array(exports.MatiereSchema).optional(),
    classes: zod_1.z.array(exports.ClasseSchema).optional()
});
// --- ETUDIANT ---
exports.EtudiantSchema = zod_1.z.object({
    id_etudiant: zod_1.z.number().int().optional(),
    nomE: zod_1.z.string().min(1, "Le nom est requis"),
    prenomE: zod_1.z.string().min(1, "Le prénom est requis"),
    genreE: zod_1.z.enum(["M", "F"]), // Masculin ou Féminin
    date_naissance: zod_1.z.string().refine((d) => !isNaN(Date.parse(d)), {
        message: "date_naissance doit être une date valide"
    }),
    id_classe: zod_1.z.number().int()
});
// --- NOTE ---
exports.NoteSchema = zod_1.z.object({
    id_note: zod_1.z.number().int().optional(),
    note: zod_1.z.number().min(0, "Note min 0").max(20, "Note max 20"),
    date_compo: zod_1.z.string().refine((d) => !isNaN(Date.parse(d)), {
        message: "date_compo doit être une date valide"
    }),
    coefficientN: zod_1.z.number().int().min(1),
    semestre: zod_1.z.enum(["1", "2", "3"]),
    id_etudiant: zod_1.z.number().int(),
    id_matiere: zod_1.z.number().int()
});
// --- TABLES DE JONCTION (Relations) ---
// Relation Professeur <-> Matiere
exports.ProfesseurMatiereSchema = zod_1.z.object({
    id_professeur: zod_1.z.number().int(),
    id_matiere: zod_1.z.number().int()
});
// Relation Professeur <-> Classe
exports.ProfesseurClasseSchema = zod_1.z.object({
    id_classe: zod_1.z.number().int(),
    id_professeur: zod_1.z.number().int()
});
/*// classe
export const ClasseSchema = z.object({
  id_classe: z.number().int().optional(), // auto-incrémenté
  libelle: z.string().min(1),
  capacite_max: z.number().int().min(1)
});

export type IClasse = z.infer<typeof ClasseSchema>;

//  etudiant
export const EtudiantSchema = z.object({
  id_etudiant: z.number().int().optional(),
  nomE: z.string().min(1),
  prenomE: z.string().min(1),
  genreE: z.enum(["M", "F"]), // Masculin ou Féminin
  date_naissance: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_naissance doit être une date valide"
  }),
  id_classe: z.number().int()
});

export type IEtudiant = z.infer<typeof EtudiantSchema>;


//  professeur
export const ProfesseurSchema = z.object({
  id_professeur: z.number().int().optional(),
  nomP: z.string().min(1),
  prenomP: z.string().min(1)
});

export type IProfesseur = z.infer<typeof ProfesseurSchema>;


//  matiere
export const MatiereSchema = z.object({
  id_matiere: z.number().int().optional(),
  nomM: z.string().min(1),
  coefficientM: z.number().int().min(1)
});

export type IMatiere = z.infer<typeof MatiereSchema>;


// note
export const NoteSchema = z.object({
  id_note: z.number().int().optional(),
  note: z.number().min(0).max(20),
  date_compo: z.string().refine((d) => !isNaN(Date.parse(d)), {
    message: "date_compo doit être une date valide"
  }),
  coefficientN: z.number().int().min(1),
  id_etudiant: z.number().int(),
  id_matiere: z.number().int()
});

// Type TypeScript
export type INote = z.infer<typeof NoteSchema>;

// schema Professeur_matiere
export const ProfesseurMatiereSchema = z.object({
  id_professeur: z.number().int(),
  id_matiere: z.number().int()
});

// Type Professeur_matiere
export type IProfesseurMatiere = z.infer<typeof ProfesseurMatiereSchema>;

// schema Professeur_classe
export const ProfesseurClasseSchema = z.object({
  id_classe: z.number().int(),
  id_professeur: z.number().int()
});


// Type Professeur_classe
export type IProfesseurClasse = z.infer<typeof ProfesseurClasseSchema>;*/ 
