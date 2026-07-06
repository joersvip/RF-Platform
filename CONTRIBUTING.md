# Panduan Kontribusi (Contributing)

Kami sangat mengapresiasi kontribusi Anda untuk mengembangkan **RF Spectrum Intelligence Platform**. Berikut adalah panduan singkat tentang cara berkontribusi:

## Cara Berkontribusi
1. **Fork** repository ini.
2. Buat branch fitur baru (`git checkout -b feature/FiturBaruAnda`).
3. Tulis kode Anda, pastikan mengikuti standar penulisan Python (PEP 8) dan TypeScript/React.
4. Uji kode Anda secara lokal. Pastikan unit test berjalan lancar.
5. Lakukan Commit perubahan Anda (`git commit -m 'Menambahkan fitur XYZ'`).
6. Push ke branch (`git push origin feature/FiturBaruAnda`).
7. Buat **Pull Request** (PR).

## Standar Kode
- **Python:** Gunakan `flake8` dan `black` untuk formatting. Tulis docstrings untuk fungsi dan kelas.
- **Frontend (Web):** Gunakan `eslint` dan Prettier. Pastikan tidak ada peringatan TypeScript yang terabaikan.
- **SDR / RF Code:** Berikan komentar yang jelas mengenai alasan pemilihan parameter DSP tertentu (misal: ukuran windowing FFT, overlap, dll).

## Pelaporan Bug
Gunakan GitHub Issues untuk melaporkan bug. Harap sertakan:
- Log error (stack trace).
- Informasi hardware SDR yang digunakan.
- Versi OS (Kali Linux versi X.X).
