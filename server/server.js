// server/server.js

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const fs = require("fs");
const pdfParse = require("pdf-parse");

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST"]
}));

app.use(express.json());

// Create uploads folder if not exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

const upload = multer({ dest: "uploads/" });

app.get("/", (req, res) => {
  res.send("AI Resume Analyzer (FREE VERSION) Running ✅");
});

app.post("/analyze", upload.single("resume"), async (req, res) => {
  try {

    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const filePath = req.file.path;
    let resumeText = "";

    // PDF support
    if (req.file.mimetype === "application/pdf") {
      const dataBuffer = fs.readFileSync(filePath);
      const pdfData = await pdfParse(dataBuffer);
      resumeText = pdfData.text;
    }
    // TXT support
    else if (req.file.mimetype === "text/plain") {
      resumeText = fs.readFileSync(filePath, "utf-8");
    }
    else {
      fs.unlinkSync(filePath);
      return res.status(400).json({ error: "Only PDF and TXT allowed" });
    }

    fs.unlinkSync(filePath);

    console.log("Resume extracted successfully");

    // 🔥 SIMPLE FREE AI LOGIC
    const text = resumeText.toLowerCase();

    let score = 50;

    const keywords = ["react", "node", "javascript", "python", "java", "mongodb", "sql", "aws"];
    let matchedSkills = keywords.filter(skill => text.includes(skill));

    score += matchedSkills.length * 5;

    if (text.includes("project")) score += 10;
    if (text.includes("intern")) score += 5;
    if (text.includes("experience")) score += 10;
    if (text.length > 1000) score += 5;

    if (score > 100) score = 100;

    const analysis = `
📊 Overall Resume Score: ${score}/100

✅ Strengths:
- Contains ${matchedSkills.length} technical keywords
- Includes project or experience details
- Proper content length

❌ Weaknesses:
- May lack measurable achievements (numbers, impact)
- Formatting might not be ATS optimized
- Missing strong action verbs

🚀 Improvement Suggestions:
- Add quantifiable achievements (e.g., Increased performance by 30%)
- Include more relevant job-specific keywords
- Improve formatting consistency
- Add a strong professional summary

🤖 ATS Optimization Tips:
- Use simple fonts
- Avoid tables & graphics
- Use clear section headings (Skills, Projects, Experience)
`;

    res.json({ analysis });

  } catch (error) {
    console.error("ERROR:", error.message);
    res.status(500).json({ error: "Error analyzing resume" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});