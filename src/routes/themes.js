import { Router } from "express";
import pool from "../db.js";

const router = Router();


//Créer une route GET pour les themes
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM themes");
  res.json(rows);
});

//Créer une route GET  pour un theme
router.get("/:id", async function (req, res) {
  const id = req.params.id; // ou const {id} = req.params
  const { rows } = await pool.query(`SELECT * FROM themes WHERE id = ${id}`);
  res.json(rows);
});

//Créer une route POST pour les themes
router.post("/", async function (req, res) {
  const { rows } = await pool.query(
    "INSERT INTO themes (id,name,description,created_at,updated_at) VALUES (8,'Backend','fonctionne coté serveur',NOW(),NOW())"
  );
  res.json(rows);
});

//Créer une route PUT pour les themes
router.put("/", async function (req, res) {
  const { rows } = await pool.query("UPDATE themes SET id = 27 WHERE id = 5");
  res.json(rows);
});

// Créer une route DELETE pour les themes
router.delete("/", async function (req, res) {
  const { rows } = await pool.query("DELETE FROM themes WHERE id = 27");
  res.json(rows);
});

export default router;