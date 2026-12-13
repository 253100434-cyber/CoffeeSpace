/* Konfigurasi Supabase CoffeeSpace.
   Isi url + anonKey dari dashboard Supabase:
   Project Settings -> API -> Project URL dan anon/publishable key.
   Kunci anon aman dipasang di website selama Row Level Security aktif
   (lihat supabase-schema.sql). JANGAN pasang service_role key di sini. */
window.SUPABASE_CONFIG = {
  url: "",
  anonKey: "",
};
