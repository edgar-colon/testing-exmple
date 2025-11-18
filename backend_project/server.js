import express from "express";
import cors from "cors";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { v4 as uuidv4 } from "uuid";

// Resolve __dirname when using ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Base paths for JSON data files
const dataDir = path.join(__dirname, "data");
const questionsFile1 = path.join(dataDir, "preguntas_testing_bbva_1_50.json");
const questionsFile2 = path.join(dataDir, "preguntas_testing_bbva_51_100.json");
const historyFile = path.join(dataDir, "exam_history.json");

// Ensure the data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// Ensure history file exists
if (!fs.existsSync(historyFile)) {
  fs.writeFileSync(historyFile, JSON.stringify([]), "utf-8");
}

// Helper to load all questions from both files
function loadQuestions() {
  let q1 = [];
  let q2 = [];
  try {
    q1 = JSON.parse(fs.readFileSync(questionsFile1, "utf-8"));
  } catch (err) {
    console.warn(
      `Could not read ${questionsFile1}. Ensure the file exists and contains a valid JSON array.`
    );
  }
  try {
    q2 = JSON.parse(fs.readFileSync(questionsFile2, "utf-8"));
  } catch (err) {
    console.warn(
      `Could not read ${questionsFile2}. Ensure the file exists and contains a valid JSON array.`
    );
  }
  return [...q1, ...q2];
}

// Route to retrieve all questions
app.get("/api/questions", (req, res) => {
  try {
    const questions = loadQuestions();
    res.json({ total: questions.length, questions });
  } catch (err) {
    console.error("Error reading questions:", err);
    res.status(500).json({ error: "Error reading questions" });
  }
});

// Route to post exam results
app.post("/api/exams", (req, res) => {
  try {
    const { answers, score, totalQuestions, correctCount } = req.body;
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ error: "Formato de answers inválido" });
    }
    const examRecord = {
      id: uuidv4(),
      date: new Date().toISOString(),
      totalQuestions: totalQuestions ?? answers.length,
      correctCount: correctCount ?? 0,
      score: score ?? 0,
      answers,
    };
    const history = JSON.parse(fs.readFileSync(historyFile, "utf-8"));
    history.push(examRecord);
    fs.writeFileSync(historyFile, JSON.stringify(history, null, 2), "utf-8");
    res.status(201).json({ message: "Examen guardado", examId: examRecord.id });
  } catch (err) {
    console.error("Error saving exam:", err);
    res.status(500).json({ error: "Error guardando examen" });
  }
});

// Route to retrieve exam history
app.get("/api/exams", (req, res) => {
  try {
    const history = JSON.parse(fs.readFileSync(historyFile, "utf-8"));
    res.json(history);
  } catch (err) {
    console.error("Error reading history:", err);
    res.status(500).json({ error: "Error leyendo histórico" });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
});