/* Customer Service AI CoffeeSpace (Vercel Serverless Function).
   Butuh Environment Variable di Vercel: GEMINI_API_KEY
   (gratis dari https://aistudio.google.com/apikey).
   Opsional: GEMINI_MODEL (default gemini-2.0-flash).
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

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    res.status(503).json({ error: "GEMINI_API_KEY belum diatur di Vercel" });
    return;
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : (req.body || {});
    const history = Array.isArray(body.messages) ? body.messages.slice(-12) : [];
    if (!history.length) {
      res.status(400).json({ error: "messages kosong" });
      return;
    }
    const contents = history.map(m => ({
      role: m.from === "me" ? "user" : "model",
      parts: [{ text: String(m.text || "").slice(0, 1000) }],
    }));
    const model = process.env.GEMINI_MODEL || "gemini-2.0-flash";
    const r = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents,
          generationConfig: { temperature: 0.6, maxOutputTokens: 400 },
        }),
      }
    );
    if (!r.ok) {
      const detail = await r.text().catch(() => "");
      res.status(502).json({ error: "AI tidak merespons (" + r.status + ")",
        detail: detail.slice(0, 500) });
      return;
    }
    const data = await r.json();
    const text = (((data.candidates || [])[0] || {}).content || {}).parts
      ?.map(p => p.text || "").join("").trim();
    if (!text) {
      res.status(502).json({ error: "AI memberi jawaban kosong" });
      return;
    }
    res.status(200).json({ reply: text });
  } catch (e) {
    res.status(500).json({ error: "Terjadi kesalahan di server chat" });
  }
};
