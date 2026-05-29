# PRD — Project Requirements Document: Findfit

## 1. **Overview**

**Findfit** adalah aplikasi platform sosial berbasis web dan PWA (Progressive Web App) yang dirancang untuk membantu pengguna mencari teman olahraga atau lawan *sparring* berdasarkan kecocokan domisili kota, jenis olahraga, dan jadwal kosong.

Masalah utama yang diselesaikan:

* Seseorang ingin rutin berolahraga namun sering terkendala jadwal *circle* pertemanan aslinya yang tidak sinkron.
* Kesulitan mencari teman dengan minat olahraga spesifik di lokasi atau kota yang sama secara instan.
* Penyelenggara *event* olahraga atau pemilik *venue* kesulitan menjangkau komunitas olahraga lokal secara tertarget.

Tujuan utama aplikasi:

* Mewadahi pertemuan antar pegiat olahraga secara efisien melalui sistem eksplorasi (*Matching*) dan pencarian langsung (*Direct Search*).
* Menyediakan ekosistem *freemium* (Findfit Reguler & Findfit Pro) yang menyeimbangkan *user acquisition* gratis dan monetisasi berkelanjutan.
* Menyediakan ruang komunitas bagi pengguna, serta ruang iklan (B2B) bagi penyelenggara *event*/pemilik *venue* lokal.

## 2. **Requirements**

* **Registrasi & Profiling:** Pengguna wajib membuat akun dengan *Username* unik, serta mengisi data profil esensial (Nama, Kota Domisili, Olahraga yang ditekuni, Jadwal Kosong).
* **Parameter Fisik (Opsional):** Tersedia input Tinggi Badan (TB) dan Berat Badan (BB) yang krusial untuk skenario *sparring* atau mencari *spotter*.
* **Filter Eksplorasi Simpel:** Proses *matching* dilakukan secara manual berdasarkan filter Kota (bisa diubah sesuai lokasi saat itu), Jenis Olahraga, dan Jadwal. Sistem tidak menggunakan radius GPS.
* **Sistem Match (Eksplorasi):**
* Pengguna Reguler: Dibatasi maksimal 3 *match* per bulan (kuota akan berkurang saat mengirim permintaan *match*).
* Pengguna Pro: Kuota *match* tidak terbatas (*unlimited*).


* **Sistem Pertemanan (Direct Search):** Pengguna dapat mencari teman langsung menggunakan *Username* tanpa melalui proses *matching* dan tanpa memotong kuota.
* **Ruang Obrolan (Chat):**
* *Chat Sementara* terbuka otomatis ketika dua pengguna saling *match*.
* Jika cocok, mereka dapat saling "Add Friend". Setelah berteman, percakapan tersimpan di *Daftar Teman* secara permanen.


* **Findfit Pro (Subscription):** Paket berbayar dengan benefit: *unlimited match*, fitur kustomisasi profil eksklusif (seperti *verified badge*), dan hak akses untuk membuat Komunitas.
* **Komunitas:** Pengguna Pro dapat menjadi *Creator*/Admin komunitas. Pengguna Reguler hanya dapat bergabung.
* **Sistem Iklan (B2B):** Terdapat slot *banner* (beranda, halaman *event*) yang disewakan untuk pihak eksternal.
* **Sistem Pembayaran:** Semua transaksi (*Subscription* dan Penyewaan Iklan) wajib menggunakan metode QRIS.

## 3. **Core Features**

* **User Onboarding & Profile Setup**
* Formulir pendaftaran akun (termasuk pembuatan *Username* unik).
* Input preferensi multi-olahraga dan ketersediaan jadwal.


* **Smart Matching Engine (Discovery)**
* Halaman eksplorasi profil *user* lain berdasarkan filter Kota Target, Olahraga, dan Jadwal.
* Tombol "Match" untuk memicu perkenalan (mengonsumsi kuota bagi akun reguler).


* **Direct User Search & Friend System**
* Kolom pencarian spesifik menggunakan *Username*.
* Fitur "Add Friend" untuk membangun daftar koneksi jangka panjang tanpa sistem *matching*.


* **In-App Chat**
* Modul perpesanan *real-time*.
* Memisahkan *tab* antara "Chat Sementara" (hasil *matching*) dan "Daftar Teman".


* **Findfit Pro Subscription Module**
* Tiga pilihan *plan* berlangganan: Bulanan (Rp 24.000), 3 Bulan (Rp 65.000), Tahunan (Rp 265.000).
* Pembuatan kode QRIS dinamis dan verifikasi pembayaran instan.


* **Community Hub**
* Direktori grup/komunitas olahraga lokal.
* Fitur pembuatan komunitas beserta deskripsi dan regulasi (Eksklusif Pro).


* **Ad & Banner Manager (B2B / Admin)**
* Sistem manajemen penempatan *banner* promosi olahraga di *homescreen* dan *event page*.



## 4. **User Flow**

### Flow 1: Matching (Eksplorasi)

1. Pengguna membuka menu "Match" dan mengatur filter (Kota, Olahraga, Jadwal).
2. Sistem menampilkan *feed* kandidat profil yang relevan.
3. Pengguna menekan tombol "Match" pada profil target.
4. Sistem mengecek kuota. Jika tersedia, kuota berkurang dan *request* dikirim.
5. Jika target menerima (*Accept*), **Ruang Chat Sementara** terbuka.
6. Kedua belah pihak berinteraksi. Jika cocok, salah satu dapat mengirimkan permintaan "Add Friend". Jika tidak cocok, interaksi bisa diakhiri tanpa status pertemanan.

### Flow 2: Cari Teman (Direct Search)

1. Pengguna membuka menu "Cari Teman".
2. Pengguna mencari berdasarkan *Username* spesifik.
3. Pengguna menekan tombol "Add Friend" di profil target (tidak memotong kuota *match*).
4. Jika target menerima, keduanya masuk ke daftar teman permanen dan dapat memulai *chat*.

### Flow 3: Upgrade Findfit Pro

1. Pengguna masuk ke halaman profil atau menekan tombol *upgrade* saat kuota habis.
2. Pengguna memilih paket (1/3/12 bulan).
3. Sistem memunculkan kode QRIS.
4. Pengguna melakukan pembayaran melalui aplikasi bank/e-wallet.
5. Sistem memverifikasi *webhook* secara otomatis, mengubah status menjadi "Pro", dan mereset batas kuota menjadi *unlimited*.

## 5. **Architecture**

Aplikasi menggunakan arsitektur *full-stack serverless* untuk mendukung PWA. *Frontend* menangani antarmuka pengguna interaktif, sementara *Backend* memproses logika pencarian, manajemen status pertemanan, fitur *real-time chat*, dan *webhook* pembayaran.

```mermaid
flowchart TD
    A[Pengguna] --> B[Dashboard Utama / Beranda]
    
    B -->|Eksplorasi| C[Fitur Matching]
    C --> D[Filter: Kota, Olahraga, Jadwal]
    D --> E{Cek Kuota Match}
    E -->|Habis| F[Halaman Upgrade Pro]
    E -->|Ada| G[Kirim Request Match]
    G --> H[Ruang Chat Sementara]
    H -->|Cocok| I[Add Friend]
    
    B -->|Pencarian Langsung| J[Cari by Username]
    J --> I
    
    B -->|Komunitas| K[Gabung Komunitas]
    B -->|Upgrade| F
    
    F --> L[Generate QRIS via Payment Gateway]
    L --> M[Verifikasi Otomatis]
    M --> N[Status PRO Aktif]

    O[Advertiser B2B] --> P[Sewa Banner Iklan]
    P --> L
    M --> Q[Banner Tampil di UI Pengguna]

```

## 6. **Database Schema**

Struktur database *relational* level tinggi untuk Findfit MVP.

### `users`

Menyimpan kredensial dan preferensi fisik/lokasi pengguna.

* `id` — uuid, primary key.
* `username` — text, unique, *handle* pencarian pengguna.
* `name` — text, nama lengkap/panggilan.
* `city` — text, kota domisili.
* `height_cm` — integer, nullable.
* `weight_kg` — integer, nullable.
* `is_pro` — boolean, default false.
* `match_quota_left` — integer, default 3.
* `created_at` — datetime.

### `user_sports_schedules`

Menyimpan kombinasi minat olahraga dan jadwal ketersediaan.

* `id` — uuid, primary key.
* `user_id` — uuid, foreign key ke `users`.
* `sport_type` — text (misal: Gym, Futsal, Badminton).
* `available_day` — text (misal: Senin, Weekend).
* `available_time` — text (misal: Pagi, Malam).

### `matches`

Menyimpan riwayat koneksi eksplorasi (sementara).

* `id` — uuid, primary key.
* `requester_id` — uuid, foreign key ke `users`.
* `receiver_id` — uuid, foreign key ke `users`.
* `status` — text (pending, matched, rejected).
* `created_at` — datetime.

### `friendships`

Menyimpan koneksi pertemanan permanen.

* `id` — uuid, primary key.
* `user_id_1` — uuid, foreign key.
* `user_id_2` — uuid, foreign key.
* `status` — text (pending, accepted).
* `created_at` — datetime.

### `subscriptions`

Riwayat transaksi pembayaran Findfit Pro.

* `id` — uuid, primary key.
* `user_id` — uuid, foreign key ke `users`.
* `plan_type` — text (1_month, 3_months, 1_year).
* `amount` — integer, nominal pembayaran.
* `qris_transaction_id` — text.
* `status` — text (pending, success, expired).
* `active_until` — datetime.

### `communities` & `community_members`

Data ekosistem grup olahraga.

* **`communities`**: `id`, `creator_id` (harus Pro), `name`, `city`, `sport_type`, `description`.
* **`community_members`**: `id`, `community_id`, `user_id`, `joined_at`.

### `advertisements`

Data *banner* komersial B2B.

* `id` — uuid, primary key.
* `advertiser_name` — text.
* `banner_image_url` — text.
* `target_url` — text.
* `placement_type` — text (homescreen, event_page).
* `status` — text (active, inactive).

```mermaid
erDiagram
    USERS ||--o{ USER_SPORTS_SCHEDULES : has
    USERS ||--o{ MATCHES : requests
    USERS ||--o{ MATCHES : receives
    USERS ||--o{ FRIENDSHIPS : establishes
    USERS ||--o{ SUBSCRIPTIONS : purchases
    USERS ||--o{ COMMUNITIES : creates
    COMMUNITIES ||--o{ COMMUNITY_MEMBERS : contains
    USERS ||--o{ COMMUNITY_MEMBERS : joins

    USERS {
        uuid id PK
        string username UK
        string name
        string city
        int height_cm
        int weight_kg
        boolean is_pro
        int match_quota_left
    }

    MATCHES {
        uuid id PK
        uuid requester_id FK
        uuid receiver_id FK
        string status
    }

    FRIENDSHIPS {
        uuid id PK
        uuid user_id_1 FK
        uuid user_id_2 FK
        string status
    }

    SUBSCRIPTIONS {
        uuid id PK
        uuid user_id FK
        string plan_type
        int amount
        string status
        datetime active_until
    }

    COMMUNITIES {
        uuid id PK
        uuid creator_id FK
        string name
        string city
        string sport_type
    }

```

## 7. **Tech Stack**

Rekomendasi perangkat lunak dan layanan untuk MVP Findfit:

* **Frontend Framework:** Next.js (Dikonfigurasi sebagai PWA agar ringan di *mobile*).
* **Styling & Komponen UI:** Tailwind CSS dan shadcn/ui.
* **Backend API:** Next.js Route Handlers.
* **Database:** PostgreSQL.
* **ORM:** Drizzle ORM atau Prisma (Untuk *type-safety* dan migrasi yang mudah).
* **Autentikasi:** Better Auth (Mendukung login kredensial atau OAuth Google).
* **Real-time Chat Engine:** Socket.io terpisah, atau fitur Realtime dari layanan *Database-as-a-Service* (seperti Supabase).
* **Payment Gateway:** Midtrans atau Xendit (Untuk *generate* QRIS otomatis dan pemrosesan *Webhook* status *paid*).
