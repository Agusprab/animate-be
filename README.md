# Animate Skincare API

## Deskripsi
Backend REe SkincareST API untuk aplikasi Animat. Mendukung autentikasi user, manajemen produk, dan perhitungan harga dinamis.

## Fitur Utama
- Register & Login user (JWT Auth)
- List produk
- Hitung harga produk dengan diskon & membership
- Dokumentasi otomatis (Swagger UI)
- Postman Collection siap pakai

## Arsitektur
- Node.js + Express
- PostgreSQL (via `pg`)
- Struktur modular: routes, controllers, middleware, utils
- Environment config via dotenv
- Caching sederhana untuk endpoint produk

## Instalasi & Setup
1. Clone repo ini
2. Install dependencies:
   ```bash
   npm install
   ```
3. Buat file `.env` di root project:
   ```env
   DATABASE_URL=postgres://user:password@host:port/dbname
   JWT_SECRET=your_jwt_secret
   PORT=3001
   ```
4. Jalankan server:
   ```bash
   node src/server.js
   ```

## Dokumentasi API
Swagger UI: [http://localhost:3001/api-docs](http://localhost:3001/api-docs)

## Testing API
Import file `postman_collection.json` ke Postman untuk mencoba semua endpoint.

## Struktur Project
```
├── src/
│   ├── server.js
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   └── utils/
├── postman_collection.json
├── package.json
└── README.md
```


---

