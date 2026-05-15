"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDB = exports.connectDB = void 0;
const sqlite3_1 = __importDefault(require("sqlite3"));
const path_1 = __importDefault(require("path"));
sqlite3_1.default.verbose();
const dbPath = path_1.default.resolve(__dirname, "../DB/school.db");
let db;
const connectDB = () => {
    return new Promise((resolve, reject) => {
        db = new sqlite3_1.default.Database(dbPath, (err) => {
            if (err) {
                console.error("❌ Erreur connexion DB :", err.message);
                reject(err);
            }
            else {
                console.log("✅ Connexion SQLite réussie");
                resolve();
            }
        });
    });
};
exports.connectDB = connectDB;
const getDB = () => {
    if (!db) {
        throw new Error("DB non initialisée");
    }
    return db;
};
exports.getDB = getDB;
