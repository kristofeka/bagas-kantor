# Mengatur template spreadsheet (Lynk)

Template buatan sendiri diatur di tab **`template-lynk`**, di Google Sheet yang sama dengan produk afiliasi. Menambah template atau mengganti harga tidak perlu deploy ulang. Perubahan tampil paling lambat **5 menit** kemudian.

Harga di website tidak terhubung ke Lynk. Setiap kali harga di Lynk berubah, ubah juga di tab ini.

## Yang tampil di website

- **Beranda (`/#template`)**: baris aktif paling atas jadi template utama. Template kedua tampil sebagai kartu. Kalau ada tiga atau lebih, selain yang utama tampil sebagai baris ringkas (paling banyak tiga) dengan tombol "Lihat semua template".
- **Halaman `/template`**: semua template aktif. Tab kategori muncul mulai dari lima template dengan minimal dua kategori.
- **Kotak hijau di halaman barang**: menampilkan harga terendah dari template aktif.

Kalau tidak ada template aktif, bagian ini otomatis tersembunyi.

## Isi kolom

| Kolom | Wajib | Isi |
|---|---|---|
| `aktif` | Ya | `TRUE` untuk tampil, `FALSE` untuk sembunyi. |
| `nama` | Ya | Nama template. |
| `isi` | Tidak | Isi template, satu poin per baris di dalam sel (Mac: **⌘ Return**, Windows: **Ctrl + Enter**). Format `Judul: penjelasan`. |
| `harga` | Tidak | Angka saja, mis. `14999`, tampil "Rp14.999". |
| `harga_coret` | Tidak | Harga sebelum diskon. Isi hanya kalau Lynk juga menampilkannya. |
| `link` | Ya | Link produk Lynk, diawali `https://`. |
| `gambar` | Tidak | Link gambar `https://…`, atau file di folder `public/template/` repo ini, mis. `/template/planner-karier.webp`. Gambar melebar (sekitar 5:2) paling pas. Hindari gambar yang memuat harga. |
| `kategori` | Tidak | Untuk tab di `/template`, mis. `Karier`. |
| `catatan` | Tidak | Keterangan kecil di bawah tombol, mis. cara menerima filenya. |

Nama kolom di baris pertama harus persis seperti di atas. Urutan kolom boleh diubah.

## Untuk developer

- `lib/template-sheet.ts` membaca tab ini di server. Alamatnya dibentuk dari `AFFILIATE_SHEET_URL` dan nomor tab (`TEMPLATE_GID`), jadi **tidak perlu environment variable baru**. Nama tab boleh diganti, tapi kalau tabnya dihapus dan dibuat ulang, nomornya berubah dan `TEMPLATE_GID` harus disesuaikan.
- Kalau `AFFILIATE_SHEET_URL` bukan link Google Sheet biasa (mis. `data:text/csv,...` di lokal), isi `TEMPLATE_SHEET_URL` dengan link tab `template-lynk` atau URL `data:`.
- Baris yang dilewati dicatat di log dengan awalan `[template]`.
