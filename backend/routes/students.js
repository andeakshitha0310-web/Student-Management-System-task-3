const express = require("express");
const router = express.Router();
const db = require("../db");


// CREATE STUDENT

router.post("/", (req, res) => {

  const { name, email, course } = req.body;

  const sql =
    "INSERT INTO students(name,email,course) VALUES(?,?,?)";

  db.query(
    sql,
    [name, email, course],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Added Successfully"
      });
    }
  );
});


// GET ALL STUDENTS

router.get("/", (req, res) => {

  db.query(
    "SELECT * FROM students",
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json(result);
    }
  );
});


// UPDATE STUDENT

router.put("/:id", (req, res) => {

  const { name, email, course } = req.body;

  db.query(
    "UPDATE students SET name=?, email=?, course=? WHERE id=?",
    [name, email, course, req.params.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Updated Successfully"
      });
    }
  );
});


// DELETE STUDENT

router.delete("/:id", (req, res) => {

  db.query(
    "DELETE FROM students WHERE id=?",
    [req.params.id],
    (err, result) => {

      if (err) {
        console.log(err);
        return res.status(500).json(err);
      }

      res.json({
        message: "Student Deleted Successfully"
      });
    }
  );
});

module.exports = router;