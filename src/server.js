import express from "express";
import pool from "./db.js";
import resourcesRouter from "./routes/resources.js";
import themesRouter from "./routes/themes.js";
import skillsRouter from "./routes/skills.js";
import resources_skillsRouter from "./routes/resources_skills.js";

const app = express();
app.use("/resources", resourcesRouter);
app.use("/themes", themesRouter);
app.use("/skills", skillsRouter);
app.use("/resources_skills", resources_skillsRouter);

app.get("/", async function (req, res) {
  res.send("hello");
});
app.listen(3000, () => {
  console.log("🚀 Serveur lancé : http://localhost:3000");
});
