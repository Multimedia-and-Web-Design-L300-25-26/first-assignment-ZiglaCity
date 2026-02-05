import express from "express";
import { data } from "../data.js";

const router = express.Router();

router.get("/", (req, res) => {
  return res.json({ data: data.enrollments });
});
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const enrollments = data.enrollments;
  const enrollment = enrollments.find((s) => s.id == id);
  return res.json({
    data: enrollment ? enrollment : {},
  });
});
router.get("/:id/grades", (req, res) => {
  const { id } = req.params;
  const grades = data.grades.filter((grade) => grade.enrollmentId == id);
  return res.json({
    data: grades,
  });
});

export { router };
