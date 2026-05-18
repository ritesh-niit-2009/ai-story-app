const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.post('/api/generate/story', (req, res) => {
  const { prompt, language } = req.body;
  // Placeholder: integrate Transform.js or OpenAI later
  res.json({ story: `Generated story in ${language}: ${prompt}` });
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
