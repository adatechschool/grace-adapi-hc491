import { Router } from "express";
import pool from "../db.js";

const router = Router();


//Créer une route GET pour les skills
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM skills");
  res.json(rows);
});

//Créer une route GET  pour un skills
router.get("/:id", async function (req, res) {
  const id = req.params.id; // ou const {id} = req.params
  const { rows } = await pool.query(`SELECT * FROM skills WHERE id = ${id}`);
  res.json(rows);
});

//Créer une route POST pour les skills
router.post("/", async function (req, res) {
  const { rows } = await pool.query(
    "INSERT INTO skills (id,name) VALUES (8,'React')"
  );
  res.json(rows);
});

//Créer une route PUT pour les skills
router.put("/", async function (req, res) {
  const { rows } = await pool.query("UPDATE skills SET id = 27 WHERE id = 8");
  res.json(rows);
});

// Créer une route DELETE pour les skills
router.delete("/", async function (req, res) {
  const { rows } = await pool.query("DELETE FROM skills WHERE id = 27");
  res.json(rows);
});

export default router;