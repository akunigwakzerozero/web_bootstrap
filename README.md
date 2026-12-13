# Web Download Bootstrap (Siap Deploy ke Vercel)

Website halaman unduhan bergaya Bootstrap (`v5.3.3`) yang berisi paket `.zip` siap unduh dan konfigurasi Vercel (`vercel.json`).

## Struktur Proyek

```text
web-bootstrap/
├── index.html
├── vercel.json
├── assets/
│   ├── css/styles.css
│   └── js/app.js
└── downloads/
    ├── bootstrap-5.3.3-dist.zip
    ├── bootstrap-starter-kit.zip
    └── bootstrap-5.3.3-src.zip
```

## Mengganti dengan File ZIP Bootstrap Anda Sendiri

Jika Anda memiliki file `.zip` Bootstrap kustom:
1. Ganti file `downloads/bootstrap-5.3.3-dist.zip` dengan file `.zip` Anda (pertahankan nama file yang sama, atau sesuaikan link `href` di `index.html`).
2. Ukuran file pada halaman akan terdeteksi otomatis saat dijalankan di server HTTP/HTTPS (termasuk Vercel).

## Cara Deploy ke Vercel (`vercel.app`)

### Opsi 1: Via Vercel CLI
```bash
npx vercel --prod
```

### Opsi 2: Via GitHub + Vercel Dashboard
1. Push folder ini ke repository GitHub.
2. Buka [vercel.com](https://vercel.com), klik **Add New Project**, lalu pilih repository tersebut.
3. Biarkan **Framework Preset** di **Other** dan **Output Directory** kosong (root), lalu klik **Deploy**.
