// server/test-openai.js
const axios = require("axios");
require("dotenv").config();

async function test() {
  try {
    const res = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model: "gpt-4",
        messages: [
          { role: "system", content: "You are a professional resume reviewer." },
          { role: "user", content: "Analyze this short resume: Name: John Doe, Skills: JS, React" }
        ]
      },
      { headers: { Authorization: `Bearer ${process.env.OPENAI_API_KEY}` } }
    );
    console.log(res.data.choices[0].message.content);
  } catch (err) {
    console.error(err.response ? err.response.data : err.message);
  }
}

test();