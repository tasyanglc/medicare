# Medicare Dental Clinic - Sistem Penjadwalan Pasien

Medicare Dental Clinic adalah website operasional klinik gigi berbasis **Next.js** dan **Tailwind CSS v4** dengan library komponen **shadcn/ui**. Website ini dirancang khusus untuk mempermudah proses penjadwalan pasien (appointment) secara mandiri.

Website ini dibuat untuk memenuhi tugas mata kuliah dengan mengimplementasikan 5 konsep utama pengembangan frontend.

---

## Core Features
1. **Home / Landing Page**: Halaman penyambutan pasien dengan navigasi header dan footer terintegrasi.
2. **Treatment Options**: Daftar menu perawatan gigi yang ditawarkan oleh klinik (Scaling, Konservasi Gigi, Ortodonti, dll).
3. **Medical Doctors**: Halaman pencarian dan penyaringan data 8 dokter spesialis gigi berdasarkan spesialisasi mereka (Periodontist, Orthodontist, dll).
4. **Appointment Booking**: Formulir pemesanan jadwal konsultasi yang terintegrasi dengan penyimpanan lokal (*browser memory*) agar data tetap tersimpan saat berpindah halaman.
5. **Daftar Booking & Batal**: Daftar janji temu terdaftar yang bisa dicari berdasarkan nama pasien dan dapat dibatalkan sewaktu-waktu.

---

## Concept Implementations

### 1. Mapping Concept (`.map()`)
Digunakan untuk merender list data dinamis dari bentuk array ke elemen HTML:
* **Daftar Dokter**: Memetakan array `filteredDoctors` untuk dirender menjadi kartu profil dokter (`<DoctorCard>`) di halaman `/doctors`.
* **Dropdown Dokter**: Memetakan daftar `DOCTORS` untuk memuat opsi pilihan pada select dropdown form booking di halaman `/appointment`.
* **Daftar Janji Temu**: Memetakan data `filteredAppointments` untuk menampilkan baris data janji temu aktif menggunakan `<AppointmentCard>` di halaman `/appointment`.

### 2. Search & Filtering Feature (Fitur Pencarian & Filter)
Fitur penyaringan data real-time menggunakan fungsi `.filter()` bawaan JavaScript:
* **Pencarian Dokter**: Pengguna dapat mengetikkan nama dokter gigi pada kolom pencarian di `/doctors`.
* **Filter Spesialisasi**: Pengguna dapat menyaring spesialisasi dokter (Periodontist, Orthodontist, Endodontist, dll) menggunakan select dropdown di `/doctors`.
* **Pencarian Janji Temu**: Memudahkan admin/pasien mencari data booking berdasarkan nama pasien di `/appointment`.

### 3. Conditional Rendering (Tampilan Kondisional)
Mengatur tampilan elemen web secara dinamis berdasarkan kondisi state tertentu:
* **Navigasi Halaman**: Layout root memanfaatkan routing Next.js (`Link` & `usePathname`) untuk berpindah antar halaman.
* **Pesan "Tidak Ditemukan"**: Menampilkan pesan peringatan dinamis jika hasil pencarian dokter atau pencarian nama pasien di list booking menghasilkan data kosong.
* **Fallback Gambar**: Kartu dokter secara kondisional memuat gambar asli jika tersedia, atau menampilkan avatar SVG default jika properti gambar diatur ke `#`.

### 4. React Controlled Form (Formulir Terkontrol State)
Mengamankan pengiriman data dengan mengikat *input value* ke state React:
* **Form Booking**: Seluruh input (`patientName`, `doctorId`, `date`, `timeSlot`) di halaman `/appointment` dikendalikan menggunakan state `bookingForm` dan diperbarui melalui satu fungsi penanganan terpusat (`handleFormChange`).

### 5. Reusable Components (Komponen yang Dapat Digunakan Kembali)
Meningkatkan efisiensi kode dengan memisahkan komponen modular:
* **`<FormField />`**: Komponen pembungkus input yang menyatukan label dan struktur form input agar seragam.
* **`<DoctorCard />`**: Komponen kartu profil dokter yang dipanggil berulang di halaman `/doctors`.
* **`<AppointmentCard />`**: Komponen log janji temu yang dipanggil berulang di halaman `/appointment`.
* **Komponen UI Primitive (shadcn/ui)**: Pemanfaatan komponen reusable `<Button>`, `<Input>`, dan `<Card>` yang terinstal di bawah folder `@/components/ui/`.

---

## Persiapan Menjalankan Proyek Secara Lokal

1. **Clone repositori ini**:
   ```bash
   git clone https://github.com/tasyanglc/medicare.git
   cd medicare
   ```

2. **Instal seluruh dependensi**:
   ```bash
   npm install
   ```

3. **Jalankan server pengembangan lokal**:
   ```bash
   npm run dev
   ```
   Buka browser dan akses [http://localhost:3000](http://localhost:3000).

4. **Lakukan Build Produksi (Opsional)**:
   ```bash
   npm run build
   ```

## Menjalankan Proyek Secara Langsung
* Buka browser dan akses link berikut (https://medicare-beta-version.vercel.app/)
