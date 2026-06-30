# Send Email API

API sederhana untuk mengirim email menggunakan [Resend](https://resend.com), dibangun dengan Next.js (App Router) — siap deploy ke Vercel.

## 1. Setup Lokal

```bash
npm install
```

Buat file `.env.local` (copy dari `.env.example`):

```bash
cp .env.example .env.local
```

Lalu isi `RESEND_API_KEY`:
1. Daftar gratis di https://resend.com
2. Buka menu **API Keys** → buat key baru
3. Copy key tersebut ke `.env.local`

Jalankan lokal:

```bash
npm run dev
```

## 2. Cara Pakai Endpoint

**Endpoint:** `POST /api/send-email`

**Body (JSON):**
```json
{
  "to": "tujuan@email.com",
  "subject": "Halo!",
  "message": "Ini isi pesannya.",
  "name": "Budi (opsional)"
}
```

**Contoh pakai curl:**
```bash
curl -X POST http://localhost:3000/api/send-email \
  -H "Content-Type: application/json" \
  -d '{"to":"tujuan@email.com","subject":"Tes","message":"Halo dari API!"}'
```

**Contoh pakai fetch (di frontend):**
```js
await fetch("/api/send-email", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    to: "tujuan@email.com",
    subject: "Halo!",
    message: "Ini pesan dari form kontak.",
  }),
});
```

## 3. Deploy ke Vercel

1. Push project ini ke GitHub
2. Buka https://vercel.com → Import project dari GitHub
3. Di tab **Environment Variables**, tambahkan:
   - `RESEND_API_KEY` = key dari Resend
   - `EMAIL_FROM` = `onboarding@resend.dev` (untuk testing) atau email domain milikmu yang sudah diverifikasi
4. Klik Deploy

Setelah deploy, endpoint kamu akan tersedia di:
```
https://nama-project-kamu.vercel.app/api/send-email
```

## Catatan Penting

- Domain `onboarding@resend.dev` hanya untuk testing dan hanya bisa kirim ke email yang terdaftar di akun Resend kamu.
- Untuk kirim ke email siapa saja secara produksi, verifikasi domain milikmu sendiri di dashboard Resend (Settings → Domains).
- Jangan commit file `.env.local` ke GitHub — sudah otomatis di-ignore lewat `.gitignore`.
