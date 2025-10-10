# ✨ AI Story Generator

AI Story Generator adalah aplikasi web sederhana yang memungkinkan pengguna membuat cerita otomatis menggunakan **Google Gemini API**.  
Aplikasi ini dibangun menggunakan **Vite + React + TypeScript + TailwindCSS**, serta backend **Express.js (Node.js), Typescript**.

---

## 🚀 Fitur Utama

- 🧠 Generate cerita otomatis berdasarkan **judul** dan **tone** (adventure, mystery, comedy, fantasy)
- ✍️ Efek **typewriter** — teks muncul seperti sedang diketik
- ♻️ Tombol **Reset** untuk mengulang dari awal
- ⚙️ Backend terintegrasi dengan **Gemini 2.5 Flash API**
- 🎨 UI modern dengan Tailwind CSS

---

## 🧩 Tech Stack

### Frontend

- [Vite](https://vitejs.dev/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [TailwindCSS](https://tailwindcss.com/)
- [Lucide Icons](https://lucide.dev/)

### Backend

- [Node.js](https://nodejs.org/)
- [Express.js](https://expressjs.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [@google/genai](https://www.npmjs.com/package/@google/genai)
- [dotenv](https://www.npmjs.com/package/dotenv)
- [cors](https://www.npmjs.com/package/cors)

---

## 📁 Struktur Project

```
ai-story-generator/
├── backend/
│   ├── src/
│   │   ├── server.ts
│   │   ├── gemini.ts
│   │   └── prompt.ts
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── index.css
│   │   └── main.tsx
│   ├── public/
│   │   └── react.svg
│   ├── index.html
│   ├── package.json
│   └── tailwind.config.js
│
└── README.md
```

---

## ⚙️ Cara Menjalankan Project

### 1️⃣ Clone Repositori

```bash
git clone https://github.com/mihdan15/test-coding-assignment.git
cd test-coding-assignment
```

---

### 2️⃣ Jalankan Backend

```bash
cd backend
npm install
cp .env.example .env
```

Lalu isi file `.env` seperti berikut:

```
GOOGLE_API_KEY=YOUR_GEMINI_API_KEY
PORT=3001
```

Kemudian jalankan:

```bash
npm run dev
```

Server akan berjalan di:  
➡️ `http://localhost:3001`

---

### 3️⃣ Jalankan Frontend

Buka terminal baru:

```bash
cd frontend
npm install
npm run dev
```

Aplikasi berjalan di:  
➡️ `http://localhost:5173`

---

## 🧠 Parameter Model

Bagian `gemini.ts` menggunakan pengaturan berikut:

```ts
const response = await ai.models.generateContent({
  model: "gemini-2.5-flash",
  contents: [{ role: "user", parts: [{ text: prompt }] }],
  config: {
    temperature: 0.7,
  },
});
```

| Parameter     | Deskripsi                                                                               |
| ------------- | --------------------------------------------------------------------------------------- |
| `model`       | Model AI yang digunakan (misalnya `gemini-2.5-flash`)                                   |
| `temperature` | Menentukan tingkat kreativitas output (0 = deterministik, 1 = kreatif, 2 = sangat acak) |
| `contents`    | Pesan yang dikirim ke model (isi prompt user)                                           |

---

## 📜 Penjelasan Temperature

**Temperature** menentukan tingkat “kreativitas” model AI:

| Nilai   | Efek                                      | Contoh Penggunaan               |
| ------- | ----------------------------------------- | ------------------------------- |
| 0.0–0.3 | Sangat deterministik (hasil selalu mirip) | Analisis data, ringkasan, kode  |
| 0.5–0.9 | Seimbang antara logis & kreatif           | Cerita, artikel, dialog         |
| 1.0–2.0 | Lebih acak & ekspresif                    | Brainstorming ide, puisi, humor |

➡️ Output tetap alami, kreatif, tapi masih relevan dengan topik cerita.

---

## 🖼️ Tampilan UI

| Tampilan             | Deskripsi                                      |
| -------------------- | ---------------------------------------------- |
| 🎨 **Input Section** | Masukkan judul dan tone, lalu tekan _Generate_ |
| ⌨️ **Typing Effect** | Cerita muncul seperti sedang diketik           |
| 🔁 **Reset Button**  | Hapus hasil dan mulai ulang                    |
| 💡 **Quick Start**   | Petunjuk singkat sebelum generate cerita       |

---

## 💡 Tips Developer

- **Ganti favicon:** letakkan ikon baru di folder `frontend/public/` lalu ubah di `index.html`:
  ```html
  <link rel="icon" type="image/png" href="/favicon.png" />
  ```
- **Atur port backend/frontend:** ubah `PORT` di `.env` backend, dan pastikan URL API di frontend (`API_URL`) sesuai.
- **Edit prompt:** ubah di `backend/src/prompt.ts` untuk menyesuaikan gaya tulisan atau bahasa.

---

## ✨ Kredit

Dibuat dengan ❤️ oleh **Mihdan Advani**
