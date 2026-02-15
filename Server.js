require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const studentSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  weakTopics: String,
  results: [{ test: String, score: Number }]
});

const Student = mongoose.model("Student", studentSchema);

app.post("/api/enroll", async (req, res) => {
  const { name, email, password, weakTopics } = req.body;
  const hashed = await bcrypt.hash(password, 10);

  try {
    const student = new Student({
      name,
      email,
      password: hashed,
      weakTopics
    });

    await student.save();
    res.json({ message: "Enrollment successful" });
  } catch {
    res.status(400).json({ message: "Email already exists" });
  }
});

app.listen(5000, () => console.log("Server running on port 5000"));
