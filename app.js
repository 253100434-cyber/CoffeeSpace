"use strict";
/* CoffeeSpace — preview lokal dari desain Figma (data contoh / mock).
   Booking & akun disimpan di localStorage peramban. */

const SHOPS = [
  { id:"kohi", name:"Kohi Coffee House & Space", area:"Bantul", dist:1.2, rating:4.9, reviews:128,
    img:window.SHOP_IMAGES.shop1, tablesLeft:6, open:"08.00–22.00", address:"Jl. May Jen. Sutoyo, Nyangkringan, Bantul, Kec. Bantul, Kabupaten Bantul, DI Yogyakarta 55711",
    shortAddress:"Jl. Bantul No. 8", cats:["kerja","tenang"], facilities:["Wi-Fi","Stopkontak","AC","Bebas rokok","Area parkir"],
    tagline:"Sudut tenang di tengah kota",
    desc:"Cahaya hangat, kopi pilihan, dan ruang untuk jeda. Cocok untuk bekerja atau berbagi cerita.",
    menu:[["Kopi Susu Gula Aren","Espresso, susu segar, gula aren",18000],["Americano","Double shot arabika pilihan",15000],["Cappuccino","Foam susu tebal, taburan cokelat",20000],["Kopi Tubruk Robusta","Sangrai sendiri, pekat & mantap",12000],["Matcha Latte","Matcha premium & susu oat",22000],["Es Teh Leci","Manis ringan menyegarkan",16000],["Cokelat Klasik","Cokelat Belgia & susu segar",20000],["Nasi Ayam Sambal Matah","Menu makan siang favorit",28000],["Indomie Nyemek","Klasik teman nongkrong",17000],["Soto Ayam Kampung","Kuah gurih, sambal terpisah",18000],["Croissant Butter","Dipanggang segar tiap pagi",20000],["Pisang Goreng Keju","Renyah, manis, gurih",15000],["Banana Bread","Panggang rumahan, lembut",21000]] },
  { id:"28coffee", name:"28 Coffee Bantul", area:"Kasihan", dist:1.8, rating:4.8, reviews:96,
    img:window.SHOP_IMAGES.shop2, tablesLeft:0, open:"09.00–23.00", address:"Jl. Bantul Km. 5, Kasihan, Kabupaten Bantul, DI Yogyakarta",
    shortAddress:"Jl. Bantul Km. 5", cats:["terbuka","kerja"], facilities:["Wi-Fi","Area terbuka","Area parkir"],
    tagline:"Santai di bawah langit Bantul",
    desc:"Area terbuka yang luas untuk nongkrong sore sampai malam, ditemani kopi susu andalan.",
    menu:[["Kopi Susu 28","Signature gula aren",16000],["Es Kopi Pandan","Pandan & santan ringan",19000],["Indomie Nyemek","Klasik teman begadang",17000],["Pisang Goreng Keju","Renyah, manis, gurih",15000]] },
  { id:"kopiteduh", name:"Kopi Teduh", area:"Umbulharjo", dist:2.4, rating:4.8, reviews:84,
    img:window.SHOP_IMAGES.shop3, tablesLeft:4, open:"08.00–22.00", address:"Jl. Menteri Supeno, dekat Balai Kota Yogyakarta, Umbulharjo, Kota Yogyakarta, DI Yogyakarta",
    shortAddress:"Jl. Menteri Supeno", cats:["tenang","kerja"], facilities:["Wi-Fi","Stopkontak","AC","Dekat Balai Kota"],
    tagline:"Teduh di tengah Umbulharjo",
    desc:"Ruang kecil yang rindang, lima menit jalan dari Balai Kota Yogyakarta. Enak untuk kerja fokus.",
    menu:[["Flat White","Susu steamed lembut",26000],["Kopi Susu Teduh","Gula aren & sea salt",24000],["Banana Bread","Panggang rumahan",21000]] },
  { id:"ruangsenja", name:"Ruang Senja Coffee", area:"Sewon", dist:3.1, rating:4.7, reviews:61,
    img:window.SHOP_IMAGES.shop2, tablesLeft:8, open:"10.00–23.00", address:"Jl. Parangtritis Km. 6, Sewon, Bantul",
    shortAddress:"Jl. Parangtritis Km. 6", cats:["terbuka"], facilities:["Area terbuka","Live music","Area parkir"],
    tagline:"Menunggu senja, menyeruput kopi",
    desc:"Halaman luas menghadap barat — datang sore hari untuk cahaya terbaik.",
    menu:[["Es Kopi Senja","Jeruk & espresso segar",20000],["Teh Leci","Manis ringan menyegarkan",16000],["Singkong Keju","Camilan sore",14000]] },
  { id:"omahkopi", name:"Omah Kopi Bantul", area:"Bantul", dist:2.0, rating:4.9, reviews:143,
    img:window.SHOP_IMAGES.shop1, tablesLeft:3, open:"07.00–21.00", address:"Jl. Wahidin Sudiro Husodo, Bantul, DI Yogyakarta",
    shortAddress:"Jl. Wahidin Sudiro Husodo", cats:["kerja","tenang","terbuka"], facilities:["Wi-Fi","Stopkontak","AC","Mushala","Area parkir"],
    tagline:"Seperti ngopi di rumah sendiri",
    desc:"Bangunan joglo modern dengan banyak sudut kerja dan stopkontak di tiap meja.",
    menu:[["Kopi Tubruk Robusta","Sangrai sendiri",12000],["Cappuccino","Foam susu tebal",20000],["Soto Ayam Kampung","Sarapan mulai 07.00",18000]] },
  { id:"terasara", name:"Tera Sore", area:"Sleman", dist:4.2, rating:4.6, reviews:47,
    img:window.SHOP_IMAGES.shop3, tablesLeft:10, open:"09.00–22.00", address:"Jl. Kaliurang Km. 5, Depok, Kabupaten Sleman, DI Yogyakarta",
    shortAddress:"Jl. Kaliurang Km. 5", cats:["terbuka","tenang"], facilities:["Area terbuka","Wi-Fi","Pet friendly"],
    tagline:"Teras luas, kopi nikmat",
    desc:"Teras hijau yang ramah hewan peliharaan, cocok untuk kerja santai atau kumpul keluarga.",
    menu:[["Kopi Susu Tera","Creamy & manis pas",17000],["Lemon Tea","Segar asam manis",13000],["Roti Bakar Cokelat Keju","Klasik tak pernah salah",16000]] },
];

const CATS = [["semua","Semua"],["kerja","Untuk kerja"],["terbuka","Ruang terbuka"],["tenang","Suasana tenang"]];
const TABLES = {
  dalam:[["A1","Dekat bar kopi",2,true],["A2","Tengah ruang",4,true],["A3","Dekat jendela",2,true],
         ["A4","Sudut baca",2,true],["A5","Dekat stopkontak",4,true],["A6","Dekat pintu",2,true]],
  luar:[["B1","Di bawah pohon",4,true],["B2","Tepi taman",2,true],["B3","Dekat kolam",4,true],
        ["B4","Sudut teras",2,true],["B5","Meja komunal",6,true],["B6","Dekat panggung",4,true]],
};
const TIMES = [["10.00",8],["11.00",6],["13.00",0],["14.00",0],["15.00",6],["16.00",4],["17.00",5],["19.00",7]];

/* View dari tiap meja (revisi dosen: pengguna bisa melihat view sebelum booking).
   Foto memakai aset desain Figma yang sama, dibedakan lewat posisi & filter CSS. */
const TABLE_VIEWS = {
  A1:{title:"View bar kopi", img:window.SHOP_IMAGES.shop1, pos:"20% 40%", filter:"sepia(.25) saturate(1.1)",
      desc:"Menghadap langsung ke bar kopi — lihat barista meracik pesananmu dari dekat.",
      facilities:["Dekat bar","Stopkontak","AC","Bebas rokok"]},
  A2:{title:"View panorama interior", img:window.SHOP_IMAGES.shop1, pos:"50% 50%", filter:"brightness(1.05)",
      desc:"Di tengah ruang, pandangan luas ke seluruh interior yang hangat dan ramai.",
      facilities:["Meja besar","AC","Bebas rokok","Cocok untuk grup"]},
  A3:{title:"View jendela & jalanan", img:window.SHOP_IMAGES.shop2, pos:"70% 35%", filter:"brightness(1.12) saturate(1.05)",
      desc:"Duduk di samping jendela besar — cahaya alami dan pemandangan jalanan di luar.",
      facilities:["Cahaya alami","Stopkontak","AC","Bebas rokok"]},
  A4:{title:"View sudut baca", img:window.SHOP_IMAGES.shop3, pos:"30% 60%", filter:"sepia(.35) brightness(.96)",
      desc:"Sudut paling tenang dengan rak buku — pas untuk membaca dan kerja fokus.",
      facilities:["Paling tenang","Rak buku","AC","Bebas rokok"]},
  A5:{title:"View interior & stopkontak", img:window.SHOP_IMAGES.shop1, pos:"85% 55%", filter:"contrast(1.05)",
      desc:"Menghadap interior dengan stopkontak di meja — favorit untuk kerja dengan laptop.",
      facilities:["Stopkontak","Wi-Fi kencang","AC","Meja lebar"]},
  A6:{title:"View pintu masuk & kasir", img:window.SHOP_IMAGES.shop2, pos:"15% 45%", filter:"brightness(1.02)",
      desc:"Dekat pintu masuk, mudah keluar-masuk dan dekat kasir untuk pesan tambahan.",
      facilities:["Dekat kasir","AC","Bebas rokok"]},
  B1:{title:"View taman di bawah pohon", img:window.SHOP_IMAGES.shop3, pos:"40% 30%", filter:"saturate(1.25) hue-rotate(-8deg)",
      desc:"Di bawah rindangnya pohon, menghadap taman hijau. Sejuk sepanjang hari.",
      facilities:["Area terbuka","Teduh","Boleh merokok"]},
  B2:{title:"View tepi taman", img:window.SHOP_IMAGES.shop3, pos:"75% 45%", filter:"saturate(1.2) brightness(1.08)",
      desc:"Di tepi taman dengan pemandangan tanaman dan jalur setapak.",
      facilities:["Area terbuka","Dekat taman","Boleh merokok"]},
  B3:{title:"View kolam kecil", img:window.SHOP_IMAGES.shop2, pos:"55% 70%", filter:"hue-rotate(12deg) saturate(1.15)",
      desc:"Menghadap kolam kecil di halaman — suara air yang menenangkan.",
      facilities:["Area terbuka","Dekat kolam","Meja besar"]},
  B4:{title:"View sudut teras & senja", img:window.SHOP_IMAGES.shop2, pos:"90% 25%", filter:"sepia(.45) saturate(1.3) brightness(1.05)",
      desc:"Sudut teras menghadap barat — view senja terbaik saat sore hari.",
      facilities:["Area terbuka","View senja","Boleh merokok"]},
  B5:{title:"View halaman & meja komunal", img:window.SHOP_IMAGES.shop1, pos:"50% 80%", filter:"brightness(1.06) saturate(1.1)",
      desc:"Meja komunal besar di halaman, cocok untuk kumpul dan kerja kelompok.",
      facilities:["Kapasitas besar","Area terbuka","Stopkontak"]},
  B6:{title:"View panggung akustik", img:window.SHOP_IMAGES.shop3, pos:"20% 75%", filter:"sepia(.2) contrast(1.08)",
      desc:"Menghadap panggung kecil — posisi terbaik saat ada live music akustik.",
      facilities:["Area terbuka","Dekat panggung","Live music"]},
};
const viewOf = tableName => TABLE_VIEWS[tableName] || TABLE_VIEWS.A3;

/* Menu makanan & minuman yang bisa dipesan sekalian saat booking (harga contoh). */
const MENU_CATS = [["kopi","☕ Kopi"],["nonkopi","🧋 Non-Kopi"],["makanan","🍛 Makanan"],["camilan","🥐 Camilan & Dessert"]];
const MENU = [
  {id:"kopi-susu", cat:"kopi", emoji:"☕", name:"Kopi Susu Gula Aren", desc:"Espresso, susu segar, gula aren", price:18000},
  {id:"americano", cat:"kopi", emoji:"☕", name:"Americano", desc:"Double shot arabika pilihan", price:15000},
  {id:"cappuccino", cat:"kopi", emoji:"☕", name:"Cappuccino", desc:"Foam susu tebal, taburan cokelat", price:20000},
  {id:"tubruk", cat:"kopi", emoji:"☕", name:"Kopi Tubruk Robusta", desc:"Sangrai sendiri, pekat & mantap", price:12000},
  {id:"matcha", cat:"nonkopi", emoji:"🍵", name:"Matcha Latte", desc:"Matcha premium & susu oat", price:22000},
  {id:"teh-leci", cat:"nonkopi", emoji:"🧋", name:"Es Teh Leci", desc:"Manis ringan menyegarkan", price:16000},
  {id:"cokelat", cat:"nonkopi", emoji:"🍫", name:"Cokelat Klasik", desc:"Cokelat Belgia & susu segar", price:20000},
  {id:"nasi-ayam", cat:"makanan", emoji:"🍛", name:"Nasi Ayam Sambal Matah", desc:"Menu makan siang favorit", price:28000},
  {id:"indomie", cat:"makanan", emoji:"🍜", name:"Indomie Nyemek", desc:"Klasik teman nongkrong", price:17000},
  {id:"soto", cat:"makanan", emoji:"🍲", name:"Soto Ayam Kampung", desc:"Kuah gurih, sambal terpisah", price:18000},
  {id:"croissant", cat:"camilan", emoji:"🥐", name:"Croissant Butter", desc:"Dipanggang segar tiap pagi", price:20000},
  {id:"pisang", cat:"camilan", emoji:"🍌", name:"Pisang Goreng Keju", desc:"Renyah, manis, gurih", price:15000},
  {id:"banana-bread", cat:"camilan", emoji:"🍰", name:"Banana Bread", desc:"Panggang rumahan, lembut", price:21000},
];
const menuById = id => MENU.find(m=>m.id===id);

/* Status menu habis & meja terisi, diatur admin lewat panel barista. */
let shopState = { menuOff:[], tableOccupied:[] };
let shopStateShopId = "kohi";
async function loadShopState(shopId){
  shopStateShopId = shopId || shopStateShopId || "kohi";
  if(!sb) return;
  const { data } = await sb.from("shop_state").select("*")
    .eq("shop_id", shopStateShopId).maybeSingle();
  shopState = data
    ? { menuOff:data.menu_off||[], tableOccupied:data.table_occupied||[] }
    : { menuOff:[], tableOccupied:[] };
}
async function saveShopState(){
  if(!sb){ toast("Database belum tersambung"); return false; }
  const { error } = await sb.from("shop_state")
    .update({ menu_off:shopState.menuOff, table_occupied:shopState.tableOccupied,
              updated_at:new Date().toISOString() }).eq("shop_id", shopStateShopId);
  if(error){ toast("Gagal menyimpan: " + error.message); await loadShopState(shopStateShopId); return false; }
  return true;
}

/* Metode pembayaran (mock/front-end saja — tidak ada transaksi sungguhan). */
const PAY_METHODS = [
  {id:"qris", group:"Instan", icon:"▦", name:"QRIS", desc:"Pindai kode QR dari aplikasi bank / e-wallet apa pun"},
  {id:"gopay", group:"E-wallet", icon:"🟢", name:"GoPay", desc:"Bayar pakai saldo GoPay"},
  {id:"ovo", group:"E-wallet", icon:"🟣", name:"OVO", desc:"Bayar pakai saldo OVO"},
  {id:"dana", group:"E-wallet", icon:"🔵", name:"DANA", desc:"Bayar pakai saldo DANA"},
  {id:"va-bca", group:"Transfer / Virtual Account", icon:"🏦", name:"Virtual Account BCA", desc:"Transfer dari m-BCA / ATM BCA"},
  {id:"va-bri", group:"Transfer / Virtual Account", icon:"🏦", name:"Virtual Account BRI", desc:"Transfer dari BRImo / ATM BRI"},
  {id:"va-mandiri", group:"Transfer / Virtual Account", icon:"🏦", name:"Virtual Account Mandiri", desc:"Transfer dari Livin' / ATM Mandiri"},
  {id:"kartu", group:"Kartu", icon:"💳", name:"Kartu Debit / Kredit", desc:"Visa, Mastercard, GPN (demo — jangan pakai kartu asli)"},
  {id:"ditempat", group:"Lainnya", icon:"🧾", name:"Bayar di Tempat", desc:"Bayar tunai / QRIS di kasir saat tiba"},
];
const payById = id => PAY_METHODS.find(p=>p.id===id) || PAY_METHODS[0];
const BOOKING_DEPOSIT = 10000; /* deposit booking meja, dipotong dari tagihan di tempat */
const TAX_RATE = 0.10;         /* PB1 10% dari subtotal menu */

/* ---------- state & storage ---------- */
const store = {
  get(k, fb){ try{ const v = localStorage.getItem("cs_"+k); return v ? JSON.parse(v) : fb; }catch(e){ return fb; } },
  set(k, v){ try{ localStorage.setItem("cs_"+k, JSON.stringify(v)); }catch(e){} },
};
let user = store.get("user", null);               // {name,email,phone}
let authChecked = false; // sesi Supabase sudah dicek atau belum
let bookings = store.get("bookings", []);          // array booking
let favorites = store.get("favorites", []);
let draft = { shopId:"kohi", dateIdx:1, time:"15.00", guests:2, duration:2, area:"dalam", table:"A3",
  previewTable:"A3", order:{}, orderNote:"", menuCat:"kopi",
  customerName:"", customerPhone:"", paymentMethod:"qris", payPhone:"" };
let homeCat = "semua", searchQ = "";
let filters = { cats:[], maxDist:5, minRating:0, availableOnly:false };

const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const rupiah = n => "Rp" + n.toLocaleString("id-ID");
const shopById = id => SHOPS.find(s => s.id === id) || SHOPS[0];
const firstName = () => user ? user.name.split(" ")[0] : "";
/* ---------- Supabase (database gratis) ----------
   Isi window.SUPABASE_CONFIG di supabase-config.js dengan Project URL +
   anon/publishable key dari dashboard Supabase. Selama kosong, website
   berjalan mode demo lokal (localStorage per perangkat). */
const SB_CFG = window.SUPABASE_CONFIG || {};
const sb = (SB_CFG.url && SB_CFG.anonKey && window.supabase)
  ? window.supabase.createClient(SB_CFG.url, SB_CFG.anonKey) : null;
function sbUser(u){
  if(!u) return null;
  const m = u.user_metadata || {};
  if(Array.isArray(m.favorites)){ favorites = m.favorites; store.set("favorites", favorites); }
  return { id:u.id, name:m.name || (u.email||"").split("@")[0], email:u.email || "", phone:m.phone || "" };
}
function bookingToRow(b){
  return { user_id:user.id, code:b.code, shop_id:b.shopId, date_iso:b.dateISO, time:b.time,
    duration:b.duration, guests:b.guests, area:b.area, table_name:b.table, table_note:b.tableNote,
    view_title:b.viewTitle, customer_name:b.name, customer_phone:b.phone, items:b.items,
    order_note:b.orderNote, deposit:b.deposit, menu_subtotal:b.menuSubtotal, tax:b.tax, total:b.total,
    payment_method:b.paymentMethod, payment_status:b.paymentStatus, status:b.status };
}
function rowToBooking(r){
  return { code:r.code, shopId:r.shop_id, dateISO:r.date_iso, time:r.time, duration:r.duration,
    guests:r.guests, area:r.area, table:r.table_name, tableNote:r.table_note, viewTitle:r.view_title,
    name:r.customer_name, phone:r.customer_phone, items:r.items || [], orderNote:r.order_note || "",
    deposit:r.deposit, menuSubtotal:r.menu_subtotal, tax:r.tax, total:r.total,
    paymentMethod:r.payment_method, paymentStatus:r.payment_status, status:r.status,
    createdAt:Date.parse(r.created_at) || Date.now() };
}
async function sbLoadBookings(){
  if(!sb || !user) return;
  const { data, error } = await sb.from("bookings").select("*").order("created_at",{ascending:false});
  if(error){ toast("Gagal memuat booking dari database: " + error.message); return; }
  if(data){ bookings = data.map(rowToBooking); store.set("bookings", bookings); }
}
async function sbSaveBooking(b){
  if(!sb || !user) return;
  const { error } = await sb.from("bookings").upsert(bookingToRow(b), { onConflict:"user_id,code" });
  if(error) toast("Booking tersimpan di perangkat ini, tapi gagal ke database: " + error.message);
}
async function sbUpdateBookingStatus(code, status){
  if(!sb || !user) return;
  await sb.from("bookings").update({status}).eq("user_id", user.id).eq("code", code);
}
let adminCheckCache = { email:null, value:false };
async function isAdminUser(){
  if(!sb || !user) return false;
  if(adminCheckCache.email === user.email) return adminCheckCache.value;
  const { data } = await sb.from("admins").select("email,shop_id").eq("email", user.email);
  const value = !!(data && data.length);
  store.set("adminShopId", value ? (data[0].shop_id || null) : null);
  adminCheckCache = { email:user.email, value };
  store.set("isAdmin", value ? user.email : null);
  return value;
}
async function claimPendingAdmin(){
  const code = store.get("pendingAdminCode", null);
  if(!sb || !user || !code) return false;
  const { data, error } = await sb.rpc("claim_admin", { invite_code: code });
  if(!error && data === true){
    store.set("pendingAdminCode", null);
    adminCheckCache = { email:user.email, value:true };
    store.set("isAdmin", user.email);
    return true;
  }
  return false;
}
async function sbInitAuth(){
  if(!sb){ authChecked = true; router(); return; }
  const { data } = await sb.auth.getSession();
  user = sbUser(data && data.session ? data.session.user : null);
  authChecked = true;
  store.set("user", user);
  await loadShopState();
  if(user) await sbLoadBookings();
  syncAuth();
  if(user) await claimPendingAdmin();
  if(user && await isAdminUser() &&
     ["", "#/", "#/beranda", "#/masuk", "#/daftar"].includes(location.hash)){
    location.hash = "#/admin";
  }
  router();
  sb.auth.onAuthStateChange(async (event, session) => {
    if(event === "PASSWORD_RECOVERY"){ location.hash = "#/reset-baru"; }
    user = sbUser(session ? session.user : null);
    store.set("user", user);
    if(user) await sbLoadBookings(); else bookings = [];
    syncAuth();
    if(event === "SIGNED_IN" || event === "SIGNED_OUT") router();
  });
}


/* Pesanan menu & perhitungan total (deposit + menu + PB1 10% dari menu). */
function orderItems(order){
  return Object.entries(order || {})
    .filter(([,qty]) => qty > 0)
    .map(([id,qty]) => { const m = menuById(id); return m ? {...m, qty, subtotal:m.price*qty} : null; })
    .filter(Boolean);
}
function calcTotals(order){
  const items = orderItems(order);
  const menuSubtotal = items.reduce((a,i)=>a+i.subtotal,0);
  const tax = Math.round(menuSubtotal * TAX_RATE);
  const total = BOOKING_DEPOSIT + menuSubtotal + tax;
  return { items, menuSubtotal, tax, deposit:BOOKING_DEPOSIT, total };
}
function totalsRows(t, boldTotal){
  return `
    <div class="summary-row"><span>Deposit booking meja</span><strong>${rupiah(t.deposit)}</strong></div>
    <div class="summary-row"><span>Subtotal makanan &amp; minuman</span><strong>${rupiah(t.menuSubtotal)}</strong></div>
    <div class="summary-row"><span>Pajak PB1 (10% dari menu)</span><strong>${rupiah(t.tax)}</strong></div>
    <div class="summary-row total-row"><span>Total${boldTotal?" yang dibayar":""}</span><strong>${rupiah(t.total)}</strong></div>`;
}
function itemsListHtml(items){
  if(!items || !items.length) return `<p class="muted small" style="margin:6px 0">🍽 Belum pesan makanan/minuman — bisa pesan langsung di tempat.</p>`;
  return `<div class="order-list">${items.map(i=>`
    <div class="summary-row"><span>${i.emoji||"🍽"} ${esc(i.name)} <span class="muted">× ${i.qty}</span></span>
    <strong>${rupiah(i.subtotal ?? i.price*i.qty)}</strong></div>`).join("")}</div>`;
}

function toast(msg){
  const t = $("#toast"); t.textContent = msg; t.classList.add("show");
  clearTimeout(t._h); t._h = setTimeout(() => t.classList.remove("show"), 3200);
}

/* Dates: 5 hari mulai besok (desain: Rab 28 – Min 1, dipilih Kam 29 Okt 2026) */
function dateOptions(){
  const out = [], now = new Date();
  for(let i=0;i<5;i++){
    const d = new Date(now.getFullYear(), now.getMonth(), now.getDate()+i);
    out.push(d);
  }
  return out;
}
const DOW = ["Min","Sen","Sel","Rab","Kam","Jum","Sab"];
const DOW_LONG = ["Minggu","Senin","Selasa","Rabu","Kamis","Jumat","Sabtu"];
const MON = ["Januari","Februari","Maret","April","Mei","Juni","Juli","Agustus","September","Oktober","November","Desember"];
const MON_S = ["Jan","Feb","Mar","Apr","Mei","Jun","Jul","Agu","Sep","Okt","Nov","Des"];
const fmtLong = d => `${DOW_LONG[d.getDay()]}, ${d.getDate()} ${MON[d.getMonth()]} ${d.getFullYear()}`;
const fmtShort = d => `${DOW[d.getDay()]}, ${d.getDate()} ${MON_S[d.getMonth()]}`;
function endTime(start, dur){
  const h = parseInt(start,10) + dur;
  return String(h).padStart(2,"0") + ".00";
}

/* ---------- shared pieces ---------- */
function shopCard(s, featured){
  const badge = s.tablesLeft > 0
    ? `<span class="badge">● ${s.tablesLeft} meja tersedia</span>`
    : `<span class="badge full">Penuh saat ini</span>`;
  return `<article class="card${featured ? " featured" : ""}">
    <a href="#/detail/${s.id}"><img class="photo" src="${s.img}" alt="Foto ${esc(s.name)}" loading="lazy"></a>
    <div class="card-body">
      <div class="card-title-row"><h3><a href="#/detail/${s.id}">${esc(s.name)}</a></h3>${badge}</div>
      <div class="card-meta"><span>${esc(s.area)} · ${String(s.dist).replace(".",",")} km</span>
      <span class="star">★ ${String(s.rating).replace(".",",")} (${s.reviews})</span></div>
      ${s.tablesLeft === 0 ? `<p class="small" style="color:var(--terra);font-weight:600;margin:8px 0 0">Penuh saat ini · Coba 16.00</p>` : ""}
    </div></article>`;
}
function stepsBar(active){
  const labels = ["Pilih Meja & View","Pesan Menu","Konfirmasi","Pembayaran","Berhasil"];
  return `<div class="steps">${labels.map((l,i)=>
    `<div class="step${i===active?" on":""}">${i+1}. ${l}</div>`).join("")}</div>`;
}
function bookingCard(b, actions){
  const s = shopById(b.shopId);
  const d = new Date(b.dateISO + "T00:00:00");
  return `<article class="panel" style="margin-bottom:16px">
    <div style="display:flex;gap:16px;flex-wrap:wrap">
      <img src="${s.img}" alt="" style="width:92px;height:92px;border-radius:16px;object-fit:cover">
      <div style="flex:1;min-width:220px">
        <div class="card-title-row"><h3>${esc(s.name)}</h3>
          <span class="badge${b.status==="dibatalkan"?" full":""}">${b.status==="dibatalkan"?"Dibatalkan":b.status==="selesai"?"Selesai":"Dikonfirmasi"}</span></div>
        <p class="muted small" style="margin:4px 0">${esc(b.code)} · ${esc(b.name)}</p>
        <p style="margin:2px 0">🗓 ${fmtLong(d)} &nbsp;·&nbsp; 🕒 ${b.time}–${endTime(b.time,b.duration)} &nbsp;·&nbsp; 👥 ${b.guests} orang</p>
        <p style="margin:2px 0">🪑 Meja ${esc(b.table)} · ${b.area==="dalam"?"Dalam ruang":"Luar ruang"} · ${esc(b.tableNote||"")}</p>
        <p style="margin:2px 0">👀 ${esc(b.viewTitle || viewOf(b.table).title)}</p>
        ${b.paymentMethod ? `<p style="margin:2px 0">💳 ${esc(b.paymentMethod)} · <strong>${esc(b.paymentStatus||"")}</strong>${b.total!=null?` · Total ${rupiah(b.total)}`:""}</p>` : ""}
      </div>
    </div>
    ${b.items !== undefined ? `<div style="margin-top:12px"><strong class="small">🍽 Pesanan makanan &amp; minuman</strong>${itemsListHtml(b.items)}
      ${b.orderNote ? `<p class="muted small" style="margin:6px 0">Catatan: ${esc(b.orderNote)}</p>` : ""}</div>` : ""}
    ${actions && b.status!=="dibatalkan" ? `<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px">
      <a class="btn btn-ghost btn-sm" href="#/peta/${s.id}">🧭 Petunjuk arah</a>
      <a class="btn btn-ghost btn-sm" href="#/detail/${s.id}">Detail booking</a>
      <button class="btn btn-danger btn-sm" data-cancel="${esc(b.code)}" type="button">Batalkan booking</button>
    </div>` : ""}
  </article>`;
}

/* ---------- views ---------- */
function viewBeranda(){
  const q = searchQ.trim().toLowerCase();
  let list = SHOPS.filter(s =>
    (homeCat==="semua" || s.cats.includes(homeCat)) &&
    (!q || (s.name+" "+s.area+" "+s.address).toLowerCase().includes(q)));
  const featured = list[0], rest = list.slice(1);
  app.innerHTML = `<div class="wrap">
    <section class="hero">
      <div class="eyebrow">◎ Bantul, Yogyakarta</div>
      <h1>Mau ngopi di mana${user ? ", "+esc(firstName()) : ""}?</h1>
      <p>Temukan coffee shop di sekitarmu, cek meja yang tersedia, dan amankan sudut favoritmu sebelum berangkat.</p>
      <form class="searchbar" id="searchForm" role="search">
        <span aria-hidden="true">🔍</span>
        <input id="searchInput" type="search" placeholder="Cari coffee shop atau lokasi" value="${esc(searchQ)}" aria-label="Cari coffee shop atau lokasi">
        <a class="btn btn-ghost btn-sm" href="#/filter" aria-label="Filter pencarian">⚙ Filter</a>
        <button class="btn btn-primary btn-sm" type="submit">Cari</button>
      </form>
      <div class="chips" role="tablist" aria-label="Kategori suasana">
        ${CATS.map(([v,l])=>`<button type="button" class="chip${homeCat===v?" active":""}" data-cat="${v}">${l}</button>`).join("")}
      </div>
    </section>
    ${list.length===0 ? `<div class="empty"><h3>Tidak ada yang cocok</h3><p>Coba kata kunci atau kategori lain, ya.</p></div>` : `
    <div class="section-head"><h2>Ruang pilihan untukmu</h2><a href="#/pencarian">Lihat semua</a></div>
    <div class="grid">${shopCard(featured,true)}${rest.slice(0,2).map(s=>shopCard(s)).join("")}</div>
    <div class="section-head"><h2>Di sekitarmu</h2><a href="#/peta/${featured.id}">Lihat peta</a></div>
    <div class="stack">${list.map(s=>`
      <a class="list-row" href="#/detail/${s.id}">
        <img src="${s.img}" alt="Foto ${esc(s.name)}" loading="lazy">
        <div style="flex:1;min-width:0"><h3>${esc(s.name)}</h3>
          <p class="muted small" style="margin:3px 0">${esc(s.area)} · ${String(s.dist).replace(".",",")} km · <span class="star">★ ${String(s.rating).replace(".",",")}</span></p>
          ${s.tablesLeft>0
            ? `<span class="badge">● ${s.tablesLeft} meja tersedia</span>`
            : `<span class="small" style="color:var(--terra);font-weight:600">Penuh saat ini · Coba 16.00</span>`}
        </div><span aria-hidden="true" class="muted">›</span>
      </a>`).join("")}
    </div>`}
  </div>`;
  $("#searchForm").addEventListener("submit", e => {
    e.preventDefault(); searchQ = $("#searchInput").value; location.hash = "#/pencarian";
  });
  app.querySelectorAll("[data-cat]").forEach(b => b.addEventListener("click", () => { homeCat = b.dataset.cat; viewBeranda(); }));
}

function applyFilters(list){
  return list.filter(s =>
    (filters.cats.length===0 || filters.cats.some(c=>s.cats.includes(c))) &&
    s.dist <= filters.maxDist && s.rating >= filters.minRating &&
    (!filters.availableOnly || s.tablesLeft > 0));
}
function viewPencarian(){
  const q = searchQ.trim().toLowerCase();
  const list = applyFilters(SHOPS.filter(s => !q || (s.name+" "+s.area+" "+s.address).toLowerCase().includes(q)));
  app.innerHTML = `<div class="wrap">
    <a class="back" href="#/beranda">← Beranda</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em">Hasil pencarian</h1>
    <p class="muted">${list.length} coffee shop ditemukan${q?` untuk “${esc(searchQ)}”`:""} di sekitar Bantul, Yogyakarta.</p>
    <form class="searchbar" id="searchForm" style="margin:16px 0 22px">
      <span aria-hidden="true">🔍</span>
      <input id="searchInput" type="search" placeholder="Cari coffee shop atau lokasi" value="${esc(searchQ)}">
      <a class="btn btn-ghost btn-sm" href="#/filter">⚙ Filter</a>
      <button class="btn btn-primary btn-sm" type="submit">Cari</button>
    </form>
    ${list.length ? `<div class="grid">${list.map(s=>shopCard(s)).join("")}</div>`
      : `<div class="empty"><h3>Belum ketemu</h3><p>Longgarkan filter atau coba nama area lain, misalnya “Umbulharjo”.</p>
         <p><a class="btn btn-primary btn-sm" href="#/filter">Ubah filter</a></p></div>`}
  </div>`;
  $("#searchForm").addEventListener("submit", e => { e.preventDefault(); searchQ = $("#searchInput").value; viewPencarian(); });
}

function viewFilter(){
  const catIcons = { kerja:"💻", terbuka:"🌿", tenang:"🍃" };
  const resultCount = () => applyFilters(SHOPS).length;
  app.innerHTML = `<div class="narrow filter-page">
    <a class="back" href="#/pencarian">← Pencarian</a>
    <div class="filter-head">
      <div>
        <h1 class="page-title" style="margin-bottom:4px">Filter</h1>
        <p class="muted" style="margin:0">Sesuaikan dengan suasana yang kamu cari.</p>
      </div>
      <button class="btn btn-ghost btn-sm" id="resetFilter" type="button">Atur ulang</button>
    </div>

    <section class="panel filter-section">
      <h3>Suasana</h3>
      <p class="muted small">Bisa pilih lebih dari satu.</p>
      <div class="filter-chips">
        ${CATS.slice(1).map(([v,l])=>`
          <button type="button" class="filter-chip${filters.cats.includes(v)?" active":""}" data-fcat="${v}">
            <span>${catIcons[v] || "☕"}</span>${l}<span class="fc-check">✓</span>
          </button>`).join("")}
      </div>
      <button type="button" class="filter-toggle${filters.availableOnly?" active":""}" id="availOpt" aria-pressed="${filters.availableOnly}">
        <span class="pm-icon">🪑</span>
        <span class="pm-text"><strong>Ada meja tersedia</strong><small>Hanya tampilkan yang masih punya meja kosong</small></span>
        <span class="switch"><span></span></span>
      </button>
    </section>

    <section class="panel filter-section">
      <div class="filter-row-head">
        <h3>Jarak maksimal</h3>
        <span class="filter-value" id="distVal">${String(filters.maxDist).replace(".",",")} km</span>
      </div>
      <input type="range" id="distRange" min="1" max="5" step="0.5" value="${filters.maxDist}">
      <div class="range-scale"><span>1 km</span><span>3 km</span><span>5 km</span></div>
    </section>

    <section class="panel filter-section">
      <h3>Penilaian minimal</h3>
      <p class="muted small">Dari ulasan pengunjung.</p>
      <div class="filter-chips">
        ${[0,4.6,4.7,4.8,4.9].map(r=>`
          <button type="button" class="filter-chip${filters.minRating===r?" active":""}" data-rating="${r}">
            ${r===0 ? "Semua" : "★ " + String(r).replace(".",",") + "+"}
          </button>`).join("")}
      </div>
    </section>

    <div class="filter-actions">
      <button class="btn btn-primary btn-block" id="applyFilter" type="button">
        Lihat <span id="filterCount">${resultCount()}</span> coffee shop
      </button>
    </div>
  </div>`;
  const refreshCount = () => { $("#filterCount").textContent = resultCount(); };
  app.querySelectorAll("[data-fcat]").forEach(b => b.addEventListener("click", () => {
    const v = b.dataset.fcat;
    filters.cats = filters.cats.includes(v) ? filters.cats.filter(c=>c!==v) : [...filters.cats, v];
    b.classList.toggle("active"); refreshCount();
  }));
  $("#availOpt").addEventListener("click", e => {
    filters.availableOnly = !filters.availableOnly;
    e.currentTarget.classList.toggle("active");
    e.currentTarget.setAttribute("aria-pressed", filters.availableOnly);
    refreshCount();
  });
  $("#distRange").addEventListener("input", e => {
    filters.maxDist = parseFloat(e.target.value);
    $("#distVal").textContent = String(filters.maxDist).replace(".",",") + " km";
    refreshCount();
  });
  app.querySelectorAll("[data-rating]").forEach(b => b.addEventListener("click", () => {
    filters.minRating = parseFloat(b.dataset.rating);
    app.querySelectorAll("[data-rating]").forEach(x => x.classList.toggle("active", x === b));
    refreshCount();
  }));
  $("#applyFilter").addEventListener("click", () => location.hash = "#/pencarian");
  $("#resetFilter").addEventListener("click", () => {
    filters = {cats:[],maxDist:5,minRating:0,availableOnly:false}; viewFilter();
  });
}

/* Galeri foto detail: bisa digeser (swipe/drag), tombol ‹ ›, titik, dan jalan sendiri. */
let galleryTimer = null;
function bindGallery(total){
  const box = $("#detailGallery"), track = $("#galleryTrack");
  if(!box || !track || total < 2) return;
  const count = $("#galleryCount"), dots = [...box.querySelectorAll("[data-slide]")];
  let idx = 0, startX = null, deltaX = 0;
  const go = i => {
    idx = (i + total) % total;
    track.style.transform = `translateX(-${idx*100}%)`;
    count.textContent = `▦ ${idx+1} / ${total}`;
    dots.forEach((d,j)=>d.classList.toggle("active", j===idx));
  };
  const stopAuto = () => { if(galleryTimer){ clearInterval(galleryTimer); galleryTimer = null; } };
  const startAuto = () => { stopAuto(); galleryTimer = setInterval(()=>{ if(document.body.contains(box)) go(idx+1); else stopAuto(); }, 4000); };
  $("#galleryPrev").addEventListener("click", ()=>{ go(idx-1); startAuto(); });
  $("#galleryNext").addEventListener("click", ()=>{ go(idx+1); startAuto(); });
  dots.forEach(d=>d.addEventListener("click", ()=>{ go(parseInt(d.dataset.slide,10)); startAuto(); }));
  box.addEventListener("pointerdown", e=>{
    if(e.target.closest("button")) return; /* tombol ‹ › dan titik harus tetap bisa diklik */
    startX = e.clientX; deltaX = 0; stopAuto();
    track.style.transition = "none";
    try{ box.setPointerCapture(e.pointerId); }catch(err){}
  });
  box.addEventListener("pointermove", e=>{
    if(startX===null) return;
    deltaX = e.clientX - startX;
    track.style.transform = `translateX(calc(-${idx*100}% + ${deltaX}px))`;
  });
  const endDrag = () => {
    if(startX===null) return;
    track.style.transition = "";
    if(deltaX < -40) go(idx+1); else if(deltaX > 40) go(idx-1);
    startX = null; deltaX = 0; startAuto();
  };
  box.addEventListener("pointerup", endDrag);
  box.addEventListener("pointercancel", endDrag);
  startAuto();
}

function viewDetail(id){
  const s = shopById(id); draft.shopId = s.id;
  const fav = favorites.includes(s.id);
  const slides = [
    {img:s.img, label:"Tampak depan", pos:"50% 50%", filter:"none"},
    ...["A1","A3","B1","A2","B4","A4","B3"].map(tn=>({placeholder:true, label:"Meja "+tn+" · "+viewOf(tn).title})),
  ];
  app.innerHTML = `<div class="wrap">
    <a class="back" href="#/beranda">← Detail coffee shop</a>
    <div class="detail-grid">
      <div>
        <div class="gallery" id="detailGallery" aria-label="Galeri foto ${esc(s.name)}">
          <div class="gallery-track" id="galleryTrack">
            ${slides.map(sl=>`<figure class="gallery-slide">${sl.placeholder
              ? `<div class="photo-placeholder gallery-placeholder"><span class="ph-mark">?</span><span class="ph-text">Foto view menyusul</span></div>`
              : `<img src="${sl.img}" alt="${esc(sl.label)} — ${esc(s.name)}" draggable="false" style="object-position:${sl.pos};filter:${sl.filter}">`}<figcaption class="gallery-cap">${esc(sl.label)}</figcaption></figure>`).join("")}
          </div>
          <button class="gallery-btn prev" id="galleryPrev" type="button" aria-label="Foto sebelumnya">‹</button>
          <button class="gallery-btn next" id="galleryNext" type="button" aria-label="Foto berikutnya">›</button>
          <div class="gallery-dots" id="galleryDots">${slides.map((_,i)=>`<button type="button" data-slide="${i}" aria-label="Ke foto ${i+1}" class="${i===0?"active":""}"></button>`).join("")}</div>
          <span class="count" id="galleryCount">▦ 1 / ${slides.length}</span>
        </div>
        <div class="panel" style="margin-top:20px">
          <h3>${esc(s.tagline)}</h3>
          <p class="muted">${esc(s.desc)}</p>
          <h3 style="margin-top:22px">Menu pilihan</h3>
          ${s.menu.map(m=>`<div class="menu-item"><div><strong>${esc(m[0])}</strong>
            <div class="muted small">${esc(m[1])}</div></div><span class="price">${rupiah(m[2])}</span></div>`).join("")}
          <p class="muted small">Harga contoh untuk preview — makanan &amp; minuman bisa kamu pesan sekalian saat booking meja.</p>
          <h3 style="margin-top:22px">👀 View dari meja-meja kami</h3>
          <p class="muted small">Foto view tiap meja menyusul — sementara ditandai tanda tanya dulu.</p>
          <div class="view-gallery">
            ${["A3","A1","B4"].map(tn=>{ const v=viewOf(tn); return `
            <a class="view-card" href="#/pilih-meja/${s.id}" data-view-table="${tn}">
              <span class="view-img photo-placeholder"><span class="ph-mark">?</span><span class="ph-text">Foto view menyusul</span></span>
              <span class="view-cap"><strong>Meja ${tn} · ${esc(v.title)}</strong>
              <span class="muted small">${esc(v.desc)}</span>
              <span class="view-cta">Pilih meja ini →</span></span>
            </a>`;}).join("")}
          </div>
        </div>
      </div>
      <aside class="panel">
        <div class="card-title-row"><h1 style="font-size:1.55rem;letter-spacing:-.02em">${esc(s.name)}</h1>
          <button class="fav-btn${fav?" on":""}" id="favBtn" type="button" aria-label="Simpan ke favorit">${fav?"♥":"♡"}</button></div>
        <p style="margin:10px 0 2px"><span class="star">★ ${String(s.rating).replace(".",",")}</span> · ${s.reviews} ulasan</p>
        <p style="margin:2px 0"><span class="badge">Buka</span> <span class="muted">${s.open}</span></p>
        <p class="muted" style="margin:8px 0">${esc(s.area)}, Yogyakarta · ${String(s.dist).replace(".",",")} km dari rumahmu</p>
        <div class="facilities">${s.facilities.map(f=>`<span class="facility">${esc(f)}</span>`).join("")}</div>
        <div class="summary-row"><span>◎ ${esc(s.shortAddress)}</span><a href="#/peta/${s.id}" style="color:var(--brown);font-weight:600">Lihat peta lokasi ›</a></div>
        <div class="summary-row"><span>Ketersediaan</span><strong>${s.tablesLeft>0 ? s.tablesLeft+" meja tersedia" : "Penuh saat ini"}</strong></div>
        <a class="btn btn-primary btn-block" style="margin-top:18px" href="#/ketersediaan/${s.id}">Cek ketersediaan meja →</a>
      </aside>
    </div>
  </div>`;
  bindGallery(slides.length);
  $("#favBtn").addEventListener("click", () => {
    favorites = fav ? favorites.filter(f=>f!==s.id) : [...favorites, s.id];
    store.set("favorites", favorites);
    if(sb && user) sb.auth.updateUser({ data:{ favorites } });
    toast(fav ? "Dihapus dari favorit" : "Disimpan ke favorit ♥");
    viewDetail(id);
  });
  app.querySelectorAll("[data-view-table]").forEach(a=>a.addEventListener("click",()=>{
    const tn = a.dataset.viewTable;
    draft.area = tn.startsWith("B") ? "luar" : "dalam";
    draft.previewTable = tn;
    const t = TABLES[draft.area].find(x=>x[0]===tn);
    if(t && t[3]) draft.table = tn;
  }));
}

function viewKetersediaan(id){
  const s = shopById(id); draft.shopId = s.id;
  const dates = dateOptions();
  const selDate = dates[draft.dateIdx];
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/detail/${s.id}">← Ketersediaan meja</a>
    ${stepsBar(0)}
    <div class="list-row" style="margin-bottom:20px"><img src="${s.img}" alt="">
      <div><h3>${esc(s.name)}</h3><p class="muted small" style="margin:3px 0">${esc(s.area)}, Yogyakarta · ★ ${String(s.rating).replace(".",",")} · ${String(s.dist).replace(".",",")} km</p></div>
    </div>
    <h3>${MON[selDate.getMonth()]} ${selDate.getFullYear()}</h3>
    <div class="date-row">${dates.map((d,i)=>`
      <button type="button" class="date-cell${i===draft.dateIdx?" active":""}" data-date="${i}">
        <div class="dow">${DOW[d.getDay()]}</div><div class="dom">${d.getDate()}</div></button>`).join("")}
    </div>
    <div class="two-col">
      <div class="field"><label for="guestsSel">Pengunjung</label>
        <select id="guestsSel">${[1,2,3,4,5,6].map(n=>`<option value="${n}"${draft.guests===n?" selected":""}>${n} orang</option>`).join("")}</select></div>
      <div class="field"><label for="durSel">Durasi</label>
        <select id="durSel">${[1,2,3].map(n=>`<option value="${n}"${draft.duration===n?" selected":""}>${n} jam</option>`).join("")}</select></div>
    </div>
    <h3 style="margin-top:8px">Jam kedatangan <span class="muted small" style="font-weight:500">· Waktu Indonesia Barat</span></h3>
    <div class="time-grid">${TIMES.map(([t,n])=>`
      <button type="button" class="time-cell${n===0?" full":""}${draft.time===t?" active":""}" data-time="${t}" ${n===0?"disabled":""}>
        <strong>${t}</strong><div class="avail">${n===0?"Penuh":n+" meja tersedia"}</div></button>`).join("")}
    </div>
    <div class="notice">ℹ️ <span>Kunjunganmu: <strong>${fmtShort(selDate)} · ${draft.time}–${endTime(draft.time,draft.duration)}</strong>.
      Ketersediaan dapat berubah hingga dikonfirmasi.</span></div>
    <a class="btn btn-primary btn-block" style="margin-top:18px" href="#/pilih-meja/${s.id}">Pilih meja · ${s.tablesLeft || 6} tersedia →</a>
  </div>`;
  app.querySelectorAll("[data-date]").forEach(b=>b.addEventListener("click",()=>{draft.dateIdx=+b.dataset.date;viewKetersediaan(id);}));
  app.querySelectorAll("[data-time]").forEach(b=>b.addEventListener("click",()=>{draft.time=b.dataset.time;viewKetersediaan(id);}));
  $("#guestsSel").addEventListener("change",e=>draft.guests=+e.target.value);
  $("#durSel").addEventListener("change",e=>{draft.duration=+e.target.value;viewKetersediaan(id);});
}

function viewPilihMeja(id){
  const s = shopById(id); draft.shopId = s.id;
  if(shopStateShopId !== s.id){ loadShopState(s.id).then(()=>{ if(location.hash.startsWith("#/pilih-meja")) viewPilihMeja(id); }); }
  const selDate = dateOptions()[draft.dateIdx];
  const tables = TABLES[draft.area];
  const availCount = a => TABLES[a].filter(t=>t[3] && !shopState.tableOccupied.includes(t[0])).length;
  /* Meja yang sedang dipratinjau view-nya (boleh meja penuh, untuk dilihat dulu) */
  if(!tables.some(t=>t[0]===draft.previewTable)) draft.previewTable = draft.table;
  const preview = tables.find(t=>t[0]===draft.previewTable) || tables[0];
  const pv = viewOf(preview[0]);
  const previewAvail = preview[3] && !shopState.tableOccupied.includes(preview[0]);
  const previewSelected = draft.table === preview[0];
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/ketersediaan/${s.id}">← Pilih meja &amp; view</a>
    ${stepsBar(0)}
    <h1 style="font-size:1.8rem;letter-spacing:-.02em">Pilih sudut favoritmu</h1>
    <p class="muted">${esc(s.name)} · ${fmtShort(selDate)} · ${draft.time}–${endTime(draft.time,draft.duration)} · ${draft.guests} orang</p>
    <div class="notice" style="margin-top:12px">👀 <span><strong>Lihat view-nya dulu!</strong> Ketuk meja mana pun di denah untuk melihat pemandangan dari meja itu sebelum memilih.</span></div>
    <div class="area-tabs">
      <button type="button" class="chip${draft.area==="dalam"?" active":""}" data-area="dalam">Dalam ruang · ${availCount("dalam")} tersedia</button>
      <button type="button" class="chip${draft.area==="luar"?" active":""}" data-area="luar">Luar ruang · ${availCount("luar")} tersedia</button>
    </div>
    <div class="floor">
      <div class="floor-label">${draft.area==="dalam" ? "BAR KOPI &nbsp;·&nbsp; JENDELA →" : "TAMAN &nbsp;·&nbsp; AREA TERBUKA"}</div>
      <div class="tables">${tables.map(([name,note,seats,avail0])=>{ const avail = avail0 && !shopState.tableOccupied.includes(name);
        const state = !avail ? "full" : (draft.table===name ? "selected" : "available");
        const label = !avail ? "Penuh" : (draft.table===name ? "Dipilih" : "Tersedia");
        return `<button type="button" class="table-btn ${state}${draft.previewTable===name?" previewing":""}" data-table="${name}"
          aria-label="Meja ${name}, ${note}, ${label}. Ketuk untuk melihat view">
          <div class="seats">${"●".repeat(Math.min(seats,4))}</div>
          <div class="tname">${name}</div><div class="tstate">${label}</div>
          <div class="tview">👀 Lihat view</div></button>`;
      }).join("")}</div>
      <div class="floor-label" style="margin-top:18px">🚪 PINTU MASUK</div>
      <div class="legend">
        <span><i style="background:#fff;border:2px solid var(--green)"></i>Tersedia</span>
        <span><i style="background:var(--soft2)"></i>Penuh</span>
        <span><i style="background:var(--green)"></i>Dipilih</span>
      </div>
    </div>
    <section class="view-panel" aria-label="Pratinjau view meja ${preview[0]}">
      <div class="view-photo">
        <div class="photo-placeholder view-placeholder"><span class="ph-mark">?</span><span class="ph-text">Foto view dari meja ini menyusul</span></div>
        <span class="view-badge">👀 View dari Meja ${preview[0]}</span>
        <span class="view-badge view-badge-right">${previewAvail ? (previewSelected ? "✓ Meja terpilih" : "Tersedia") : "Penuh"}</span>
      </div>
      <div class="view-body">
        <h3>Meja ${preview[0]} · ${esc(pv.title)}</h3>
        <p class="muted" style="margin:6px 0">${esc(pv.desc)}</p>
        <p style="margin:6px 0">🪑 Kapasitas ${preview[2]} kursi · ${draft.area==="dalam"?"Dalam ruang":"Luar ruang"} · ${esc(preview[1])}</p>
        <div class="facilities" style="margin:10px 0">${pv.facilities.map(f=>`<span class="facility">${esc(f)}</span>`).join("")}</div>
        ${previewAvail
          ? (previewSelected
              ? `<button class="btn btn-ghost btn-block" type="button" disabled>✓ Meja ${preview[0]} sudah dipilih — view ini yang akan kamu dapat</button>`
              : `<button class="btn btn-primary btn-block" type="button" id="pickPreviewBtn">Pilih Meja ${preview[0]} dengan view ini</button>`)
          : `<button class="btn btn-ghost btn-block" type="button" disabled>Meja ${preview[0]} penuh pada jam ini — coba meja lain</button>`}
      </div>
    </section>
    <a class="btn btn-primary btn-block" style="margin-top:18px" href="#/pesan-menu/${s.id}">Lanjutkan ke Pesan Menu →</a>
    <p class="muted small" style="text-align:center">Langkah berikutnya: pesan makanan &amp; minuman sekalian, atau lewati saja.</p>
  </div>`;
  app.querySelectorAll("[data-area]").forEach(b=>b.addEventListener("click",()=>{
    draft.area=b.dataset.area;
    const first = TABLES[draft.area].find(t=>t[3] && !shopState.tableOccupied.includes(t[0]));
    draft.table = first ? first[0] : "";
    draft.previewTable = draft.table;
    viewPilihMeja(id);
  }));
  app.querySelectorAll("[data-table]").forEach(b=>b.addEventListener("click",()=>{
    draft.previewTable = b.dataset.table;
    const t = TABLES[draft.area].find(x=>x[0]===draft.previewTable);
    if(t && t[3] && !shopState.tableOccupied.includes(t[0])) draft.table = draft.previewTable; /* meja tersedia: langsung dipilih + view tampil */
    viewPilihMeja(id);
    const panel = app.querySelector(".view-panel");
    if(panel) panel.scrollIntoView({behavior:"smooth", block:"nearest"});
  }));
  const pick = $("#pickPreviewBtn");
  if(pick) pick.addEventListener("click",()=>{ draft.table = preview[0]; viewPilihMeja(id); });
}

function viewPesanMenu(id){
  const s = shopById(id); draft.shopId = s.id;
  if(shopStateShopId !== s.id){ loadShopState(s.id).then(()=>{ if(location.hash.startsWith("#/pesan-menu")) viewPesanMenu(id); }); }
  const selDate = dateOptions()[draft.dateIdx];
  const t = calcTotals(draft.order);
  const itemCount = t.items.reduce((a,i)=>a+i.qty,0);
  const items = MENU.filter(m=>m.cat===draft.menuCat);
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/pilih-meja/${s.id}">← Pesan makanan &amp; minuman</a>
    ${stepsBar(1)}
    <h1 style="font-size:1.8rem;letter-spacing:-.02em">Pesan makanan &amp; minuman</h1>
    <p class="muted">Sekalian pesan untuk Meja ${esc(draft.table)} (${esc(viewOf(draft.table).title)}) di ${esc(s.name)},
      ${fmtShort(selDate)} · ${draft.time}. Pesanan disiapkan saat kamu tiba — atau lewati dan pesan di tempat.</p>
    <div class="chips" role="tablist" aria-label="Kategori menu">
      ${MENU_CATS.map(([v,l])=>`<button type="button" class="chip${draft.menuCat===v?" active":""}" data-menucat="${v}">${l}</button>`).join("")}
    </div>
    <div class="panel" style="margin-top:8px">
      ${items.map(m=>{ const qty = draft.order[m.id]||0;
        const habis = shopState.menuOff.includes(m.id); return `
      <div class="menu-order-item" ${habis ? 'style="opacity:.55"' : ""}>
        <div class="menu-emoji" aria-hidden="true">${m.emoji}</div>
        <div style="flex:1;min-width:0"><strong>${esc(m.name)}</strong>
          <div class="muted small">${esc(m.desc)}</div>
          <div class="price">${habis ? "Habis" : rupiah(m.price)}</div></div>
        <div class="qty-ctrl" aria-label="Jumlah ${esc(m.name)}">
          <button type="button" data-dec="${m.id}" ${qty===0?"disabled":""} aria-label="Kurangi ${esc(m.name)}">−</button>
          <span class="qty-num">${qty}</span>
          <button type="button" data-inc="${m.id}" ${habis ? "disabled" : ""} aria-label="Tambah ${esc(m.name)}">+</button>
        </div>
      </div>`;}).join("")}
    </div>
    <div class="field" style="margin-top:16px"><label for="orderNote">Catatan pesanan (opsional)</label>
      <input id="orderNote" placeholder="Mis. kopi susu kurang manis, croissant dihangatkan" value="${esc(draft.orderNote)}"></div>
    <div class="panel">
      <h3 style="margin-bottom:6px">Ringkasan pesanan</h3>
      ${itemsListHtml(t.items)}
      <div class="summary-row"><span>Subtotal menu</span><strong>${rupiah(t.menuSubtotal)}</strong></div>
      <p class="muted small">Deposit meja &amp; pajak PB1 dihitung di halaman pembayaran.</p>
    </div>
    <div style="display:grid;gap:10px;margin-top:18px">
      <a class="btn btn-primary btn-block" href="#/konfirmasi/${s.id}">${itemCount>0
        ? `Lanjutkan ke Konfirmasi · ${itemCount} item · ${rupiah(t.menuSubtotal)} →`
        : "Lanjutkan ke Konfirmasi →"}</a>
      <button class="btn btn-ghost btn-block" type="button" id="skipMenuBtn">Pesan nanti di tempat (lewati)</button>
    </div>
  </div>`;
  app.querySelectorAll("[data-menucat]").forEach(b=>b.addEventListener("click",()=>{
    draft.orderNote = $("#orderNote").value; draft.menuCat = b.dataset.menucat; viewPesanMenu(id);
  }));
  app.querySelectorAll("[data-inc]").forEach(b=>b.addEventListener("click",()=>{
    draft.orderNote = $("#orderNote").value;
    draft.order[b.dataset.inc] = (draft.order[b.dataset.inc]||0) + 1; viewPesanMenu(id);
  }));
  app.querySelectorAll("[data-dec]").forEach(b=>b.addEventListener("click",()=>{
    draft.orderNote = $("#orderNote").value;
    const idm = b.dataset.dec;
    draft.order[idm] = Math.max(0,(draft.order[idm]||0) - 1);
    if(draft.order[idm]===0) delete draft.order[idm];
    viewPesanMenu(id);
  }));
  $("#orderNote").addEventListener("input", e=>{ draft.orderNote = e.target.value; });
  $("#skipMenuBtn").addEventListener("click",()=>{
    draft.order = {}; draft.orderNote = "";
    toast("Siap, pesan nanti di tempat saja 🍽");
    location.hash = "#/konfirmasi/" + s.id;
  });
}

function viewKonfirmasi(id){
  if(!requireAuth("#/konfirmasi/"+(id||draft.shopId))) return;
  const s = shopById(id); draft.shopId = s.id;
  const selDate = dateOptions()[draft.dateIdx];
  const table = TABLES[draft.area].find(t=>t[0]===draft.table) || TABLES.dalam[2];
  const v = viewOf(table[0]);
  const t = calcTotals(draft.order);
  const name = draft.customerName || (user ? user.name : "");
  const phone = draft.customerPhone || (user ? (user.phone||"") : "");
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/pesan-menu/${s.id}">← Konfirmasi booking</a>
    ${stepsBar(2)}
    <div class="list-row" style="margin-bottom:18px"><img src="${s.img}" alt="">
      <div><h3>${esc(s.name)}</h3><p class="muted small" style="margin:3px 0">${esc(s.area)}, Yogyakarta · ★ ${String(s.rating).replace(".",",")} · ${String(s.dist).replace(".",",")} km</p></div>
    </div>
    <div class="panel" style="margin-bottom:16px">
      <div class="card-title-row"><h3>Waktu untuk jeda</h3><a href="#/ketersediaan/${s.id}" style="color:var(--brown);font-weight:600">Ubah</a></div>
      <div class="summary-row"><span>🗓 Tanggal</span><strong>${fmtLong(selDate)}</strong></div>
      <div class="summary-row"><span>🕒 Waktu</span><strong>${draft.time}–${endTime(draft.time,draft.duration)}</strong></div>
      <div class="summary-row"><span>👥 Pengunjung</span><strong>${draft.guests} orang</strong></div>
      <div class="summary-row"><span>🪑 Meja</span><strong>${table[0]} · ${draft.area==="dalam"?"Dalam ruang":"Luar ruang"} · ${esc(table[1])}</strong></div>
      <div class="view-mini">
        <div class="photo-placeholder mini-placeholder"><span class="ph-mark">?</span></div>
        <div><strong>👀 ${esc(v.title)}</strong>
          <div class="muted small">${esc(v.desc)}</div>
          <a href="#/pilih-meja/${s.id}" style="color:var(--brown);font-weight:600;font-size:.9rem">Ganti meja / lihat view lain ›</a></div>
      </div>
    </div>
    <div class="panel" style="margin-bottom:16px">
      <div class="card-title-row"><h3>🍽 Makanan &amp; minuman</h3><a href="#/pesan-menu/${s.id}" style="color:var(--brown);font-weight:600">${t.items.length?"Ubah":"Tambah"}</a></div>
      ${itemsListHtml(t.items)}
      ${draft.orderNote ? `<p class="muted small" style="margin:8px 0 0">Catatan: ${esc(draft.orderNote)}</p>` : ""}
      ${totalsRows(t,false)}
      <p class="muted small">Deposit booking meja dipotong dari tagihanmu di tempat. Pembayaran di langkah berikutnya.</p>
    </div>
    <form id="confirmForm">
      <div class="panel">
        <h3 style="margin-bottom:14px">Data pemesan</h3>
        <div class="field"><label for="bkName">Nama</label>
          <input id="bkName" required value="${esc(name)}" autocomplete="name"></div>
        <div class="field"><label for="bkPhone">Nomor ponsel</label>
          <input id="bkPhone" required value="${esc(phone)}" inputmode="tel" autocomplete="tel" placeholder="08xx xxxx xxxx"></div>
      </div>
      <label class="checkline"><input type="checkbox" id="agree">
        <span>Saya setuju dengan ketentuan booking dan kebijakan pembatalan.
        <span class="muted small" style="display:block">Meja ditahan hingga 15 menit dari jam kedatangan. Batalkan jika rencana berubah, ya.</span></span></label>
      <div class="error" id="confirmError"></div>
      <button class="btn btn-primary btn-block" type="submit">Lanjut ke Metode Pembayaran · ${rupiah(t.total)} →</button>
    </form>
  </div>`;
  $("#confirmForm").addEventListener("submit", e => {
    e.preventDefault();
    const err = $("#confirmError");
    if(!$("#agree").checked){
      err.textContent = "Centang persetujuan ketentuan booking dulu, ya.";
      err.classList.add("show"); return;
    }
    draft.customerName = $("#bkName").value.trim();
    draft.customerPhone = $("#bkPhone").value.trim();
    if(!draft.payPhone) draft.payPhone = draft.customerPhone;
    location.hash = "#/pembayaran/" + s.id;
  });
}

/* Halaman Metode Pembayaran — mock front-end, tidak ada transaksi sungguhan.
   Nomor kartu tidak pernah disimpan; hanya 4 digit terakhir untuk label. */
function fakeQrSvg(seedText){
  let seed = 0; for(const c of seedText) seed = (seed*31 + c.charCodeAt(0)) >>> 0;
  const rnd = () => { seed = (seed*1103515245 + 12345) >>> 0; return seed / 4294967296; };
  const N = 21, cell = 10; let rects = "";
  const finder = (x,y) => `<rect x="${x*cell}" y="${y*cell}" width="${7*cell}" height="${7*cell}" fill="#30251e"/>
    <rect x="${(x+1)*cell}" y="${(y+1)*cell}" width="${5*cell}" height="${5*cell}" fill="#fff"/>
    <rect x="${(x+2)*cell}" y="${(y+2)*cell}" width="${3*cell}" height="${3*cell}" fill="#30251e"/>`;
  for(let y=0;y<N;y++) for(let x=0;x<N;x++){
    const inFinder = (x<8&&y<8)||(x>N-9&&y<8)||(x<8&&y>N-9);
    if(!inFinder && rnd() > 0.52) rects += `<rect x="${x*cell}" y="${y*cell}" width="${cell}" height="${cell}" fill="#30251e"/>`;
  }
  return `<svg viewBox="0 0 ${N*cell} ${N*cell}" class="qr-svg" role="img" aria-label="Kode QRIS contoh (mock)">
    <rect width="${N*cell}" height="${N*cell}" fill="#fff"/>${rects}
    ${finder(0,0)}${finder(N-7,0)}${finder(0,N-7)}</svg>`;
}
function vaNumber(methodId){
  const prefix = {"va-bca":"8808","va-bri":"88810","va-mandiri":"89508"}[methodId] || "8808";
  const digits = (draft.customerPhone || "081234567890").replace(/\D/g,"");
  return prefix + digits.slice(-10).padStart(10,"0");
}
function viewPembayaran(id){
  if(!requireAuth("#/pembayaran/"+(id||draft.shopId))) return;
  const s = shopById(id); draft.shopId = s.id;
  const selDate = dateOptions()[draft.dateIdx];
  const table = TABLES[draft.area].find(t=>t[0]===draft.table) || TABLES.dalam[2];
  const v = viewOf(table[0]);
  const t = calcTotals(draft.order);
  const method = payById(draft.paymentMethod);
  const groups = [...new Set(PAY_METHODS.map(m=>m.group))];
  let detail = "";
  if(method.id === "qris"){
    detail = `<div class="pay-detail">
      <h4>▦ Pindai QRIS untuk membayar ${rupiah(t.total)}</h4>
      ${fakeQrSvg(s.id + table[0] + t.total)}
      <p class="muted small">Kode QR contoh (mock) untuk preview — bukan QRIS sungguhan.<br>
      Di aplikasi asli, pindai dengan m-banking / e-wallet, lalu konfirmasi di bawah. Berlaku 15 menit.</p></div>`;
  } else if(["gopay","ovo","dana"].includes(method.id)){
    detail = `<div class="pay-detail">
      <h4>${method.icon} Bayar dengan ${esc(method.name)}</h4>
      <div class="field"><label for="payPhone">Nomor ponsel terdaftar di ${esc(method.name)}</label>
        <input id="payPhone" inputmode="tel" placeholder="08xx xxxx xxxx" value="${esc(draft.payPhone || draft.customerPhone)}"></div>
      <p class="muted small">Kamu akan menerima notifikasi persetujuan di aplikasi ${esc(method.name)} (simulasi untuk preview).</p></div>`;
  } else if(method.id.startsWith("va-")){
    const va = vaNumber(method.id);
    detail = `<div class="pay-detail">
      <h4>🏦 ${esc(method.name)}</h4>
      <p class="muted small" style="margin-bottom:6px">Nomor Virtual Account (contoh/mock):</p>
      <div class="va-row"><code class="va-num">${va}</code>
        <button class="btn btn-ghost btn-sm" type="button" id="copyVaBtn">Salin</button></div>
      <ol class="muted small pay-steps">
        <li>Buka aplikasi bank / ATM, pilih menu transfer ke Virtual Account.</li>
        <li>Masukkan nomor VA di atas, periksa nama penerima “CoffeeSpace” dan nominal ${rupiah(t.total)}.</li>
        <li>Selesaikan transfer, lalu tekan tombol konfirmasi di bawah.</li>
      </ol></div>`;
  } else if(method.id === "kartu"){
    detail = `<div class="pay-detail">
      <h4>💳 Kartu Debit / Kredit</h4>
      <div class="notice" style="margin-bottom:14px">⚠️ <span>Demo saja — <strong>jangan masukkan nomor kartu asli</strong>.
        Gunakan nomor uji <code>4242 4242 4242 4242</code>. Nomor kartu tidak disimpan.</span></div>
      <div class="field"><label for="cardNum">Nomor kartu</label>
        <input id="cardNum" inputmode="numeric" autocomplete="off" placeholder="4242 4242 4242 4242" maxlength="19"></div>
      <div class="two-col">
        <div class="field"><label for="cardExp">Berlaku s.d. (MM/YY)</label>
          <input id="cardExp" inputmode="numeric" autocomplete="off" placeholder="12/28" maxlength="5"></div>
        <div class="field"><label for="cardCvv">CVV</label>
          <input id="cardCvv" type="password" inputmode="numeric" autocomplete="off" placeholder="•••" maxlength="4"></div>
      </div></div>`;
  } else {
    detail = `<div class="pay-detail">
      <h4>🧾 Bayar di tempat</h4>
      <p class="muted">Tidak perlu bayar sekarang. Tunjukkan ID booking di kasir saat tiba,
      lalu bayar <strong>${rupiah(t.total)}</strong> tunai atau QRIS. Deposit meja sudah termasuk di total ini.</p></div>`;
  }
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/konfirmasi/${s.id}">← Metode pembayaran</a>
    ${stepsBar(3)}
    <h1 style="font-size:1.8rem;letter-spacing:-.02em">Metode pembayaran</h1>
    <p class="muted">${esc(s.name)} · Meja ${table[0]} (${esc(v.title)}) · ${fmtShort(selDate)} · ${draft.time}–${endTime(draft.time,draft.duration)} · ${draft.guests} orang</p>
    <div class="panel" style="margin:16px 0">
      <h3 style="margin-bottom:6px">Ringkasan pembayaran</h3>
      ${itemsListHtml(t.items)}
      ${draft.orderNote ? `<p class="muted small" style="margin:6px 0">Catatan: ${esc(draft.orderNote)}</p>` : ""}
      ${totalsRows(t,true)}
    </div>
    <h3 style="margin:20px 0 4px">Pilih cara bayar</h3>
    ${groups.map(g=>`
      <p class="pay-group">${esc(g)}</p>
      <div class="pay-options">${PAY_METHODS.filter(m=>m.group===g).map(m=>`
        <button type="button" class="pay-option${draft.paymentMethod===m.id?" active":""}" data-pay="${m.id}"
          aria-pressed="${draft.paymentMethod===m.id}">
          <span class="pay-icon" aria-hidden="true">${m.icon}</span>
          <span style="flex:1"><strong>${esc(m.name)}</strong><span class="muted small" style="display:block">${esc(m.desc)}</span></span>
          <span class="pay-radio" aria-hidden="true">${draft.paymentMethod===m.id?"●":"○"}</span>
        </button>`).join("")}</div>`).join("")}
    ${detail}
    <div class="error" id="payError" style="margin-top:14px"></div>
    <button class="btn btn-primary btn-block" type="button" id="payNowBtn" style="margin-top:16px">
      ${method.id==="ditempat" ? `Konfirmasi Booking · Bayar di Tempat ${rupiah(t.total)}` : `Bayar Sekarang · ${rupiah(t.total)}`}
    </button>
    <p class="muted small" style="text-align:center">🔒 Preview lokal (mock) — tidak ada uang sungguhan yang berpindah.</p>
  </div>`;
  app.querySelectorAll("[data-pay]").forEach(b=>b.addEventListener("click",()=>{
    const ph = $("#payPhone"); if(ph) draft.payPhone = ph.value.trim();
    draft.paymentMethod = b.dataset.pay; viewPembayaran(id);
  }));
  const copyBtn = $("#copyVaBtn");
  if(copyBtn) copyBtn.addEventListener("click", async () => {
    try{ await navigator.clipboard.writeText(vaNumber(method.id)); toast("Nomor VA disalin 📋"); }
    catch(e){ toast("Nomor VA: " + vaNumber(method.id)); }
  });
  const cardNum = $("#cardNum");
  if(cardNum) cardNum.addEventListener("input", e => {
    const d = e.target.value.replace(/\D/g,"").slice(0,16);
    e.target.value = d.replace(/(\d{4})(?=\d)/g,"$1 ");
  });
  const cardExp = $("#cardExp");
  if(cardExp) cardExp.addEventListener("input", e => {
    let d = e.target.value.replace(/\D/g,"").slice(0,4);
    if(d.length > 2) d = d.slice(0,2) + "/" + d.slice(2);
    e.target.value = d;
  });
  $("#payNowBtn").addEventListener("click", () => {
    const err = $("#payError");
    const fail = msg => { err.textContent = msg; err.classList.add("show"); };
    let methodLabel = method.name;
    if(["gopay","ovo","dana"].includes(method.id)){
      const ph = $("#payPhone").value.replace(/[\s-]/g,"");
      draft.payPhone = $("#payPhone").value.trim();
      if(!/^08\d{8,13}$/.test(ph)) return fail(`Masukkan nomor ponsel ${method.name} yang valid, diawali 08 ya.`);
      methodLabel = `${method.name} (${draft.payPhone})`;
    }
    if(method.id === "kartu"){
      const num = $("#cardNum").value.replace(/\D/g,"");
      const exp = $("#cardExp").value, cvv = $("#cardCvv").value;
      if(num.length !== 16) return fail("Nomor kartu uji harus 16 digit, misalnya 4242 4242 4242 4242.");
      if(!/^(0[1-9]|1[0-2])\/\d{2}$/.test(exp)) return fail("Isi masa berlaku kartu dengan format MM/YY, misalnya 12/28.");
      if(!/^\d{3,4}$/.test(cvv)) return fail("Isi CVV 3–4 digit di belakang kartu (demo).");
      methodLabel = `Kartu •••• ${num.slice(-4)}`; /* hanya 4 digit terakhir, nomor penuh tidak disimpan */
    }
    if(method.id.startsWith("va-")) methodLabel = `${method.name} ${vaNumber(method.id)}`;
    const btn = $("#payNowBtn");
    btn.disabled = true;
    btn.textContent = method.id==="ditempat" ? "Menyimpan booking…" : "⏳ Memproses pembayaran…";
    setTimeout(() => {
      const suffix = Math.random().toString(36).slice(2,6).toUpperCase();
      const code = "BS-" + String(selDate.getDate()).padStart(2,"0") + String(selDate.getMonth()+1).padStart(2,"0") +
        String(selDate.getFullYear()).slice(2) + "-" + table[0] + "-" + suffix;
      const dateISO = selDate.getFullYear() + "-" + String(selDate.getMonth()+1).padStart(2,"0") +
        "-" + String(selDate.getDate()).padStart(2,"0");
      const booking = { code, shopId:s.id, dateISO,
        time:draft.time, duration:draft.duration, guests:draft.guests, area:draft.area,
        table:table[0], tableNote:table[1], viewTitle:v.title,
        name:draft.customerName || (user ? user.name : ""),
        phone:draft.customerPhone || (user ? (user.phone||"") : ""),
        items:t.items.map(i=>({id:i.id,name:i.name,emoji:i.emoji,price:i.price,qty:i.qty,subtotal:i.subtotal})),
        orderNote:draft.orderNote || "",
        deposit:t.deposit, menuSubtotal:t.menuSubtotal, tax:t.tax, total:t.total,
        paymentMethod:methodLabel,
        paymentStatus: method.id==="ditempat" ? "Bayar di tempat" : "Lunas",
        status:"dikonfirmasi", createdAt:Date.now() };
      bookings = [booking, ...bookings.filter(b=>b.code!==code)];
      store.set("bookings", bookings);
      sbSaveBooking(booking);
      draft.order = {}; draft.orderNote = "";
      location.hash = "#/berhasil/" + code;
    }, 1200);
  });
}

function viewBerhasil(code){
  const b = bookings.find(x=>x.code===code) || bookings[0];
  if(!b){ location.hash = "#/beranda"; return; }
  const s = shopById(b.shopId);
  const d = new Date(b.dateISO + "T00:00:00");
  app.innerHTML = `<div class="narrow">
    ${stepsBar(4)}
    <div class="success-hero">
      <div class="success-icon">✓</div>
      <h1 style="font-size:2rem;letter-spacing:-.02em">Mejamu sudah siap!</h1>
      <p class="muted">Tinggal datang, duduk, dan nikmati kopimu.</p>
    </div>
    <div class="ticket"><div class="muted small" style="font-weight:700;letter-spacing:.12em">ID BOOKING</div>
      <div class="code">${esc(b.code)}</div>
      ${b.paymentMethod ? `<p style="margin:8px 0 0">💳 ${esc(b.paymentMethod)} · <strong>${esc(b.paymentStatus||"")}</strong>${b.total!=null?` · ${rupiah(b.total)}`:""}</p>` : ""}
    </div>
    ${bookingCard(b,false)}
    <div class="notice">🎟 <span>Tunjukkan ID booking saat tiba. Kami tunggu hingga 15 menit setelah jam kedatangan (${b.time}), ya.</span></div>
    <div style="display:grid;gap:10px;margin-top:20px">
      <a class="btn btn-primary btn-block" href="#/booking">Lihat booking saya</a>
      <a class="btn btn-ghost btn-block" href="#/beranda">Kembali ke beranda</a>
    </div>
  </div>`;
}

/* Belum masuk: arahkan ke login/daftar, bukan tampilkan akun contoh. */
function viewBelumMasuk(title){
  const benefits = [
    ["🎟","Booking tersimpan","Lihat dan kelola booking mejamu"],
    ["♥","Coffee shop favorit","Simpan tempat kesukaanmu"],
    ["🔔","Notifikasi","Kabar booking langsung ke akunmu"],
  ];
  app.innerHTML = `<div class="narrow profile-page">
    <h1 class="page-title">${esc(title)}</h1>
    <section class="profile-card guest-card">
      <div class="profile-top">
        <div class="avatar profile-avatar">☕</div>
        <div class="profile-id">
          <h2>Halo, penikmat kopi!</h2>
          <p>Masuk untuk melihat ${esc(title.toLowerCase())} dan melanjutkan booking.</p>
        </div>
      </div>
      <div class="guest-actions">
        <a class="btn guest-btn-primary" href="#/masuk">Masuk</a>
        <a class="btn guest-btn-ghost" href="#/daftar">Daftar gratis</a>
      </div>
    </section>

    <h3 class="profile-group-title">Keuntungan punya akun</h3>
    <nav class="profile-menu">
      ${benefits.map(b => `
        <div class="profile-menu-item">
          <span class="pm-icon">${b[0]}</span>
          <span class="pm-text"><strong>${b[1]}</strong><small>${b[2]}</small></span>
        </div>`).join("")}
    </nav>
    <p class="muted small profile-version">Satu akun bisa dipakai di HP dan laptop.</p>
  </div>`;
}
function requireAuth(nextHash){
  if(user) return true;
  store.set("afterLogin", nextHash || location.hash || "#/beranda");
  toast("Masuk atau daftar akun dulu, ya");
  location.hash = "#/masuk";
  return false;
}

function viewBooking(){
  if(!user){ viewBelumMasuk("Booking saya"); return; }
  const upcoming = bookings.filter(b=>b.status!=="dibatalkan");
  const cancelled = bookings.filter(b=>b.status==="dibatalkan");
  app.innerHTML = `<div class="narrow">
    <h1 style="font-size:1.9rem;letter-spacing:-.02em">Booking saya</h1>
    <div class="tabs">
      <span class="chip active">Akan datang (${upcoming.length})</span>
      <span class="chip">Dibatalkan (${cancelled.length})</span>
    </div>
    ${upcoming.length ? `<div class="notice" style="margin-bottom:18px">☕ <span><strong>Besok waktunya ngopi.</strong>
      Ruang favoritmu sudah kami simpan.</span></div>` + upcoming.map(b=>bookingCard(b,true)).join("")
    : `<div class="empty"><h3>Belum ada booking</h3><p>Yuk, amankan mejamu di coffee shop favorit.</p>
       <p><a class="btn btn-primary btn-sm" href="#/beranda">Cari coffee shop</a></p></div>`}
    ${cancelled.length ? `<h3 style="margin:26px 0 12px">Dibatalkan</h3>` + cancelled.map(b=>bookingCard(b,false)).join("") : ""}
  </div>`;
  bindCancel();
}
function bindCancel(){
  app.querySelectorAll("[data-cancel]").forEach(btn=>btn.addEventListener("click",()=>{
    const b = bookings.find(x=>x.code===btn.dataset.cancel);
    if(b && confirm(`Batalkan booking ${b.code} di ${shopById(b.shopId).name}?`)){
      b.status = "dibatalkan"; store.set("bookings", bookings); sbUpdateBookingStatus(b.code, "dibatalkan");
      toast("Booking dibatalkan"); router();
    }
  }));
}

function viewRiwayat(){
  if(!user){ viewBelumMasuk("Riwayat"); return; }
  const mine = bookings.filter(b=>b.status==="dibatalkan" || b.status==="selesai");
  app.innerHTML = `<div class="narrow">
    <h1 style="font-size:1.9rem;letter-spacing:-.02em">Riwayat</h1>
    <p class="muted">Kunjungan dan booking yang sudah lewat.</p>
    ${mine.length
      ? `<div style="margin-top:20px">${mine.map(b=>bookingCard(b,false)).join("")}</div>`
      : `<div class="empty" style="margin-top:20px"><h3>Belum ada riwayat</h3>
         <p>Riwayat kunjungan dan booking yang sudah lewat akan muncul di sini.</p>
         <p><a class="btn btn-primary btn-sm" href="#/beranda">Cari coffee shop</a></p></div>`}
  </div>`;
}

function viewProfil(){
  if(!user){ viewBelumMasuk("Profil saya"); return; }
  const name = user.name;
  const email = user.email;
  const phone = user.phone || "";
  const initials = name.split(" ").map(w=>w[0]).slice(0,2).join("").toUpperCase();
  const active = bookings.filter(b=>b.status!=="dibatalkan").length;
  const visits = bookings.filter(b=>b.status==="selesai").length;
  const unread = unreadNotifCount();
  const menuItem = (href, icon, title, sub, badge) => `
    <a class="profile-menu-item" href="${href}">
      <span class="pm-icon">${icon}</span>
      <span class="pm-text"><strong>${title}</strong><small>${sub}</small></span>
      ${badge ? `<span class="count-badge">${badge}</span>` : ""}
      <span class="pm-chev">›</span>
    </a>`;
  app.innerHTML = `<div class="narrow profile-page">
    <h1 class="page-title">Profil saya</h1>
    <section class="profile-card">
      <div class="profile-top">
        <div class="avatar profile-avatar">${esc(initials)}</div>
        <div class="profile-id">
          <h2>${esc(name)}</h2>
          <p>${esc(email)}</p>
          ${phone ? `<p>${esc(phone)}</p>` : ""}
        </div>
        <a class="profile-edit" href="#/data-pribadi" aria-label="Ubah data pribadi">✎</a>
      </div>
      <div class="profile-stats">
        <a href="#/booking"><strong>${active}</strong><span>Booking aktif</span></a>
        <a href="#/riwayat"><strong>${visits}</strong><span>Kunjungan</span></a>
        <a href="#/favorit"><strong>${favorites.length}</strong><span>Favorit</span></a>
      </div>
    </section>

    <h3 class="profile-group-title">Akun saya</h3>
    <nav class="profile-menu">
      ${menuItem("#/data-pribadi","👤","Data pribadi","Nama, nomor HP, dan kata sandi")}
      ${menuItem("#/favorit","♥","Coffee shop favorit","Tempat yang kamu simpan", favorites.length || "")}
      ${menuItem("#/notifikasi","🔔","Notifikasi","Info booking dan kabar terbaru", unread || "")}
    </nav>

    <h3 class="profile-group-title">Lainnya</h3>
    <nav class="profile-menu">
      ${menuItem("#/bantuan","<span class=\"pm-q\">?</span>","Pusat bantuan","Pertanyaan yang sering ditanyakan")}
      ${menuItem("#/tentang","ℹ","Tentang CoffeeSpace","Kenali aplikasi ini lebih dekat")}
      ${menuItem("#/admin","🧑‍🍳","Admin barista","Lihat booking yang masuk (khusus admin)")}
    </nav>

    <button type="button" id="logoutBtn" class="profile-logout">Keluar dari akun</button>
    <p class="muted small profile-version">CoffeeSpace 1.0 · Ruang untuk kopi dan cerita.</p>
  </div>`;
  $("#logoutBtn").addEventListener("click", async () => {
    if(sb) await sb.auth.signOut();
    user = null; bookings = []; store.set("user", null); store.set("bookings", bookings);
    syncAuth(); toast("Sampai jumpa! 👋"); viewProfil();
  });
}


/* ---------- menu profil: data pribadi, favorit, bantuan, tentang ---------- */
function notifItems(){
  const items = bookings.slice(0,8).map(b => {
    const s = shopById(b.shopId);
    if(b.status === "dibatalkan")
      return { id:"batal-"+b.code, icon:"✖️", title:"Booking dibatalkan",
        text:`Booking ${b.code} di ${s.name} (Meja ${b.table}) sudah dibatalkan.`, href:"#/riwayat" };
    return { id:"booking-"+b.code, icon:"🎟", title:"Booking terkonfirmasi",
      text:`Meja ${b.table} di ${s.name}, ${b.dateISO} pukul ${b.time}. Tunjukkan kode ${b.code} saat tiba.`,
      href:"#/booking" };
  });
  items.push({ id:"selamat-datang", icon:"☕", title:"Selamat datang di CoffeeSpace",
    text:"Temukan coffee shop di Yogyakarta, lihat view mejanya, lalu booking sebelum berangkat.",
    href:"#/beranda" });
  return items;
}
function unreadNotifCount(){
  if(!user) return 0;
  const read = store.get("notifRead", []);
  return notifItems().filter(n => !read.includes(n.id)).length;
}
function viewDataPribadi(){
  if(!user){ viewBelumMasuk("Data pribadi"); return; }
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/profil">← Profil saya</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:20px">Data pribadi</h1>
    <div class="panel">
      <form id="profileForm">
        <div class="error" id="authError"></div>
        <div class="field"><label for="pfName">Nama lengkap</label>
          <input id="pfName" required value="${esc(user.name)}" autocomplete="name"></div>
        <div class="field"><label for="pfEmail">Email</label>
          <input id="pfEmail" type="email" value="${esc(user.email)}" disabled>
          <p class="muted small" style="margin:6px 0 0">Email dipakai untuk masuk dan tidak bisa diganti di sini.</p></div>
        <div class="field"><label for="pfPhone">Nomor HP / WhatsApp</label>
          <input id="pfPhone" type="tel" value="${esc(user.phone || "")}" placeholder="08xxxxxxxxxx" autocomplete="tel"></div>
        <button class="btn btn-primary btn-block" type="submit" id="pfSave">Simpan perubahan</button>
      </form>
    </div>
    <div class="panel" style="margin-top:18px">
      <h2 style="font-size:1.15rem;margin-bottom:6px">Kata sandi</h2>
      <p class="muted" style="margin:0 0 14px">Ganti kata sandi akunmu secara berkala supaya aman.</p>
      <a class="btn btn-ghost btn-block" href="#/ganti-sandi">Ganti kata sandi (verifikasi OTP email)</a>
    </div>
  </div>`;
  $("#profileForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#pfName").value.trim(), phone = $("#pfPhone").value.trim();
    const btn = $("#pfSave"); btn.disabled = true; btn.textContent = "Menyimpan…";
    if(sb){
      const { data, error } = await sb.auth.updateUser({ data:{ name, phone, favorites } });
      if(error){
        const err = $("#authError"); err.textContent = error.message; err.classList.add("show");
        btn.disabled = false; btn.textContent = "Simpan perubahan"; return;
      }
      user = sbUser(data.user);
    } else {
      user = { ...user, name, phone };
    }
    store.set("user", user); syncAuth();
    toast("Data pribadi tersimpan ✅");
    location.hash = "#/profil";
  });
}

function viewGantiSandi(){
  if(!user){ viewBelumMasuk("Ganti kata sandi"); return; }
  const sebagaiAdmin = store.get("isAdmin", null) === user.email;
  app.innerHTML = `<div class="${sebagaiAdmin ? "admin-shell" : "narrow"}"${sebagaiAdmin ? ' style="max-width:640px"' : ""}>
    ${sebagaiAdmin ? `<header class="admin-topbar" style="margin-bottom:18px">
      <div class="admin-logo">🧑‍🍳</div>
      <div><h1>CoffeeSpace Admin</h1><p>Panel barista · ${esc(user.email)}</p></div>
      <a class="admin-exit" href="#/admin-pengaturan">← Pengaturan</a>
    </header>` : `<a class="back" href="#/data-pribadi">← Data pribadi</a>`}
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:8px${sebagaiAdmin ? ";color:#fff" : ""}">Ganti kata sandi</h1>
    <p class="muted" style="margin:0 0 20px">Demi keamanan, kami kirim kode OTP ke email
      <strong>${esc(user.email)}</strong>. Masukkan kode itu untuk membuat kata sandi baru.</p>
    <div class="panel">
      <div class="error" id="authError"></div>
      <div id="otpStep1">
        <button class="btn btn-primary btn-block" type="button" id="sendOtpBtn">Kirim kode OTP ke email</button>
      </div>
      <form id="otpForm" style="display:none">
        <div class="notice" style="margin-bottom:16px">✉️ <span>Kode OTP sudah dikirim ke
          <strong>${esc(user.email)}</strong>. Cek kotak masuk (atau folder spam), kode berlaku sebentar saja.</span></div>
        <div class="field"><label for="otpCode">Kode OTP dari email</label>
          <input id="otpCode" inputmode="numeric" autocomplete="one-time-code" required
            placeholder="6 digit kode" maxlength="10"></div>
        <div class="field"><label for="otpPass">Kata sandi baru</label>
          <div class="pass-wrap"><input id="otpPass" type="password" required minlength="6"
            placeholder="Minimal 6 karakter" autocomplete="new-password"><button type="button" class="pass-eye" data-eye="otpPass" aria-label="Lihat kata sandi">👁</button></div></div>
        <div class="field"><label for="otpPass2">Ulangi kata sandi baru</label>
          <div class="pass-wrap"><input id="otpPass2" type="password" required minlength="6"
            placeholder="Ketik ulang kata sandi baru" autocomplete="new-password"><button type="button" class="pass-eye" data-eye="otpPass2" aria-label="Lihat kata sandi">👁</button></div></div>
        <button class="btn btn-primary btn-block" type="submit" id="otpSaveBtn">Verifikasi &amp; simpan kata sandi baru</button>
        <button class="btn btn-ghost btn-block" type="button" id="resendOtpBtn" style="margin-top:10px">Kirim ulang kode OTP</button>
      </form>
    </div>
  </div>`;
  const showError = msg => {
    const err = $("#authError"); err.textContent = msg; err.classList.add("show");
  };
  async function sendOtp(btn){
    if(!sb){ showError("Database belum tersambung, OTP tidak bisa dikirim."); return false; }
    btn.disabled = true; const label = btn.textContent; btn.textContent = "Mengirim…";
    const { error } = await sb.auth.reauthenticate();
    btn.disabled = false; btn.textContent = label;
    if(error){ showError("Gagal mengirim OTP: " + error.message); return false; }
    return true;
  }
  $("#sendOtpBtn").addEventListener("click", async e => {
    if(await sendOtp(e.currentTarget)){
      $("#otpStep1").style.display = "none";
      $("#otpForm").style.display = "block";
      $("#otpCode").focus();
      toast("Kode OTP terkirim ke email ✉️");
    }
  });
  $("#resendOtpBtn").addEventListener("click", async e => {
    if(await sendOtp(e.currentTarget)) toast("Kode OTP baru terkirim ✉️");
  });
  $("#otpForm").addEventListener("submit", async e => {
    e.preventDefault();
    const code = $("#otpCode").value.trim();
    const pass = $("#otpPass").value, pass2 = $("#otpPass2").value;
    if(pass !== pass2){ showError("Kata sandi baru dan ulangannya tidak sama."); return; }
    const btn = $("#otpSaveBtn"); btn.disabled = true; btn.textContent = "Memverifikasi…";
    const { error } = await sb.auth.updateUser({ password: pass, nonce: code });
    btn.disabled = false; btn.textContent = "Verifikasi & simpan kata sandi baru";
    if(error){
      showError(/nonce|otp|code/i.test(error.message)
        ? "Kode OTP salah atau sudah kedaluwarsa. Minta kode baru lalu coba lagi."
        : error.message);
      return;
    }
    toast("Kata sandi berhasil diganti 🔐");
    location.hash = store.get("isAdmin", null) === user.email ? "#/admin-pengaturan" : "#/data-pribadi";
  });
}

function viewFavorit(){
  if(!user){ viewBelumMasuk("Coffee shop favorit"); return; }
  const list = favorites.map(id => SHOPS.find(s => s.id === id)).filter(Boolean);
  app.innerHTML = `<div class="wrap">
    <a class="back" href="#/profil">← Profil saya</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:6px">Coffee shop favorit</h1>
    <p class="muted" style="margin:0 0 20px">${list.length ? list.length + " coffee shop tersimpan di akunmu." : "Belum ada yang tersimpan."}</p>
    ${list.length
      ? `<div class="grid">${list.map(s => shopCard(s)).join("")}</div>`
      : `<div class="empty"><h3>Belum ada favorit</h3>
           <p>Buka halaman coffee shop lalu ketuk tombol hati ♡ untuk menyimpannya di sini.</p>
           <a class="btn btn-primary" style="margin-top:14px" href="#/pencarian">Cari coffee shop</a></div>`}
  </div>`;
}
function viewBantuan(){
  const faqs = [
    ["Bagaimana cara booking meja?",
     "Pilih coffee shop di Beranda, buka detailnya, ketuk Cek ketersediaan meja, pilih tanggal, jam, dan meja sambil melihat view-nya. Setelah itu kamu bisa sekalian pesan makanan & minuman, lalu lanjut ke konfirmasi dan pembayaran."],
    ["Apakah harus bayar dulu?",
     "Ada deposit booking meja Rp10.000 ditambah pesanan menu dan PB1 10% dari menu. Kamu bisa memilih QRIS, e-wallet, virtual account, kartu, atau bayar di tempat saat tiba."],
    ["Bagaimana cara membatalkan booking?",
     "Buka menu Booking saya, pilih booking yang mau dibatalkan, lalu ketuk Batalkan booking. Booking yang dibatalkan akan pindah ke Riwayat."],
    ["Kenapa akun saya berbeda di HP dan laptop?",
     "Pastikan kamu masuk dengan email dan kata sandi yang sama. Akun dan booking tersimpan di database, jadi seharusnya sama di semua perangkat. Kalau belum masuk, halaman Profil dan Booking saya akan meminta kamu masuk dulu."],
    ["Foto view meja kok masih tanda tanya?",
     "Foto asli dari coffee shop-nya masih menyusul. Untuk sementara view meja ditampilkan sebagai placeholder, tapi keterangan view tiap meja sudah bisa dibaca."],
    ["Lupa kata sandi, bagaimana?",
     "Di halaman Masuk, ketuk Lupa kata sandi, masukkan email akunmu, lalu buka tautan reset yang dikirim ke email itu untuk membuat kata sandi baru."],
  ];
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/profil">← Profil saya</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:20px">Pusat bantuan</h1>
    <div class="stack">${faqs.map(f => `
      <details class="panel" style="padding:17px 20px">
        <summary style="font-weight:700;cursor:pointer">${f[0]}</summary>
        <p class="muted" style="margin:10px 0 0">${f[1]}</p>
      </details>`).join("")}
    </div>
    <div class="panel" style="margin-top:18px;text-align:center">
      <h2 style="font-size:1.15rem;margin-bottom:6px">Masih butuh bantuan?</h2>
      <p class="muted" style="margin:0 0 14px">Kirim pertanyaanmu lewat email, kami balas secepatnya.</p>
      <a class="btn btn-primary btn-block" href="#/chat-cs">💬 Chat dengan Customer Service</a>
      <a class="btn btn-ghost btn-block" style="margin-top:10px" href="mailto:halo@coffeespace.id?subject=Bantuan%20CoffeeSpace">✉️ Email ke halo@coffeespace.id</a>
    </div>
  </div>`;
}

/* ---------- chat customer service ---------- */
function csReply(text){
  const t = text.toLowerCase();
  if(/(halo|hai|hello|permisi|selamat)/.test(t))
    return "Halo! 👋 Saya CS CoffeeSpace. Ada yang bisa saya bantu? Misalnya cara booking, pembayaran, atau membatalkan booking.";
  if(/(booking|pesan meja|reservasi)/.test(t))
    return "Untuk booking: pilih coffee shop di Beranda → buka detailnya → Cek ketersediaan meja → pilih tanggal, jam, dan meja sambil melihat view-nya → pesan menu (boleh dilewati) → konfirmasi → pembayaran. Kode booking akan muncul setelah berhasil. 🎟";
  if(/(bayar|pembayaran|qris|e-?wallet|transfer|virtual account|va\b)/.test(t))
    return "Pembayaran bisa pakai QRIS, GoPay/OVO/DANA, Virtual Account BCA/BRI/Mandiri, kartu debit/kredit, atau bayar di tempat. Totalnya = deposit meja Rp10.000 + pesanan menu + PB1 10% dari menu.";
  if(/(batal|cancel)/.test(t))
    return "Untuk membatalkan: buka menu Booking saya → pilih booking-nya → ketuk Batalkan booking. Booking yang dibatalkan akan pindah ke Riwayat.";
  if(/(refund|uang kembali|deposit)/.test(t))
    return "Soal pengembalian deposit: kalau booking dibatalkan sebelum jam kedatangan, deposit akan diproses kembali sesuai metode pembayaran yang dipakai. Untuk kasus khusus, kirim email ke halo@coffeespace.id dengan kode booking kamu ya.";
  if(/(kata sandi|password|lupa|otp)/.test(t))
    return "Lupa kata sandi? Di halaman Masuk ketuk Lupa kata sandi, kami kirim tautan reset ke email. Kalau mau ganti kata sandi saat sudah masuk: Profil → Data pribadi → Ganti kata sandi, nanti ada verifikasi kode OTP ke email. 🔐";
  if(/(akun|daftar|masuk|login|register)/.test(t))
    return "Satu akun bisa dipakai di HP dan laptop, asal masuk dengan email dan kata sandi yang sama. Akun dan booking tersimpan di database, jadi datanya sama di semua perangkat.";
  if(/(view|foto|meja)/.test(t))
    return "Setiap meja punya keterangan view-nya, misalnya view jendela & jalanan atau view taman. Foto asli view-nya masih menyusul dari coffee shop, jadi sementara tampil sebagai tanda tanya.";
  if(/(lokasi|alamat|di mana|dimana|jarak|peta)/.test(t))
    return "Coffee shop kami ada di area Bantul dan Yogyakarta. Buka detail coffee shop lalu ketuk Peta lokasi untuk melihat petunjuk arahnya di Google Maps. 📍";
  if(/(jam|buka|tutup)/.test(t))
    return "Jam buka tiap coffee shop berbeda, umumnya 08.00–22.00. Jam pastinya bisa dilihat di halaman detail masing-masing coffee shop.";
  if(/(menu|makan|minum|kopi)/.test(t))
    return "Menu bisa dipesan sekalian saat booking, di langkah Pesan Menu setelah memilih meja. Ada kategori Kopi, Non-Kopi, Makanan, dan Camilan & Dessert. Boleh juga dilewati dan pesan langsung di tempat.";
  if(/(terima kasih|makasih|thanks)/.test(t))
    return "Sama-sama! 😊 Senang bisa membantu. Selamat ngopi!";
  return "Terima kasih pertanyaannya. Untuk hal itu, tim kami bisa membantu lebih lanjut lewat email halo@coffeespace.id. Atau coba tanyakan soal booking, pembayaran, pembatalan, akun, atau lokasi ya.";
}
function viewChatCS(){
  let msgs = store.get("csChat", []);
  if(!msgs.length) msgs = [{ from:"cs", text:"Halo! 👋 Saya CS CoffeeSpace. Ada yang bisa saya bantu hari ini?" }];
  const quick = ["Cara booking meja","Metode pembayaran","Batalkan booking","Lupa kata sandi"];
  app.innerHTML = `<div class="narrow chat-page">
    <a class="back" href="#/bantuan">← Pusat bantuan</a>
    <div class="chat-head">
      <div class="pm-icon chat-avatar">🎧</div>
      <div class="pm-text"><strong>Customer Service</strong>
        <small><span class="online-dot"></span> Online · biasanya membalas cepat</small></div>
    </div>
    <div class="chat-box" id="chatBox"></div>
    <div class="chat-quick">${quick.map(q=>`<button type="button" class="chip" data-quick="${q}">${q}</button>`).join("")}</div>
    <form class="chat-form" id="chatForm">
      <input id="chatInput" type="text" placeholder="Tulis pesan…" autocomplete="off" maxlength="500">
      <button class="btn btn-primary" type="submit" aria-label="Kirim pesan">Kirim</button>
    </form>
    <p class="muted small" style="text-align:center;margin-top:12px">
      Butuh bantuan manusia? Email ke <a href="mailto:halo@coffeespace.id" style="color:var(--brown);font-weight:600">halo@coffeespace.id</a></p>
  </div>`;
  const box = $("#chatBox");
  const render = () => {
    box.innerHTML = msgs.map(m =>
      `<div class="chat-bubble ${m.from}">${esc(m.text)}</div>`).join("");
    box.scrollTop = box.scrollHeight;
  };
  const save = () => store.set("csChat", msgs.slice(-50));
  const send = text => {
    const clean = text.trim(); if(!clean) return;
    msgs.push({ from:"me", text:clean }); save(); render();
    const typing = document.createElement("div");
    typing.className = "chat-bubble cs typing"; typing.textContent = "CS sedang mengetik…";
    box.appendChild(typing); box.scrollTop = box.scrollHeight;
    /* Coba CS AI di server Vercel (/api/chat). Kalau belum aktif
       (mis. dibuka dari GitHub Pages), pakai balasan otomatis lokal. */
    (async () => {
      let reply = null;
      try {
        const r = await fetch("/api/chat", { method:"POST",
          headers:{ "Content-Type":"application/json" },
          body: JSON.stringify({ messages: msgs.slice(-12) }) });
        if(r.ok){ const d = await r.json(); reply = d.reply || null; }
      } catch(e) { /* offline / bukan Vercel */ }
      msgs.push({ from:"cs", text: reply || csReply(clean) }); save(); render();
    })();
  };
  render();
  $("#chatForm").addEventListener("submit", e => {
    e.preventDefault();
    send($("#chatInput").value); $("#chatInput").value = "";
  });
  app.querySelectorAll("[data-quick]").forEach(b =>
    b.addEventListener("click", () => send(b.dataset.quick)));
}

function viewTentang(){
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/profil">← Profil saya</a>
    <div class="success-hero">
      <div class="success-icon">☕</div>
      <h1 style="font-size:2rem;letter-spacing:-.02em">Tentang CoffeeSpace</h1>
      <p class="muted">Ruang untuk kopi dan cerita.</p>
    </div>
    <div class="panel">
      <p style="margin-top:0">CoffeeSpace membantu kamu menemukan coffee shop di Yogyakarta,
      melihat <strong>view dari meja</strong> sebelum datang, memesan makanan &amp; minuman sekalian,
      dan mengamankan sudut favoritmu lewat booking online.</p>
      <div class="summary-row"><span>Wilayah</span><strong>Bantul &amp; Yogyakarta</strong></div>
      <div class="summary-row"><span>Coffee shop terdaftar</span><strong>${SHOPS.length} tempat</strong></div>
      <div class="summary-row"><span>Versi aplikasi</span><strong>CoffeeSpace 1.0</strong></div>
    </div>
    <div style="display:grid;gap:10px;margin-top:18px">
      <a class="btn btn-primary btn-block" href="#/beranda">Mulai jelajahi coffee shop</a>
      <a class="btn btn-ghost btn-block" href="#/bantuan">Pusat bantuan</a>
    </div>
  </div>`;
}

function viewNotifikasi(){
  if(!user){ viewBelumMasuk("Notifikasi"); return; }
  const read = store.get("notifRead", []);
  const items = notifItems();
  app.innerHTML = `<div class="narrow">
    <a class="back" href="#/profil">← Profil saya</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:20px">Notifikasi</h1>
    <div class="stack">${items.map(n => `
      <a class="notif" href="${n.href}" style="${read.includes(n.id) ? "opacity:.65" : ""}">
        <div class="nicon">${n.icon}</div>
        <div style="flex:1;min-width:0"><strong>${esc(n.title)}</strong>
        ${read.includes(n.id) ? "" : `<span class="badge" style="margin-left:8px">Baru</span>`}
        <p class="muted" style="margin:3px 0">${esc(n.text)}</p></div>
        <span class="muted">›</span></a>`).join("")}
    </div>
  </div>`;
  store.set("notifRead", items.map(n => n.id));
}

/* ---------- halaman admin/barista ---------- */
let adminChannel = null;
async function viewAdmin(){
  if(!user){
    app.innerHTML = `<div class="admin-shell">
      <header class="admin-topbar">
        <div class="admin-logo">🧑‍🍳</div>
        <div><h1>CoffeeSpace Admin</h1><p>Panel barista</p></div>
      </header>
      <div class="empty" style="margin-top:28px">
        <div style="font-size:2.4rem;line-height:1">🔒</div>
        <h3 style="margin-top:12px;color:#fff">Masuk dulu, ya</h3>
        <p>Panel barista hanya bisa dibuka setelah masuk dengan akun admin coffee shop.</p>
        <a class="btn btn-primary" href="#/masuk" style="margin-top:14px">Masuk sebagai admin</a>
      </div>
    </div>`;
    return;
  }
  app.innerHTML = `<div class="admin-shell">
    <header class="admin-topbar">
      <div class="admin-logo">🧑‍🍳</div>
      <div>
        <h1>CoffeeSpace Admin</h1>
        <p>Panel barista${store.get("adminShopId",null) ? " · " + esc(shopById(store.get("adminShopId",null)).name) : ""} · ${esc(user.email)}</p>
      </div>
      <span class="admin-live"><i></i> Live</span>
      <a class="admin-exit" href="#/admin-kelola">🍽 Menu &amp; meja</a>
      <a class="admin-exit" href="#/admin-pengaturan">⚙ Pengaturan</a>
      <button class="admin-exit" id="adminLogout" type="button" style="background:none;cursor:pointer;font:inherit">Keluar akun</button>
    </header>
    <div id="adminStats"></div>
    <div id="adminFilters"></div>
    <div id="adminBody"><div class="empty"><h3>Memuat booking…</h3></div></div>
  </div>`;
  const lo = $("#adminLogout");
  if(lo) lo.addEventListener("click", async () => {
    if(sb) await sb.auth.signOut();
    user = null; store.set("user", null); store.set("isAdmin", null);
    bookings = []; syncAuth(); toast("Sampai jumpa! 👋");
    location.hash = "#/masuk";
  });
  if(!sb){
    $("#adminBody").innerHTML = `<div class="empty"><h3>Database belum tersambung</h3>
      <p>Halaman admin membutuhkan database Supabase.</p></div>`;
    return;
  }
  const { data: adminRows } = await sb.from("admins").select("email").eq("email", user.email);
  if(!adminRows || !adminRows.length){
    $("#adminBody").innerHTML = `<div class="empty">
      <div style="font-size:2.4rem;line-height:1">🔒</div>
      <h3 style="margin-top:12px">Akun ini bukan admin</h3>
      <p>Email <strong>${esc(user.email)}</strong> belum terdaftar sebagai admin/barista.
      Daftarkan email ini di tabel <code>admins</code> Supabase, lalu muat ulang halaman ini.</p></div>`;
    return;
  }
  const statusLabel = { dikonfirmasi:"Dikonfirmasi", disiapkan:"Disiapkan",
    selesai:"Selesai", dibatalkan:"Dibatalkan" };
  async function load(attempt){
    attempt = attempt || 0;
    let data, error;
    try{
      ({ data, error } = await sb.from("bookings").select("*")
        .order("created_at", { ascending:false }).limit(100));
    }catch(e){ error = e; }
    const body = $("#adminBody"); if(!body) return;
    if(error){
      if(attempt < 2){
        body.innerHTML = `<div class="empty"><h3>Memuat booking…</h3><p>Koneksi ke database sempat terputus, mencoba lagi.</p></div>`;
        setTimeout(() => { if(location.hash.startsWith("#/admin")) load(attempt + 1); }, 1500);
        return;
      }
      body.innerHTML = `<div class="empty"><h3>Gagal memuat booking</h3><p>Koneksi ke database bermasalah. Periksa internet lalu muat ulang halaman.</p></div>`;
      return;
    }
    const allRows = (data || []).map(rowToBooking);
    const today = new Date(); const todayISO = today.getFullYear() + "-" +
      String(today.getMonth()+1).padStart(2,"0") + "-" + String(today.getDate()).padStart(2,"0");
    const statsEl = $("#adminStats");
    if(statsEl) statsEl.innerHTML = `<div class="admin-stats">
      <div class="admin-stat"><strong>${allRows.filter(b=>b.dateISO===todayISO && b.status!=="dibatalkan").length}</strong><span>Booking hari ini</span></div>
      <div class="admin-stat"><strong>${allRows.filter(b=>b.status==="dikonfirmasi").length}</strong><span>Menunggu disiapkan</span></div>
      <div class="admin-stat"><strong>${allRows.filter(b=>b.status==="disiapkan").length}</strong><span>Sedang disiapkan</span></div>
      <div class="admin-stat"><strong>${rupiah(allRows.filter(b=>b.status==="selesai").reduce((a,b)=>a+(b.total||0),0))}</strong><span>Penghasilan selesai</span></div>
    </div>`;
    const filtersEl = $("#adminFilters");
    if(filtersEl && !filtersEl.innerHTML){
      const tabs = [["semua","Semua"],["dikonfirmasi","Dikonfirmasi"],["disiapkan","Disiapkan"],
        ["selesai","Selesai"],["dibatalkan","Dibatalkan"]];
      filtersEl.innerHTML = `<div class="admin-filters">${tabs.map(t =>
        `<button type="button" class="admin-filter${t[0]==="semua"?" active":""}" data-admin-filter="${t[0]}">${t[1]}</button>`).join("")}</div>`;
      filtersEl.querySelectorAll("[data-admin-filter]").forEach(btn =>
        btn.addEventListener("click", () => {
          window.__adminFilter = btn.dataset.adminFilter;
          filtersEl.querySelectorAll(".admin-filter").forEach(x =>
            x.classList.toggle("active", x === btn));
          load();
        }));
    }
    const activeFilter = window.__adminFilter || "semua";
    const rows = activeFilter === "semua" ? allRows
      : allRows.filter(b => b.status === activeFilter);
    if(!rows.length){
      body.innerHTML = `<div class="empty"><h3>Belum ada booking masuk</h3>
        <p>Booking baru dari customer akan muncul di sini secara otomatis.</p></div>`;
      return;
    }
    body.innerHTML = rows.map(b => {
      const s = shopById(b.shopId);
      const d = new Date(b.dateISO + "T00:00:00");
      const next = b.status === "dikonfirmasi" ? ["disiapkan","☕ Mulai siapkan"]
        : b.status === "disiapkan" ? ["selesai","✓ Tandai selesai"] : null;
      return `<article class="panel" style="margin-bottom:16px">
        <div class="card-title-row">
          <h3>${esc(b.name || "Customer")} · Meja ${esc(b.table)}</h3>
          <span class="badge${b.status==="dibatalkan"?" full":""}">${statusLabel[b.status] || esc(b.status)}</span>
        </div>
        <p class="muted small" style="margin:4px 0">${esc(b.code)} · ${esc(s.name)}${b.phone ? " · 📱 " + esc(b.phone) : ""}</p>
        <p style="margin:2px 0">🗓 ${fmtLong(d)} &nbsp;·&nbsp; 🕒 ${esc(b.time)}–${endTime(b.time,b.duration)} &nbsp;·&nbsp; 👥 ${b.guests} orang</p>
        <p style="margin:2px 0">👀 ${esc(b.viewTitle || viewOf(b.table).title)}</p>
        ${b.paymentMethod ? `<p style="margin:2px 0">💳 ${esc(b.paymentMethod)} · <strong>${esc(b.paymentStatus||"")}</strong> · Total ${rupiah(b.total||0)}</p>` : ""}
        <div style="margin-top:12px"><strong class="small">🍽 Pesanan</strong>${itemsListHtml(b.items)}
          ${b.orderNote ? `<p class="muted small" style="margin:6px 0">Catatan: ${esc(b.orderNote)}</p>` : ""}</div>
        ${next ? `<button class="btn btn-primary btn-sm" style="margin-top:14px" type="button"
            data-admin-status="${next[0]}" data-code="${esc(b.code)}">${next[1]}</button>` : ""}
      </article>`;
    }).join("");
    body.querySelectorAll("[data-admin-status]").forEach(btn =>
      btn.addEventListener("click", async () => {
        btn.disabled = true;
        const { error } = await sb.from("bookings")
          .update({ status: btn.dataset.adminStatus }).eq("code", btn.dataset.code);
        if(error){ toast("Gagal mengubah status: " + error.message); btn.disabled = false; return; }
        toast("Status booking diperbarui ✅"); load();
      }));
  }
  await load();
  if(adminChannel) sb.removeChannel(adminChannel);
  adminChannel = sb.channel("admin-bookings")
    .on("postgres_changes", { event:"*", schema:"public", table:"bookings" }, () => {
      if(location.hash.startsWith("#/admin")){
        toast("Ada perubahan booking 🔔");
        if(store.get("adminSound", true)){
          try{
            const ctx = new (window.AudioContext || window.webkitAudioContext)();
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.frequency.value = 880; o.connect(g); g.connect(ctx.destination);
            g.gain.setValueAtTime(.15, ctx.currentTime);
            g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + .5);
            o.start(); o.stop(ctx.currentTime + .5);
          }catch(e){}
        }
        load();
      }
    })
    .subscribe();
}


/* Halaman Laporan panel barista: omzet, barang keluar, rincian pembayaran. */
async function viewAdminLaporan(){
  if(!user){ location.hash = "#/admin"; return; }
  const shopId = store.get("adminShopId", null);
  const shop = shopId ? shopById(shopId) : null;
  app.innerHTML = `<div class="admin-shell">
    <header class="admin-topbar">
      <div class="admin-logo">🧑‍🍳</div>
      <div><h1>CoffeeSpace Admin</h1><p>Panel barista${shop ? " · " + esc(shop.name) : ""}</p></div>
      <span class="admin-live"><i></i> Live</span>
    </header>
    <h2 style="color:#fff;margin:22px 0 4px">📊 Laporan</h2>
    <p class="muted" style="margin:0 0 16px">Omzet dan barang yang keluar dari pesanan selesai.</p>
    <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px" id="laporanRange">
      <button type="button" class="admin-filter active" data-range="hari">Hari ini</button>
      <button type="button" class="admin-filter" data-range="kemarin">Kemarin</button>
      <button type="button" class="admin-filter" data-range="7hari">7 hari</button>
      <button type="button" class="admin-filter" data-range="30hari">30 hari</button>
      <input type="date" id="laporanDate" style="background:#2a211a;color:#f3ece3;border:1px solid #4a3a2d;border-radius:999px;padding:8px 14px;font:inherit">
    </div>
    <div id="laporanBody"><div class="empty"><h3>Memuat laporan…</h3></div></div>
  </div>`;
  const { data, error } = await sb.from("bookings").select("*").order("created_at",{ascending:false});
  const body = $("#laporanBody");
  if(error){ body.innerHTML = `<div class="empty"><h3>Gagal memuat laporan</h3><p>${esc(error.message)}</p></div>`; return; }
  const rows = (data || []).map(rowToBooking).filter(b => b.status === "selesai");
  function iso(d){ return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); }
  function render(range, picked){
    const now = new Date(); let from, to = iso(now), label = "Hari ini";
    if(range === "kemarin"){ const y = new Date(now); y.setDate(y.getDate()-1); from = to = iso(y); label = "Kemarin"; }
    else if(range === "7hari"){ const y = new Date(now); y.setDate(y.getDate()-6); from = iso(y); label = "7 hari terakhir"; }
    else if(range === "30hari"){ const y = new Date(now); y.setDate(y.getDate()-29); from = iso(y); label = "30 hari terakhir"; }
    else if(range === "tanggal"){ from = to = picked; label = fmtLong(new Date(picked+"T00:00:00")); }
    else from = to;
    const sel = rows.filter(b => b.dateISO >= from && b.dateISO <= to);
    const omzet = sel.reduce((a,b)=>a+(b.total||0),0);
    const items = {};
    sel.forEach(b => (b.items||[]).forEach(it => {
      const name = it.name || it.nama || "Menu";
      const qty = it.qty || it.jumlah || 1;
      const price = it.price || it.harga || 0;
      if(!items[name]) items[name] = {qty:0,total:0};
      items[name].qty += qty; items[name].total += qty*price;
    }));
    const itemRows = Object.entries(items).sort((a,b)=>b[1].qty-a[1].qty);
    const pays = {};
    sel.forEach(b => { const m = b.paymentMethod || "Lainnya"; pays[m] = (pays[m]||0) + (b.total||0); });
    body.innerHTML = `
      <div class="admin-stats">
        <div class="admin-stat"><strong>${rupiah(omzet)}</strong><span>Omzet ${esc(label.toLowerCase())}</span></div>
        <div class="admin-stat"><strong>${sel.length}</strong><span>Pesanan selesai</span></div>
        <div class="admin-stat"><strong>${itemRows.reduce((a,x)=>a+x[1].qty,0)}</strong><span>Item terjual</span></div>
        <div class="admin-stat"><strong>${sel.length ? rupiah(Math.round(omzet/sel.length)) : "Rp0"}</strong><span>Rata-rata per pesanan</span></div>
      </div>
      <section class="panel" style="margin-top:16px">
        <h3 style="color:#fff;margin:0 0 6px">🍽 Barang yang keluar</h3>
        ${itemRows.length ? itemRows.map(([name,v]) =>
          `<div class="summary-row"><span>${esc(name)} × ${v.qty}</span><strong>${rupiah(v.total)}</strong></div>`).join("")
          : `<p class="muted">Belum ada menu terjual pada periode ini.</p>`}
      </section>
      <section class="panel" style="margin-top:16px">
        <h3 style="color:#fff;margin:0 0 6px">💳 Rincian pembayaran</h3>
        ${Object.keys(pays).length ? Object.entries(pays).sort((a,b)=>b[1]-a[1]).map(([m,v]) =>
          `<div class="summary-row"><span>${esc(m)}</span><strong>${rupiah(v)}</strong></div>`).join("")
          : `<p class="muted">Belum ada pembayaran pada periode ini.</p>`}
      </section>
      <p class="muted small" style="margin-top:14px">Dihitung dari booking website yang sudah ditandai Selesai, berdasarkan tanggal kedatangan. Penjualan kasir di luar website tidak ikut tercatat.</p>`;
  }
  render("hari");
  $("#laporanRange").querySelectorAll("[data-range]").forEach(btn =>
    btn.addEventListener("click", () => {
      $("#laporanRange").querySelectorAll("[data-range]").forEach(x=>x.classList.toggle("active",x===btn));
      render(btn.dataset.range);
    }));
  $("#laporanDate").addEventListener("change", e => {
    if(!e.target.value) return;
    $("#laporanRange").querySelectorAll("[data-range]").forEach(x=>x.classList.remove("active"));
    render("tanggal", e.target.value);
  });
}

async function viewAdminPengaturan(){
  if(!user){ location.hash = "#/admin"; return; }
  app.innerHTML = `<div class="admin-shell">
    <header class="admin-topbar">
      <div class="admin-logo">🧑‍🍳</div>
      <div><h1>CoffeeSpace Admin</h1><p>Panel barista · ${esc(user.email)}</p></div>
      <span class="admin-live"><i></i> Live</span>
      <a class="admin-exit" href="#/admin">← Booking</a>
    </header>
    <h2 style="color:#fff;margin:22px 0 4px">Pengaturan</h2>
    <p class="muted" style="margin:0 0 18px">Atur akun barista dan panel ini.</p>
    <div id="adminSettingsBody" style="display:grid;gap:16px;max-width:640px">
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:14px">👤 Data akun</h3>
        <form id="adminProfileForm">
          <div class="field"><label for="adName" style="color:#e8dccf">Nama</label>
            <input id="adName" value="${esc(user.name||"")}" placeholder="Nama barista"></div>
          <div class="field"><label for="adPhone" style="color:#e8dccf">Nomor ponsel</label>
            <input id="adPhone" inputmode="tel" value="${esc(user.phone||"")}" placeholder="08xx xxxx xxxx"></div>
          <div class="field"><label style="color:#e8dccf">Email</label>
            <input value="${esc(user.email)}" disabled></div>
          <button class="btn btn-primary" type="submit">Simpan perubahan</button>
        </form>
      </section>
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:8px">🔐 Keamanan</h3>
        <p class="muted" style="margin:0 0 14px">Ganti kata sandi memerlukan kode OTP yang dikirim ke email akun ini.</p>
        <a class="btn btn-ghost" href="#/ganti-sandi">Ganti kata sandi</a>
      </section>
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:8px">🔔 Panel barista</h3>
        <label style="display:flex;justify-content:space-between;align-items:center;gap:14px;cursor:pointer">
          <span>Suara notifikasi booking baru
            <small class="muted" style="display:block">Bunyi singkat saat booking masuk</small></span>
          <input type="checkbox" id="adSound" ${store.get("adminSound", true) ? "checked" : ""}
            style="width:22px;height:22px;accent-color:var(--brown)">
        </label>
      </section>
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:8px">🎟 Kode undangan</h3>
        <p class="muted" style="margin:0">Kode undangan admin dikelola pemilik coffee shop di database
          dan tidak ditampilkan di panel ini demi keamanan. Karyawan baru mendaftar sebagai
          Admin coffee shop memakai kode tersebut.</p>
      </section>
      <button class="btn btn-danger" id="adminLogout2" type="button">Keluar dari akun</button>
    </div>
  </div>`;
  $("#adminProfileForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#adName").value.trim(), phone = $("#adPhone").value.trim();
    if(sb){
      const { error } = await sb.auth.updateUser({ data:{ name, phone } });
      if(error){ toast("Gagal menyimpan: " + error.message); return; }
    }
    user.name = name; user.phone = phone; store.set("user", user); syncAuth();
    toast("Data akun tersimpan ✅");
  });
  $("#adSound").addEventListener("change", e => {
    store.set("adminSound", e.target.checked);
    toast(e.target.checked ? "Suara notifikasi menyala 🔔" : "Suara notifikasi mati 🔕");
  });
  $("#adminLogout2").addEventListener("click", async () => {
    if(sb) await sb.auth.signOut();
    user = null; store.set("user", null); store.set("isAdmin", null);
    bookings = []; syncAuth(); toast("Sampai jumpa! 👋");
    location.hash = "#/masuk";
  });
}


async function viewAdminKelola(){
  if(!user){ location.hash = "#/admin"; return; }
  const myShop = store.get("adminShopId", null) || "kohi";
  await loadShopState(myShop);
  const menuRow = m => {
    const habis = shopState.menuOff.includes(m.id);
    return `<div style="display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.08)">
      <span style="font-size:1.3rem">${m.emoji}</span>
      <span style="flex:1;min-width:0"><strong style="color:#fff">${esc(m.name)}</strong>
        <small class="muted" style="display:block">${rupiah(m.price)} · ${habis ? "Habis" : "Tersedia"}</small></span>
      <button type="button" class="btn btn-sm ${habis ? "btn-primary" : "btn-ghost"}"
        data-menu-toggle="${m.id}">${habis ? "Tandai ada" : "Tandai habis"}</button>
    </div>`;
  };
  const tableRow = ([name,note,seats]) => {
    const terisi = shopState.tableOccupied.includes(name);
    return `<div style="display:flex;align-items:center;gap:12px;padding:11px 0;border-bottom:1px solid rgba(255,255,255,.08)">
      <span style="width:44px;height:44px;border-radius:13px;display:grid;place-items:center;font-weight:800;
        background:${terisi ? "rgba(200,120,100,.25)" : "rgba(140,190,150,.22)"};color:#fff">${name}</span>
      <span style="flex:1;min-width:0"><strong style="color:#fff">Meja ${name}</strong>
        <small class="muted" style="display:block">${esc(note)} · ${seats} kursi · ${terisi ? "Ada orangnya" : "Kosong"}</small></span>
      <button type="button" class="btn btn-sm ${terisi ? "btn-primary" : "btn-ghost"}"
        data-table-toggle="${name}">${terisi ? "Tandai kosong" : "Tandai terisi"}</button>
    </div>`;
  };
  app.innerHTML = `<div class="admin-shell">
    <header class="admin-topbar">
      <div class="admin-logo">🧑‍🍳</div>
      <div><h1>CoffeeSpace Admin</h1><p>Panel barista · ${esc(user.email)}</p></div>
      <span class="admin-live"><i></i> Live</span>
      <a class="admin-exit" href="#/admin">← Booking</a>
    </header>
    <h2 style="color:#fff;margin:22px 0 4px">Kelola menu &amp; meja</h2>
    <p class="muted" style="margin:0 0 18px">${esc(shopById(myShop).name)} — tandai menu yang habis dan meja yang sedang ada orangnya.
      Perubahan langsung terlihat customer saat memilih menu dan meja.</p>
    <div style="display:grid;gap:16px;max-width:720px">
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:6px">🍽 Ketersediaan menu</h3>
        ${MENU_CATS.map(([cat,label]) => `
          <p class="muted small" style="margin:14px 0 2px;font-weight:700">${label}</p>
          ${MENU.filter(m=>m.cat===cat).map(menuRow).join("")}`).join("")}
      </section>
      <section class="panel">
        <h3 style="color:#fff;margin-bottom:6px">🪑 Keadaan meja</h3>
        <p class="muted small" style="margin:14px 0 2px;font-weight:700">Dalam ruang</p>
        ${TABLES.dalam.map(tableRow).join("")}
        <p class="muted small" style="margin:14px 0 2px;font-weight:700">Luar ruang</p>
        ${TABLES.luar.map(tableRow).join("")}
      </section>
    </div>
  </div>`;
  app.querySelectorAll("[data-menu-toggle]").forEach(b =>
    b.addEventListener("click", async () => {
      const id = b.dataset.menuToggle;
      shopState.menuOff = shopState.menuOff.includes(id)
        ? shopState.menuOff.filter(x=>x!==id) : [...shopState.menuOff, id];
      if(await saveShopState()){ toast("Status menu diperbarui ✅"); viewAdminKelola(); }
    }));
  app.querySelectorAll("[data-table-toggle]").forEach(b =>
    b.addEventListener("click", async () => {
      const name = b.dataset.tableToggle;
      shopState.tableOccupied = shopState.tableOccupied.includes(name)
        ? shopState.tableOccupied.filter(x=>x!==name) : [...shopState.tableOccupied, name];
      if(await saveShopState()){ toast("Keadaan meja diperbarui ✅"); viewAdminKelola(); }
    }));
}

function viewPeta(id){
  const s = shopById(id || "kohi");
  app.innerHTML = `<div class="wrap">
    <a class="back" href="#/detail/${s.id}">← Peta lokasi</a>
    <h1 style="font-size:1.9rem;letter-spacing:-.02em;margin-bottom:18px">Peta lokasi</h1>
    <div class="detail-grid">
      <div class="mapbox" role="img" aria-label="Peta bergaya ilustrasi menuju ${esc(s.name)}">
      <svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg" font-family="Inter,sans-serif">
        <rect width="640" height="480" fill="#f3efe4"/>
        <rect x="0" y="330" width="640" height="150" fill="#e9efe0"/>
        <rect x="430" y="0" width="210" height="180" fill="#e9efe0"/>
        <path d="M0 300 C160 270 300 320 640 240 L640 300 C340 370 150 340 0 370 Z" fill="#dfe9e4"/>
        <g stroke="#fff" stroke-width="26" stroke-linecap="round">
          <path d="M60 480 L240 120 L330 0" fill="none"/>
          <path d="M0 180 L640 150" fill="none"/>
          <path d="M330 480 L420 180 L470 0" fill="none"/>
          <path d="M0 400 L640 360" fill="none"/>
        </g>
        <g stroke="#e3dccf" stroke-width="2"><path d="M60 480 L240 120 L330 0" fill="none"/><path d="M0 180 L640 150" fill="none"/></g>
        <path d="M120 420 C220 340 250 280 330 230 C390 192 430 180 470 150" fill="none" stroke="#63432f" stroke-width="5" stroke-dasharray="10 8" stroke-linecap="round"/>
        <g font-size="15" fill="#84786e" font-weight="600">
          <text x="70" y="160">${esc(s.shortAddress)}</text>
          <text x="430" y="90" transform="rotate(78 430 90)">${esc(s.area)}, Yogyakarta</text>
          <text x="180" y="440">DI Yogyakarta</text>
          <text x="480" y="300">${esc(s.area)}</text>
        </g>
        <circle cx="120" cy="420" r="12" fill="#4b6853" stroke="#fff" stroke-width="4"/>
        <text x="92" y="452" font-size="14" font-weight="700" fill="#30251e">Lokasimu</text>
        <g><rect x="330" y="196" rx="10" width="150" height="34" fill="#30251e"/>
           <text x="346" y="218" font-size="14" font-weight="700" fill="#fff">📍 ${esc(s.area)}</text></g>
        <g transform="translate(470,150)">
          <path d="M0 0 C-20 -26 -20 -52 0 -52 C20 -52 20 -26 0 0Z" fill="#63432f"/>
          <circle cx="0" cy="-34" r="11" fill="#fff"/><text x="-7" y="-28" font-size="14">☕</text>
        </g>
        <text x="430" y="120" font-size="15" font-weight="800" fill="#30251e">${esc(s.name.split(" ")[0])}</text>
      </svg></div>
      <aside class="panel">
        <div class="card-title-row"><h2 style="font-size:1.3rem">${esc(s.name)}</h2><span class="badge">Buka</span></div>
        <p class="muted">${esc(s.address)}</p>
        <div class="summary-row"><span>Jarak</span><strong>${String(s.dist).replace(".",",")} km</strong></div>
        <div class="summary-row"><span>Perjalanan</span><strong>± 5 menit perjalanan</strong></div>
        <div class="summary-row"><span>Jam buka</span><strong>Buka setiap hari · ${s.open}</strong></div>
        <a class="btn btn-primary btn-block" style="margin-top:18px" target="_blank" rel="noopener"
           href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(s.name+" "+s.address)}">🧭 Buka petunjuk arah</a>
        <a class="btn btn-ghost btn-block" style="margin-top:10px" href="#/ketersediaan/${s.id}">Cek ketersediaan meja</a>
        <p class="muted small">Peta ilustrasi area ${esc(s.area)}, Yogyakarta; petunjuk arah membuka Google Maps.</p>
      </aside>
    </div>
  </div>`;
}

/* ---------- auth (mock, localStorage) ---------- */

function authShell(title, sub, inner){
  return `<div class="wrap" style="padding-top:10px">
    <div class="auth-shell">
      <div class="auth-photo">
        <img src="${SHOPS[0].img}" alt="Suasana coffee shop CoffeeSpace">
        <div class="auth-photo-text">
          <div class="brand"><span class="brand-mark">☕</span><span>Coffee<strong>Space</strong></span></div>
          <h2>Sudut kopi favoritmu<br>sudah menunggu.</h2>
          <p>Booking meja, lihat view-nya, dan pesan menu<br>sebelum berangkat.</p>
        </div>
      </div>
      <div class="auth-form">
        <h1>${title}</h1>
        <p class="auth-sub">${sub}</p>
        ${inner}
      </div>
    </div>
  </div>`;
}

function viewMasuk(){
  app.innerHTML = authShell("Selamat datang kembali",
    "Masuk untuk melihat booking dan coffee shop favoritmu.", `
    <form id="loginForm">
      <div class="error" id="authError"></div>
      <div class="field"><label for="liEmail">Email</label>
        <input id="liEmail" type="email" required placeholder="nama@email.com" autocomplete="email"></div>
      <div class="field"><label for="liPass">Kata sandi</label>
        <div class="pass-wrap"><input id="liPass" type="password" required placeholder="••••••••" autocomplete="current-password"><button type="button" class="pass-eye" data-eye="liPass" aria-label="Lihat kata sandi">👁</button></div></div>
      <div style="text-align:right;margin:-6px 0 14px"><a href="#/reset" style="color:var(--brown);font-weight:600;font-size:.92rem">Lupa kata sandi?</a></div>
      <button class="btn btn-primary btn-block" type="submit">Masuk</button>
    </form>
    <div class="auth-divider">baru di CoffeeSpace?</div>
    <p class="auth-alt">Belum punya akun? <a href="#/daftar">Daftar gratis</a></p>
    <p class="auth-note">${sb ? "Akun tersimpan aman di database — bisa masuk dari perangkat mana pun." : "Mode demo: akun tersimpan lokal di peramban ini saja."}</p>
  `);
  $("#loginForm").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#liEmail").value.trim(), pass = $("#liPass").value;
    if(sb){
      const { data, error } = await sb.auth.signInWithPassword({ email, password:pass });
      if(error){
        const err = $("#authError");
        err.textContent = /invalid login credentials/i.test(error.message)
          ? "Email atau kata sandi salah, atau akunnya belum terdaftar. Coba lagi atau daftar dulu, ya."
          : error.message;
        err.classList.add("show"); return;
      }
      user = sbUser(data.user); store.set("user", user);
      await sbLoadBookings(); syncAuth();
      const next = store.get("afterLogin", null); store.set("afterLogin", null);
      if(await isAdminUser()){
        toast(`Halo, ${firstName()}! Selamat bertugas 🧑‍🍳`);
        location.hash = "#/admin"; return;
      }
      toast(`Halo lagi, ${firstName()}! 👋`); location.hash = next || "#/beranda";
      return;
    }
    const saved = store.get("account", null);
    if(saved && saved.email === email && saved.password !== pass){
      const err = $("#authError"); err.textContent = "Kata sandi tidak cocok. Coba lagi, ya."; err.classList.add("show"); return;
    }
    user = saved && saved.email === email
      ? {name:saved.name, email:saved.email, phone:saved.phone}
      : {name: email.split("@")[0].replace(/[._-]+/g," ").replace(/\b\w/g,c=>c.toUpperCase()), email, phone:""};
    store.set("user", user); syncAuth();
    const next = store.get("afterLogin", null); store.set("afterLogin", null);
    toast(`Halo lagi, ${firstName()}! 👋`); location.hash = next || "#/beranda";
  });
}
function viewDaftar(){
  app.innerHTML = authShell("Buat akun baru",
    "Satu akun untuk semua sudut kopi favoritmu.", `
    <form id="regForm">
      <div class="error" id="authError"></div>
      <div class="role-pick" role="radiogroup" aria-label="Daftar sebagai">
        <label><input type="radio" name="rgRole" value="customer" checked>👤 Customer
          <small>Booking meja &amp; pesan menu</small></label>
        <label><input type="radio" name="rgRole" value="admin">🧑‍🍳 Admin coffee shop
          <small>Khusus karyawan, pakai kode undangan</small></label>
      </div>
      <div class="field" id="rgCodeWrap" hidden><label for="rgCode">Kode undangan coffee shop</label>
        <input id="rgCode" placeholder="Kode dari pemilik coffee shop" autocomplete="off">
        <small class="muted">Kode ini hanya diberikan pemilik kepada karyawan coffee shop.</small></div>
      <div class="field"><label for="rgName">Nama lengkap</label>
        <input id="rgName" required placeholder="Nama kamu" autocomplete="name"></div>
      <div class="field"><label for="rgEmail">Email</label>
        <input id="rgEmail" type="email" required placeholder="nama@email.com" autocomplete="email"></div>
      <div class="field"><label for="rgPhone">Nomor ponsel</label>
        <input id="rgPhone" inputmode="tel" placeholder="08xx xxxx xxxx" autocomplete="tel"></div>
      <div class="field"><label for="rgPass">Kata sandi</label>
        <div class="pass-wrap"><input id="rgPass" type="password" required minlength="6" placeholder="Minimal 6 karakter" autocomplete="new-password"><button type="button" class="pass-eye" data-eye="rgPass" aria-label="Lihat kata sandi">👁</button></div></div>
      <button class="btn btn-primary btn-block" type="submit">Daftar akun</button>
    </form>
    <div class="auth-divider">sudah terdaftar?</div>
    <p class="auth-alt">Sudah punya akun? <a href="#/masuk">Masuk</a></p>
  `);
  document.querySelectorAll('input[name="rgRole"]').forEach(r =>
    r.addEventListener("change", () => {
      $("#rgCodeWrap").hidden =
        document.querySelector('input[name="rgRole"]:checked').value !== "admin";
    }));
  $("#regForm").addEventListener("submit", async e => {
    e.preventDefault();
    const account = { name:$("#rgName").value.trim(), email:$("#rgEmail").value.trim(),
      phone:$("#rgPhone").value.trim(), password:$("#rgPass").value };
    const role = document.querySelector('input[name="rgRole"]:checked').value;
    const inviteCode = $("#rgCode").value.trim();
    if(role === "admin" && !inviteCode){
      const err = $("#authError");
      err.textContent = "Masukkan kode undangan dari pemilik coffee shop dulu, ya.";
      err.classList.add("show"); return;
    }
    if(sb){
      const { data, error } = await sb.auth.signUp({ email:account.email, password:account.password,
        options:{ data:{ name:account.name, phone:account.phone },
          emailRedirectTo: window.location.origin + window.location.pathname } });
      if(error){
        const err = $("#authError"); err.textContent = error.message; err.classList.add("show"); return;
      }
      if(role === "admin") store.set("pendingAdminCode", inviteCode);
      if(!data.session){
        toast("Akun dibuat! Cek email kamu untuk konfirmasi, lalu masuk ya ✉️");
        location.hash = "#/masuk"; return;
      }
      user = sbUser(data.user); store.set("user", user); syncAuth();
      if(role === "admin" && await claimPendingAdmin()){
        toast(`Selamat datang, ${firstName()}! Akun admin aktif 🧑‍🍳`);
        location.hash = "#/admin"; return;
      }
      if(role === "admin"){
        const err = $("#authError");
        err.textContent = "Kode undangan tidak cocok. Akunmu dibuat sebagai customer; minta kode yang benar ke pemilik coffee shop.";
        err.classList.add("show");
      }
      const next = store.get("afterLogin", null); store.set("afterLogin", null);
      location.hash = next || "#/daftar-berhasil";
      return;
    }
    store.set("account", account);
    user = {name:account.name, email:account.email, phone:account.phone};
    store.set("user", user); syncAuth();
    const next = store.get("afterLogin", null); store.set("afterLogin", null);
    location.hash = next || "#/daftar-berhasil";
  });
}
function viewDaftarBerhasil(){
  app.innerHTML = `<div class="narrow"><div class="success-hero">
    <div class="success-icon">✓</div>
    <h1 style="font-size:2rem;letter-spacing:-.02em">Pendaftaran berhasil!</h1>
    <p class="muted">Selamat datang di CoffeeSpace${user ? ", "+esc(firstName()) : ""}. Meja pertamamu menunggu.</p>
    <div style="display:grid;gap:10px;margin-top:22px;max-width:420px;margin-left:auto;margin-right:auto">
      <a class="btn btn-primary btn-block" href="#/beranda">Mulai jelajahi coffee shop</a>
      <a class="btn btn-ghost btn-block" href="#/profil">Lihat profil saya</a>
    </div></div></div>`;
}
function viewReset(){
  app.innerHTML = `<div class="auth-card">
    <a class="back" href="#/masuk">← Masuk</a>
    <h1>Reset kata sandi</h1>
    <p class="muted">Masukkan email akunmu, kami kirimkan tautan untuk membuat kata sandi baru.</p>
    <form id="resetForm" style="margin-top:20px">
      <div class="field"><label for="rsEmail">Email</label>
        <input id="rsEmail" type="email" required placeholder="nama@email.com"></div>
      <button class="btn btn-primary btn-block" type="submit">Kirim tautan reset</button>
    </form>
    <div id="resetDone"></div>
  </div>`;
  $("#resetForm").addEventListener("submit", async e => {
    e.preventDefault();
    const email = $("#rsEmail").value.trim();
    if(sb) await sb.auth.resetPasswordForEmail(email,
      { redirectTo: window.location.origin + window.location.pathname });
    $("#resetDone").innerHTML = `<div class="notice" style="margin-top:16px">✉️ <span>
      Kalau email <strong>${esc(email)}</strong> terdaftar, tautan reset sudah dikirim.
      ${sb ? "Buka tautan di email itu untuk membuat kata sandi baru." : "(Mode demo — tidak ada email sungguhan yang dikirim.)"}</span></div>`;
  });
}

function viewResetBaru(){
  app.innerHTML = `<div class="auth-card">
    <h1>Buat kata sandi baru</h1>
    <p class="muted">Masukkan kata sandi baru untuk akunmu.</p>
    <form id="newPassForm" style="margin-top:20px">
      <div class="error" id="authError"></div>
      <div class="field"><label for="npPass">Kata sandi baru</label>
        <div class="pass-wrap"><input id="npPass" type="password" required minlength="6" placeholder="Minimal 6 karakter" autocomplete="new-password"><button type="button" class="pass-eye" data-eye="npPass" aria-label="Lihat kata sandi">👁</button></div></div>
      <button class="btn btn-primary btn-block" type="submit">Simpan kata sandi baru</button>
    </form>
  </div>`;
  $("#newPassForm").addEventListener("submit", async e => {
    e.preventDefault();
    if(!sb){ location.hash = "#/masuk"; return; }
    const { error } = await sb.auth.updateUser({ password: $("#npPass").value });
    if(error){
      const err = $("#authError"); err.textContent = error.message; err.classList.add("show"); return;
    }
    toast("Kata sandi berhasil diganti 🔐");
    location.hash = "#/profil";
  });
}

/* ---------- router ---------- */
function syncAuth(){
  const b = $("#authBtn");
  if(user){ b.textContent = "Halo, " + firstName(); b.href = "#/profil"; }
  else { b.textContent = "Masuk"; b.href = "#/masuk"; }
}
function setNav(route){
  const map = {beranda:"beranda",pencarian:"beranda",filter:"beranda",detail:"beranda",peta:"beranda",
    ketersediaan:"booking","pilih-meja":"booking","pesan-menu":"booking",konfirmasi:"booking",pembayaran:"booking",berhasil:"booking",
    booking:"booking",riwayat:"riwayat",profil:"profil",notifikasi:"profil",masuk:"profil",daftar:"profil"};
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.classList.toggle("active", a.dataset.nav === (map[route] || "beranda")));
}
function router(){
  const parts = (location.hash.replace(/^#\//,"") || "beranda").split("/");
  const route = parts[0], arg = parts[1];
  /* Wajib masuk dulu sebelum membuka beranda dan halaman lainnya.
     Hanya halaman masuk/daftar/reset yang boleh dibuka tanpa akun. */
  const WAJIB_MASUK = !["masuk","daftar","daftar-berhasil","reset","reset-baru"].includes(route);
  /* Tautan dari email (konfirmasi/reset) membawa token di hash — jangan
     dialihkan ke Masuk sebelum Supabase selesai membaca sesinya. */
  const callbackEmail = /access_token=|refresh_token=|type=(signup|recovery|magiclink)/.test(location.hash);
  if(callbackEmail && !user && !authChecked){
    app.innerHTML = `<div class="narrow"><p class="muted" style="text-align:center;padding:48px 0">Memverifikasi akunmu…</p></div>`;
    return;
  }
  if(callbackEmail && user && !/type=recovery/.test(location.hash)){
    location.hash = "#/beranda"; return;
  }
  /* Sudah masuk tapi membuka Masuk/Daftar (mis. setelah klik tautan
     konfirmasi email): langsung ke tujuan semula atau Beranda. */
  if(user && ["masuk","daftar"].includes(route)){
    const next = store.get("afterLogin", null); store.set("afterLogin", null);
    location.hash = (next && next.startsWith("#/") && !/access_token|refresh_token/.test(next)) ? next : "#/beranda";
    return;
  }
  if(WAJIB_MASUK && !user){
    if(route !== "beranda" && !callbackEmail) store.set("afterLogin", location.hash);
    if(location.hash !== "#/masuk"){ location.hash = "#/masuk"; return; }
    viewMasuk(); return;
  }
  /* KHUSUS_BARISTA: akun admin tidak bisa membuka halaman customer. */
  if(user && store.get("isAdmin", null) === user.email &&
     route !== "admin" && route !== "admin-pengaturan" && route !== "admin-kelola" && route !== "admin-laporan" && route !== "ganti-sandi" && route !== "reset-baru"){
    if(location.hash !== "#/admin"){ location.hash = "#/admin"; return; }
  }
  document.body.classList.toggle("admin-mode", route.startsWith("admin") || (route === "ganti-sandi" && user && store.get("isAdmin", null) === user.email));
  setNav(route);
  switch(route){
    case "beranda": viewBeranda(); break;
    case "pencarian": viewPencarian(); break;
    case "filter": viewFilter(); break;
    case "detail": viewDetail(arg); break;
    case "ketersediaan": viewKetersediaan(arg); break;
    case "pilih-meja": viewPilihMeja(arg); break;
    case "pesan-menu": viewPesanMenu(arg); break;
    case "konfirmasi": viewKonfirmasi(arg); break;
    case "pembayaran": viewPembayaran(arg); break;
    case "berhasil": viewBerhasil(arg); break;
    case "booking": viewBooking(); break;
    case "riwayat": viewRiwayat(); break;
    case "profil": viewProfil(); break;
    case "notifikasi": viewNotifikasi(); break;
    case "admin": viewAdmin(); break;
    case "admin-pengaturan": viewAdminPengaturan(); break;
    case "admin-kelola": viewAdminKelola(); break;
    case "admin-laporan": viewAdminLaporan(); break;
    case "data-pribadi": viewDataPribadi(); break;
    case "ganti-sandi": viewGantiSandi(); break;
    case "favorit": viewFavorit(); break;
    case "bantuan": viewBantuan(); break;
    case "chat-cs": viewChatCS(); break;
    case "tentang": viewTentang(); break;
    case "peta": viewPeta(arg); break;
    case "masuk": viewMasuk(); break;
    case "daftar": viewDaftar(); break;
    case "daftar-berhasil": viewDaftarBerhasil(); break;
    case "reset": viewReset(); break;
    case "reset-baru": viewResetBaru(); break;
    default: viewBeranda();
  }
  window.scrollTo({top:0});
}
$("#locationPill").addEventListener("click", () => toast("Lokasi saat ini: Bantul, Yogyakarta 📍"));
document.addEventListener("click", e => {
  const eye = e.target.closest("[data-eye]");
  if(!eye) return;
  const input = document.getElementById(eye.dataset.eye);
  if(!input) return;
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  eye.textContent = show ? "🙈" : "👁";
  eye.setAttribute("aria-label", show ? "Sembunyikan kata sandi" : "Lihat kata sandi");
  input.focus();
});
window.addEventListener("hashchange", router);
syncAuth();
router();
sbInitAuth();
