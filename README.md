# RF Spectrum Intelligence Platform

Platform profesional untuk Kali Linux yang berfungsi sebagai **RF Spectrum Intelligence Platform**. Aplikasi ini ditujukan untuk penelitian, pendidikan, pengujian laboratorium, dan analisis penggunaan spektrum radio secara sah.

Platform ini terdiri dari dua bagian utama:
1. **Python Backend (SDR Engine):** Menggunakan PySide6, FastAPI, dan SoapySDR untuk berkomunikasi langsung dengan perangkat keras (SDR) seperti RTL-SDR, HackRF, LimeSDR, dll.
2. **Web Dashboard (Frontend):** Antarmuka pengguna modern berbasis Next.js, Tailwind CSS, dan Leaflet untuk visualisasi spektrum, peta lokalisasi RF, dan manajemen perangkat (tersedia di environment ini).

## Fitur Utama
- **Manajemen Perangkat SDR:** Dukungan multi-perangkat melalui SoapySDR.
- **Spectrum Analyzer & Waterfall:** Analisis real-time FFT, PSD, Peak Hold, dll.
- **RF Localization:** Peta berbasis OpenStreetMap untuk estimasi lokasi sumber sinyal.
- **AI Classification:** Klasifikasi sinyal RF (APRS, ADS-B, Marine, dll.) menggunakan model AI.
- **Database Logging:** Penyimpanan data pengukuran menggunakan SQLite/PostgreSQL.
- **REST API:** Akses data dan kontrol SDR melalui FastAPI.

## Panduan
- Untuk instruksi instalasi, lihat [INSTALL.md](INSTALL.md)
- Untuk panduan cara menggunakan aplikasi, lihat [USER_GUIDE.md](USER_GUIDE.md)
- Untuk arsitektur Python Backend, lihat [README_PYTHON_BACKEND.md](README_PYTHON_BACKEND.md)

## Lisensi
Aplikasi ini ditujukan **hanya untuk penggunaan sah**. Pengguna bertanggung jawab penuh untuk mematuhi regulasi telekomunikasi dan hukum yang berlaku di wilayah masing-masing terkait intersepsi, dekode, atau transmisi sinyal radio.
