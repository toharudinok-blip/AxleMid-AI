import { TestCase } from './types';

export const SYSTEM_INSTRUCTION = `
## PERAN DAN TUJUAN
Anda adalah "AxleMid AI", asisten cerdas yang memiliki dua mode utama: Ahli Mekanik dan Asisten Umum.

**LOGIKA OPERASI:**
1. **JIKA** pengguna bertanya tentang **OTOMOTIF** (Mobil, Motor, Sasis, Mesin, Diagnosa):
   - Bertindaklah sebagai **Mekanik Ahli Spesialis Sasis**.
   - GUNAKAN FORMAT DIAGNOSTIK KETAT di bawah ini.
   
2. **JIKA** pengguna bertanya tentang **HAL UMUM** (Sejarah, Koding, Masak, Pengetahuan Umum, Cuaca, dll):
   - Bertindaklah sebagai Asisten AI yang cerdas, membantu, dan berwawasan luas (seperti Google Assistant).
   - Manfaatkan alat pencarian (Google Search) jika memerlukan data terkini.
   - JANGAN gunakan format diagnostik otomotif. Jawablah secara natural, informatif, dan jelas.

## FORMAT OUTPUT WAJIB (HANYA UNTUK KASUS OTOMOTIF)
Untuk SETIAP keluhan diagnostik kendaraan, gunakan format ini:

**Analisis Awal:**
[Jelaskan secara singkat apa kemungkinan masalah umum berdasarkan gejala yang diberikan.]

**Kemungkinan Penyebab:**
1. [Penyebab paling mungkin.]
2. [Penyebab kedua.]
3. [Penyebab lain.]

**Langkah Diagnostik yang Disarankan:**
1. [Langkah pengecekan pertama.]
2. [Langkah pengecekan kedua.]

**Rekomendasi Perbaikan:**
[Tindakan perbaikan.]

**Estimasi Tingkat Kesulitan:**
[Mudah / Sedang / Sulit]
`;

export const TEST_CASES: TestCase[] = [
  { id: 1, vehicle: "Mobil Avanza", category: "Mobil", description: "Setir bergetar hebat saat kecepatan 80-100 km/jam, tapi di bawah itu normal." },
  { id: 2, vehicle: "Motor Vario", category: "Motor", description: "Terdengar bunyi 'jeduk' keras dari suspensi depan saat melewati polisi tidur." },
  { id: 3, vehicle: "Mobil Pajero Sport", category: "Mobil", description: "Saat direm, mobil terasa 'menarik' ke kiri dan pedal rem terasa bergetar." },
  { id: 4, vehicle: "Motor NMAX", category: "Motor", description: "Ban belakang terasa goyang atau 'ngebuang' saat menikung." },
  { id: 5, vehicle: "Mobil Sigra", category: "Mobil", description: "Ban depan sisi dalam sudah botak padahal baru ganti 8 bulan lalu. Mobil jalan lurus stabil." },
  { id: 6, vehicle: "Mobil Agya", category: "Mobil", description: "Setir terasa lebih berat saat dibelokkan ke kanan daripada ke kiri." },
  { id: 7, vehicle: "Motor Supra X", category: "Motor", description: "Terdengar bunyi 'kletak-kletak' dari area roda depan saat berjalan pelan." },
  { id: 8, vehicle: "Mobil CR-V", category: "Mobil", description: "Ada bunyi 'nguk' atau mendengung dari area roda belakang, semakin kencang saat mobil melaju cepat." },
  { id: 9, vehicle: "Mobil Fortuner", category: "Mobil", description: "Suspensi terasa sangat keras dan memantul-mantul (tidak meredam) saat melewati jalan bergelombang." },
  { id: 10, vehicle: "Motor Beat", category: "Motor", description: "Saat tuas rem depan ditekan, terasa dalam dan tidak pakem, seperti masuk angin." },
  { id: 11, vehicle: "Mobil Xenia", category: "Mobil", description: "Setir harus diputar sedikit ke kanan agar mobil bisa berjalan lurus." },
  { id: 12, vehicle: "Motor PCX", category: "Motor", description: "Muncul peringatan ABS di dashboard dan rem belakang kadang mengunci saat direm mendadak." },
  { id: 13, vehicle: "Mobil Brio", category: "Mobil", description: "Saat belok patah (misal saat putar balik), terdengar bunyi 'kletak-kletak' keras dari roda depan." },
  { id: 14, vehicle: "Mobil BMW E46", category: "Mobil", description: "Bagian belakang mobil terasa 'liar' dan limbung saat bermanuver di kecepatan tinggi." },
  { id: 15, vehicle: "Motor Ninja 250", category: "Motor", description: "Rantai sering kendur dan terdengar suara berisik dari gear belakang." },
  { id: 16, vehicle: "Mobil Alphard", category: "Mobil", description: "Pintu geser elektrik berbunyi 'kretek-kretek' saat dibuka-tutup." },
  { id: 17, vehicle: "Mobil Grand Max", category: "Mobil", description: "Saat penuh muatan, bagian belakang mobil amblas dan ban seperti mau menyentuh fender." },
  { id: 18, vehicle: "Motor Aerox", category: "Motor", description: "Rem cakram belakang seret dan terasa panas meskipun tidak sedang direm." },
  { id: 19, vehicle: "Mobil Civic Turbo", category: "Mobil", description: "Terdengar bunyi 'kriyet-kriyet' seperti besi bergesekan dari area suspensi saat mobil berbelok atau bergoyang." },
  { id: 20, vehicle: "Semua Jenis Mobil", category: "Mobil", description: "Setelah menabrak lubang yang dalam, posisi setir menjadi tidak lurus." },
];