import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import express from "express";
import { router as StudentsRoute } from "./routes/students.route.js";
import { router as CoursesRoute } from "./routes/courses.route.js";
import { router as InstructorsRoute } from "./routes/instructors.route.js";
import { router as EnrollmentsRoute } from "./routes/enrollments.route.js";

const app = express();
const PORT = 3000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const filepath = path.join(__dirname, "data.json");
const data = JSON.parse(fs.readFileSync(filepath, "utf-8"));

app.get("/", (req, res) => {
  return res.send("API starts at /api");
});
app.get("/api", (req, res) => {
  return res.json({
    data,
  });
});

app.use("/api/students", StudentsRoute);
app.use("/api/courses", CoursesRoute);
app.use("/api/instructors", InstructorsRoute);
app.use("/api/enrollments", EnrollmentsRoute);

app.get("/api/assignments", (req, res) => {
  return res.json({ data: data.assignments });
});
app.get("/api/assignments/:id", (req, res) => {
  const { id } = req.params;
  const assignments = data.assignments;
  const assignment = assignments.find((s) => s.id == id);
  return res.json({
    data: assignment ? assignment : {},
  });
});

app.get("/api/grades", (req, res) => {
  return res.json({ data: data.grades });
});
app.get("/api/grades/:id", (req, res) => {
  const { id } = req.params;
  const grades = data.grades;
  const grade = grades.find((s) => s.id == id);
  return res.json({
    data: grade ? grade : {},
  });
});

app.listen(PORT, () => {
  console.log(`Oh Yeah!! My server is f live... at http://localhost:${PORT}`);
});
