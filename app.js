const express = require("express");
const bodyParser = require("body-parser");

const app = express();
app.use(bodyParser.json());

app.post("/api/transform", (req, res) => {
  const { sentence } = req.body;

  if (!sentence || typeof sentence !== "string") {
    return res.status(400).json({ error: "Invalid input. Provide a sentence string." });
  }

  const words = sentence.split(" ");

  

  const lowerCaseWords = [];


for (let i = 0; i < words.length; i++) {
  lowerCaseWords.push(words[i].toLowerCase());
}

const uniqueWords = [];
for (let i = 0; i < lowerCaseWords.length; i++) {
  const word = lowerCaseWords[i];
  
  if (!uniqueWords.includes(word)) {
    uniqueWords.push(word);
  }
}
const reversedSentence = uniqueWords.slice().reverse().join(" ");

res.json({
    word_count: words.length,
    unique_words: uniqueWords,
    reversed_sentence: reversedSentence
  });
  
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
