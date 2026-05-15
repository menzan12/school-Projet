import sqlite3 from "sqlite3";
import path from "path";

sqlite3.verbose();

const dbPath = path.resolve(__dirname, "../DB/school.db");

let db: sqlite3.Database;

export const connectDB = (): Promise<void> => {
  return new Promise((resolve, reject) => {
    db = new sqlite3.Database(dbPath, (err) => {
      if (err) {
        console.error("❌ Erreur connexion DB :", err.message);
        reject(err);
      } else {
        console.log("✅ Connexion SQLite réussie");
        resolve();
      }
    });
  });
};

export const getDB = () => {
  if (!db) {
    throw new Error("DB non initialisée");
  }
  return db;
};
