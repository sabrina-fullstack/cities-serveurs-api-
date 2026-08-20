import express from "express";
import dotenv from "dotenv";
import { neon } from "@neondatabase/serverless";
import cors from "cors";
dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
const sql = neon(databaseUrl!);

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Hello Courses");
});

app.get("/courses", async (req, res) => {
  try {
    const courses = await sql`SELECT * FROM courses`;
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const course = await sql`SELECT * FROM courses WHERE course_id = ${id}`;
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/courses", async (req, res) => {
  try {
    const { course_name } = req.body;
    const course =
      await sql`INSERT INTO courses (course_name) VALUES (${course_name})`;
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.put("/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { course_name } = req.body;
    const course =
      await sql`UPDATE courses SET course_name = ${course_name} WHERE course_id = ${id}`;
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.delete("/courses/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const course = await sql`DELETE FROM courses WHERE course_id = ${id}`;
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.get("/cities", async (req, res) => {
  try {
    const cities = await sql`SELECT * FROM cities`;
    res.json(cities);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.post("/cities", async (req, res) => {
  try {
    const { city_name } = req.body;
    const city =
      await sql`INSERT INTO cities (city_name) VALUES (${city_name}) RETURNING *`;
    res.json(city);
  } catch (error) {
    res.status(500).json({ error: "Database error" });
  }
});

app.listen(3002, () => {
  console.log("Server running on port 3002");
});
