import express from "express";
import cors from "cors";
import morgan from "morgan";

import { connectDB } from "./src/db";

import classeRoute from "./src/routes/classe.route";
import etudiantRoute from "./src/routes/etudiant.route";
import professeurRoute from "./src/routes/professeur.route";
import matiereRoute from "./src/routes/matiere.route";
import noteRoute from "./src/routes/note.route";

const app = express();
const PORT = 3000;


// Logger (affiche les requêtes HTTP)
app.use(morgan("dev"));

// Sécurité CORS 
app.use(
  cors({
    origin: "http://localhost:5174",
    credentials: true,
  })
);

// Permet de lire le JSON dans req.body
app.use(express.json());

//  ROUTES
app.use("/api", classeRoute);
app.use("/api", etudiantRoute);
app.use("/api", matiereRoute);
app.use("/api", professeurRoute);
app.use("/api", noteRoute);

// Route test
app.get("/", (req, res) => {
  res.send("API Gestion École Opérationnelle!");
});



/* ======================
   HEALTH CHECK
====================== */

app.get("/health", (req, res) => {
  res.json({ status: "OK" });
});

/* ======================
   GESTION ERREUR GLOBALE
====================== */

app.use((err: any, req: any, res: any, next: any) => {
  console.error(err.stack);
  res.status(500).json({ message: "Erreur serveur" });
});

// START SERVER


const start = async () => {
  try {
    await connectDB(); // IMPORTANT: attendre la connexion DB

    app.listen(PORT, () => {
      console.log(`🚀 Serveur lancé sur http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Échec du démarrage:", error);
    process.exit(1);
  }
};

start();