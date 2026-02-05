import express from "express";
import { data } from "../data.js";

const router = express.Router();

router.get("/", (req, res) => {
  return res.json({ data: data.instructors });
});
router.get("/:id", (req, res) => {
  const { id } = req.params;
  const instructors = data.instructors;
  const instructor = instructors.find((s) => s.id == id);
  return res.json({
    data: instructor ? instructor : {},
  });
});
router.get("/:id/courses", (req, res) => {
  const { id } = req.params;

  const coursesIds = data.courses
    .filter((course) => course.instructorId == id)
    .map((course) => course.id);
  const courses = data.courses.filter((course) =>
    coursesIds.includes(course.id),
  );

  return res.json({
    data: courses,
  });
});

router.get("/:id/students", (req, res) => {
  const { id } = req.params;

  const coursesIds = data.courses
    .filter((course) => course.instructorId == id)
    .map((course) => course.id);

  const enrollments = data.enrollments.filter((enrollment) =>
    coursesIds.includes(enrollment.courseId),
  );

  const studentsIds = enrollments.map((enrollment) => enrollment.studentId);

  const students = data.students.filter((student) =>
    studentsIds.includes(student.id),
  );

  return res.json({
    data: students,
  });
});

export { router };
