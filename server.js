// ownmysong.com — web service
// Serves the intake form and writes lyrics through the Anthropic API.
// The API key is read from the server environment (Render settings),
// so it never appears in the page the customer sees.
const express = require('express');
const path = require('path');
const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
const MODEL = 'claude-sonnet-4-6';
function detail(label, v) {
  return v && String(v).trim() ? `- ${label}: ${String(v).trim()}\n` : '';
}
function buildPrompt(d) {
  return `You are a professional children's songwriter. Write one original, personalized children's song from the details below.
Rules:
- Make it warm, joyful, and clearly about THIS specific child. Weave in the real details given. Do not invent facts that conflict with them.
- Use the child's first name several times, including in the chorus. If a nickname is given, you may weave it in warmly too, but keep the first name central.
- Write simple, singable lines with an easy rhyme (AABB or ABAB) and a steady rhythm. Keep lines short enough for a young child's song.
- Lay it out with section tags on their own lines: [Verse], [Chorus], [Bridge], [Outro]. Include at least two verses, a chorus that repeats, and an outro.
- Match the mood of the chosen style and feeling, but write LYRICS ONLY. No chords, no instrument or production notes, no title, no commentary.
- Use American English spelling throughout (for example, write "favorite," not "favourite"; "color," not "colour").
- If the song is "from" someone, let that loving voice come through.
- Output only the lyrics with their section tags.
Details:
${detail("Child's name", d.name)}${detail('Nickname', d.nickname)}${detail('Age', d.age)}${detail('From (whose voice)', d.from)}${detail('Favorite color', d.color)}${detail('Beloved pet', d.pet)}${detail('Things they love to do', d.loves)}${detail('Favorite habit or thing they do', d.favorite)}${detail('A cute or memorable habit', d.habit)}${detail('A little story about them', d.story)}${detail('Music style', d.style)}${detail('Feeling', d.feel)}`;
}
app.post('/api/lyrics', async (req, res) => {
  try {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      return res.status(500).json({ error: 'The lyric service is not set up yet. Add your Anthropic API key in Render settings.' });
    }
    const d = req.body || {};
    if (!d.name || !d.loves) {
      return res.status(400).json({ error: 'Please add at least the name and what they love.' });
    }
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: MODEL,
        max_tokens: 1000,
        messages: [{ role: 'user', content: buildPrompt(d) }]
      })
    });
    if (!r.ok) {
      const text = await r.text();
      console.error('Anthropic API error', r.status, text);
      return res.status(502).json({ error: "The song didn't come through that time. Please try again." });
    }
    const data = await r.json();
    const lyrics = (data.content || [])
      .filter(b => b.type === 'text')
      .map(b => b.text)
      .join('\n')
      .replace(/```/g, '')
      .trim();
    if (!lyrics) {
      return res.status(502).json({ error: "The song came back empty. Please try again." });
    }
    res.json({ lyrics });
  } catch (e) {
    console.error('Unexpected error', e);
    res.status(500).json({ error: 'Something went wrong on our end. Please try again.' });
  }
});
// Simple health check Render can ping
app.get('/healthz', (_req, res) => res.send('ok'));
const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`ownmysong running on port ${port}`));
