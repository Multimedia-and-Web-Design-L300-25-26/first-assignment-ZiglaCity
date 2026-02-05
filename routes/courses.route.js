import express from "express";
import { data } from "../data.js";

const router = express.Router();

router.get("/", (req, res) => {
  return res.json({ data: data.courses });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const courses = data.courses;
  const course = courses.find((s) => s.id == id);
  return res.json({
    data: course ? course : {},
  });
});

router.get("/:id/students", (req, res) => {
  const { id } = req.params;
  const courses = data.courses;
  const course = courses.find((s) => s.id == id);
  if (!course) {
    return res.json({
      data: {},
    });
  }
  const enrollments = data.enrollments;
  const enrolledStudentsIds = enrollments
    .filter((enrollment) => enrollment.courseId == id)
    .map((enrollment) => enrollment.studentId);
  const students = data.students;
  const enrolledStudents = students.filter((student) =>
    enrolledStudentsIds.includes(student.id),
  );

  return res.json({
    data: enrolledStudents ? enrolledStudents : {},
  });
});

router.get("/:id/assignments", (req, res) => {
  const { id } = req.params;
  const assignments = data.assignments.filter(
    (assignment) => assignment.courseId == id,
  );
  return res.json({
    data: assignments,
  });
});

router.get("/:id/average", (req, res) => {
  const { id } = req.params;
  const enrollments = data.enrollments
    .filter((enrollment) => enrollment.courseId == id)
    .map((enrollment) => enrollment.grade);

  const gradePointMap = {
    A: 4.0,
    "A-": 3.7,
    "B+": 3.3,
    B: 3.0,
    "B-": 2.7,
    "C+": 2.3,
    C: 2.0,
    "C-": 1.7,
    "D+": 1.3,
    D: 1.0,
    F: 0.0,
  };

  const letterGrades = Object.keys(gradePointMap);

  const numericGrades = enrollments
    .map((grade) => gradePointMap[grade])
    .filter((g) => typeof g === "number");

  const average =
    numericGrades.reduce((sum, g) => sum + g, 0) / (numericGrades.length || 1);

  // Find the closest letter grade
  let closestLetter = "F";
  let minDiff = Infinity;
  for (const letter of letterGrades) {
    const diff = Math.abs(gradePointMap[letter] - average);
    if (diff < minDiff) {
      minDiff = diff;
      closestLetter = letter;
    }
  }

  return res.json({
    data: { average: closestLetter },
  });
});

export { router };
