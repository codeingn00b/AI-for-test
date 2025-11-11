// server.js
import express from 'express';
import { gemini_api_call } from './scripts_/gemini_api_call.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/gemini', async (req, res) => {
    try {
        const { userQuery } = req.body;

        if (!userQuery) {
            return res.status(400).send('No query provided');
        }
        const response = await gemini_api_call(userQuery);

        const data = JSON.parse(response);
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response text found.";
        res.json({ reply: text });

    } catch (error) {
        console.error('Error calling Gemini API:', error);
        res.status(500).send('Error processing your request');
    }
});


app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
