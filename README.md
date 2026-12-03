# PhysiQ by Cikgu Suhaili

Aplikasi latihan STPM Fizik Semester 1 — bank soalan, nota ringkas setiap topik, dan instrumen kajian tindakan (ujian pra/pos).

## Hak cipta

© 2026 Cikgu Suhaili. Hak cipta terpelihara. Lihat `LICENSE`. Kod dan bahan ini tidak boleh disalin, diubah suai atau diedar semula tanpa kebenaran bertulis.

## Penerbitan laman (GitHub Pages)

Laman diterbitkan oleh `.github/workflows/pages.yml` setiap kali ada push ke `main`. Aliran kerja itu menjalankan `tools/build_site.mjs`, yang mengaburkan (minify) semua kod JavaScript dan meninggalkan `Code.gs`, `tools/`, `README.md` serta folder jawapan daripada laman awam. Kod asal yang mudah dibaca kekal dalam repo ini sahaja.

Tetapan sekali sahaja: Settings → Pages → Build and deployment → Source: **GitHub Actions**.

## Setup pangkalan data (sekali sahaja)

Keputusan ujian pra/pos pelajar disegerakkan merentasi peranti melalui Google Sheets (percuma). Lihat arahan penuh dalam `Code.gs`:

1. Buka Google Sheet baharu.
2. Extensions → Apps Script.
3. Salin-tampal kandungan `Code.gs` ke dalam editor.
4. Deploy → New deployment → Web app → Execute as: Me → Who has access: Anyone.
5. Salin URL Web app (berakhir dengan `/exec`).
6. Letakkan URL itu pada baris `GAS_WEBAPP_URL` dalam `index.html` (gantikan `PASTE_WEBAPP_URL_HERE`), commit, dan GitHub Pages akan kemas kini secara automatik.

Sebelum langkah ini selesai, aplikasi tetap berfungsi sepenuhnya (bank soalan, nota, latihan) — hanya dashboard guru yang akan memaparkan data peranti semasa sahaja sehingga backend disambungkan.

## PIN Dashboard Guru

PIN disimpan dalam `index.html` sebagai hash (`TEACHER_PIN_HASH`), bukan teks biasa. Gunakan kata laluan yang panjang: hash itu boleh dilihat oleh sesiapa sahaja kerana repo ini awam.

PIN hanya mengunci paparan dashboard. Data pelajar dilindungi oleh **kunci data guru**:

1. Dalam editor Apps Script, pilih `setupTeacherKey` dan klik Run. Salin kunci daripada Execution log.
2. Deploy -> Manage deployments -> ikon pensel -> New version -> Deploy.
3. Buka Teacher Dashboard dan masukkan kunci itu sekali bagi setiap peranti guru. Butang **Data key** boleh digunakan untuk menukarnya.

Pelajar hanya boleh menghantar keputusan mereka sendiri dan tidak boleh memuat turun keputusan orang lain.

## Jawapan dan nota edisi guru

PDF soalan dan jawapan, skema kertas ulang kaji dan nota edisi guru disimpan dalam Google Drive guru (folder "STPM Physics Past Year Papers - Answers"), dan **tidak** disimpan dalam repo awam ini. Alat dalam `tools/` masih menghasilkan fail itu ke dalam `downloads/qa/` dan `downloads/teacher/` secara tempatan; kedua-dua folder itu ada dalam `.gitignore`. Muat naik fail baru ke Drive, jangan commit.

Jangan letak nama atau markah pelajar dalam mana-mana fail repo ini.
