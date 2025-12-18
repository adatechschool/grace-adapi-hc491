import { Router } from "express";
import pool from "../db.js";

const router = Router();


//Créer une route GET pour les resources_skills
router.get("/", async function (req, res) {
  const { rows } = await pool.query("SELECT * FROM resources_skills");
  res.json(rows);
});

//Créer une route GET  pour un resources_skills
router.get("/:id", async function (req, res) {
  const id = req.params.id; // ou const {id} = req.params
  const { rows } = await pool.query(`SELECT * FROM resources_skills WHERE id = ${id}`);
  res.json(rows);
});

//Créer une route POST pour les resources_skills
router.post("/", async function (req, res) {
  const { rows } = await pool.query(
    "INSERT INTO resources_skills (id,resource_id,skill_id) VALUES (8,1,2)"
  );
  res.json(rows);
});

//Créer une route PUT pour les resources_skills
router.put("/", async function (req, res) {
  const { rows } = await pool.query("UPDATE resources_skills SET id = 27 WHERE id = 8");
  res.json(rows);
});

// Créer une route DELETE pour les resources_skills
router.delete("/", async function (req, res) {
  const { rows } = await pool.query("DELETE FROM resources_skills WHERE id = 27");
  res.json(rows);
});

export default router;