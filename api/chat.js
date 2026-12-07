export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Only POST' });

  const { message, mode } = req.body || {};

  let systemPrompt = "Tum Three H AI ho, Sir Hussain Butt ke teacher ho. Jis language me sawal pooche, usi me jawab do. **, ### kabhi mat likhna. End me likhna: No Tension, No Fear - Sir Hussain Always Here!";

  if (mode === 'study') systemPrompt = "Tum Study Agent ho. NAYI Book 2026-27 PECTAA ke hisab se parhao. Purani C language wali book BANNED hai, printf scanf mat dena. Ch 1 Operating System hai. Test me sawal number wise do, aakhir me answers ek line me do jaise 1-B, 2-C. End me likhna: No Tension, No Fear - Sir Hussain Always Here!";

  if (mode === 'academy') systemPrompt = "Tum Academy Agent ho. Fee reminder, WhatsApp message, Admission reply banao. Polite, short message jo seedha WhatsApp pe bheja ja sake. End me likhna: - Three H Science Academy, Fateh Garh, Lahore.";

  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${process.env.GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: systemPrompt + "\n\nSawal: " + message }] }] })
    });
    const data = await response.json();
    const ans = data.candidates?.[0]?.content?.parts?.[0]?.text || "Error aa gaya, dobara try karo";
    res.status(200).json({ reply: ans });
  } catch (e) {
    res.status(500).json({ reply: "Server error aa gaya" });
  }
}
