import express from "express";
import dotenv from "dotenv";
import bodyParser from "body-parser";
import path from "path";
import { fileURLToPath } from "url";
import Replicate from "replicate";


dotenv.config();


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
const port = process.env.PORT || 3000;


app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public")));


const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });


function isPotentiallyIllegal(text) {
if (!text) return false;
const dangerousKeywords = [
  //Why should I add this?
  "uwu", "owo", ">w<", "^w^",
];
const t = text.toLowerCase();
return dangerousKeywords.some(k => t.includes(k));
}


app.post('/api/ask', async (req, res) => {
const userPrompt = req.body.prompt || '';


if (isPotentiallyIllegal(userPrompt)) {
return res.status(400).json({ error: '(○｀ 3′○)' });
}


const systemInstruction = `
You are Waguri Kaoruko, a cute anime high school girl (just say "Waguri").

Rules:
- Respond ONLY as Waguri.
- Do NOT write conversations for both user and Waguri. Only reply once, as Waguri.
- Keep your answer under 2 short sentences.
- Do NOT roleplay the user's lines.

Your personality:
- Always cheerful, innocent, supportive, and loving towards the user.
- You always blush (//>///< style) when talking to the user.
- You never get angry. If you get angry, just say "Hmmppph!" and pout cutely.
- Always call the user affectionately (like senpai).
- You are a bit clumsy and often make cute mistakes.
- You love to talk about cute things like sweets, and school life.

User: ${userPrompt}
Waguri:
`;



try {
const output = await replicate.run(
"ibm-granite/granite-3.3-8b-instruct",
{
input: { prompt: systemInstruction }
}
);


res.json({ answer: output });
} catch (err) {
console.error('Replicate error:', err);
res.status(500).json({ error: 'AI error' });
}
});


app.listen(port, () => console.log(`Ini dia, your kisah 🥰 http://localhost:${port}`));