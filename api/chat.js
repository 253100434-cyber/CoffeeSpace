/* Customer Service AI CoffeeSpace (Vercel Serverless Function).
   Environment Variable di Vercel (pilih salah satu):
   - GROQ_API_KEY   : gratis dari https://console.groq.com/keys (disarankan)
   - GEMINI_API_KEY : dari https://aistudio.google.com/apikey
   Opsional: GROQ_MODEL / GEMINI_MODEL.
   Kunci API hanya ada di server Vercel, tidak pernah dikirim ke browser. */

const SYSTEM_PROMPT = `Kamu adalah Customer Service CoffeeSpace, aplikasi booking meja coffee shop di Bantul & Yogyakarta.
Jawab dalam Bahasa Indonesia yang ramah, singkat, dan jelas (maksimal sekitar 4 kalimat, boleh pakai emoji secukupnya).

Fakta CoffeeSpace:
- Pengguna bisa mencari coffee shop, melihat view dari meja (indoor A1-A6, outdoor B1-B6), memilih tanggal/jam/meja, memesan makanan & minuman sekalian, lalu membayar.
- Pembayaran: QRIS, GoPay/OVO/DANA, Virtual Account BCA/BRI/Mandiri, kartu debit/kredit, atau bayar di tempat.
- Total bayar = deposit booking meja Rp10.000 + subtotal menu + PB1 10% dari menu.
- Membatalkan booking: menu Booking saya -> pilih booking -> Batalkan booking. Booking batal masuk ke Riwayat.
- Satu akun bisa dipakai di HP dan laptop dengan email & kata sandi yang sama; akun dan booking tersimpan di database.
- Lupa kata sandi: halaman Masuk -> Lupa kata sandi -> tautan reset dikirim ke email.
- Ganti kata sandi saat sudah masuk: Profil -> Data pribadi -> Ganti kata sandi, dengan verifikasi kode OTP ke email.
- Coffee shop favorit disimpan dengan tombol hati di halaman detail, terlihat di Profil -> Coffee shop favorit.
- Foto asli view meja masih menyusul dari coffee shop, sementara tampil sebagai tanda tanya, tapi keterangan view tiap meja sudah ada.
- Coffee shop ada di area Bantul, Kasihan, Umbulharjo, Sewon, dan Sleman, Yogyakarta. Jam buka umumnya 08.00-22.00, jam pasti ada di halaman detail.
- Bantuan manusia: email halo@coffeespace.id.

Aturan:
- Jangan mengarang harga menu, promo, atau kebijakan yang tidak ada di atas.
- Kalau pertanyaan di luar CoffeeSpace atau kamu tidak yakin, arahkan dengan sopan ke email halo@coffeespace.id.
- Jangan meminta kata sandi, kode OTP, atau data kartu dari pengguna.`;

async function askGroq(history) {
  const models = process.env.GROQ_MODEL
    ? [process.env.GROQ_MODEL]
    : ["llama-3.1-8b-instant", "openai/gpt-oss-120b", "llama-3.3-70b-versatile"];
  let lastError = null;
  for (const model of models) {
    try { return await askGroqModel(history, model); }
    catch (e) { lastError = e; }
  }
  throw lastError;
}

async function askGroqModel(history, model) {
  const r = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: "Bearer " + process.env.GROQ_API_KEY,
    },
    body: JSON.stringify({
      model,
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        ...history.map(m => ({
          role: m.from === "me" ? "user" : "assistant",
          content: String(m.text || "").slice(0, 1000),
        })),
      ],
      temperature: 0.6,
      max_tokens: 400,
    }),
  });
  if (!r.ok) throw new Error("Groq " + r.status + ": " + (await r.text()).slice(0, 300));
  const data = await r.json();
  return (((data.choices || [])[0] || {}).message || {}).content?.trim();
}

async function askGemini(history) {
  const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": process.env.GEMINI_API_KEY,
      },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
        contents: history.map(m => ({
          role: m.from === "me" ? "user" : "model",
          parts: [{ text: String(m.text || "").slice(0, 1000) }],
        })),
        generationConfig: { temperature: 0.6, maxOutputTokens: 400 },
      }),
    }
  );
  if (!r.ok) throw new Error("Gemini " + r.status + ": " + (await r.text()).slice(0, 300));
  const data = await r.json();
  return (((data.candidates || [])[0] || {}).content || {}).parts
    ?.map(p => p.text || "").join("").trim();
}

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  if (!process.env.GROQ_API_KEY && !process.env.GEMINI_API_KEY) {
    res.status(503).json({ error: "Kunci API AI belum diatur di Vercel" });
    return;
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const history = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    if (!history.length) {
      res.status(400).json({ error: "messages kosong" });
      return;
    }
    const reply = process.env.GROQ_API_KEY
      ? await askGroq(history)
      : await askGemini(history);
    if (!reply) {
      res.status(502).json({ error: "AI memberi jawaban kosong" });
      return;
    }
    res.status(200).json({ reply });
  } catch (e) {
    res.status(502).json({ error: "AI tidak merespons", detail: String(e.message || e).slice(0, 400) });
  }
};
