import { Router } from "express";
import pool from "../db.js";

const router = Router();


//Créer une route GET pour les ressources
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources");
  res.json(rows);
});

//Créer une route GET  pour une ressource
router.get("/:id", async function (req, res) {
  const id = req.params.id; // ou const {id} = req.params
  const { rows } = await pool.query(`SELECT * FROM resources WHERE id = ${id}`);
  res.json(rows);
});

//Créer une route POST pour les ressources
router.post("/", async function (req, res) {
  const { rows } = await pool.query(
    "INSERT INTO resources (id,type,title,description,url,is_ada,theme_id,created_at,updated_at) VALUES (5,'video','SQL pour débutants','Cours SQL complet','https://example.com/sql','true',3,'2025-10-20 12:00:02','2025-10-20 20:00:02')"
  );
  res.json(rows);
});

//Créer une route PUT pour les ressources
router.put("/", async function (req, res) {
  const { rows } = await pool.query("UPDATE resources SET id = 7 WHERE id = 5");
  res.json(rows);
});

// Créer une route DELETE pour les ressources
router.delete("/", async function (req, res) {
  const { rows } = await pool.query("DELETE FROM resources WHERE id = 7");
  res.json(rows);
});

export default router;