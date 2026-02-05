import express from "express";
import { data } from "../data.js";

const router = express.Router();

router.get("/", (req, res) => {
  return res.json({ data: data.students });
});
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const students = data.students;
  const student = students.find((s) => s.id == id);
  return res.json({
    data: student ? student : {},
  });
});
router.get("/:id/enrollments", (req, res) => {
  const { id } = req.params;
  const students = data.students;
  const student = students.find((s) => s.id == id);
  if (student) {
    return res.json({ data: student.enrollments });
  }
  return res.json({
    data: {},
  });
});
router.get("/:id/courses", (req, res) => {
  const { id } = req.params;
  const students = data.students;
  const student = students.find((s) => s.id == id);
  if (student) {
    return res.json({ data: student.courses });
  }
  return res.json({
    data: {},
  });
});
router.get("/:id/gpa", (req, res) => {
  const { id } = req.params;
  const students = data.students;
  const student = students.find((s) => s.id == id);
  if (student) {
    return res.json({ data: { gpa: student.gpa } });
  }
  return res.json({
    data: {},
  });
});

router.get("/:id/schedule", (req, res) => {
  const { id } = req.params;

  const coursesIds = data.enrollments
    .filter((enrollment) => enrollment.studentId == id)
    .map((enrollment) => enrollment.courseId);

  const schedule = data.courses
    .filter((course) => coursesIds.includes(course.id))
    .map((course) => course.schedule);

  return res.json({
    data: schedule,
  });
});

export { router };
