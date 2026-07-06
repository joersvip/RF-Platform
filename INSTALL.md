# Panduan Instalasi (Installation Guide)

Aplikasi ini dirancang untuk dijalankan di lingkungan **Kali Linux** atau distribusi Linux modern lainnya.

## 1. Instalasi Dependensi Sistem (Kali Linux / Debian)
Pastikan sistem Anda up-to-date dan instal library SDR dasar:
```bash
sudo apt update
sudo apt install -y python3 python3-pip python3-venv git
sudo apt install -y soapysdr-tools python3-soapysdr
sudo apt install -y rtl-sdr hackrf libhackrf-dev
sudo apt install -y gpsd gpsd-clients
```

## 2. Setup Python Backend (SDR Engine)
Backend Python bertugas menangani pembacaan hardware melalui SoapySDR dan menyediakan data melalui REST API.

```bash
# Clone atau buat direktori platform
mkdir rf-spectrum-platform
cd rf-spectrum-platform

# Buat virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependensi Python (lihat README_PYTHON_BACKEND.md untuk requirements)
pip install PySide6 SoapySDR numpy scipy pyqtgraph fastapi uvicorn SQLAlchemy psycopg2-binary pyserial
```

## 3. Setup Web Dashboard (Next.js Frontend)
Web dashboard ini digunakan untuk menampilkan UI, grafik spektrum, dan peta lokalisasi. Di AI Studio, bagian ini sudah di-setup secara otomatis. Namun, jika Anda menjalankannya secara lokal:

```bash
# Pastikan Node.js (v18+) terinstal
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Masuk ke direktori web frontend (tempat file package.json berada)
npm install

# Jalankan development server
npm run dev
```

## 4. Menjalankan Platform Penuh secara Lokal
Buka dua terminal terpisah:

**Terminal 1 (Backend Python):**
```bash
cd rf-spectrum-platform
source venv/bin/activate
python3 api_server.py
```
*API akan berjalan di http://localhost:8000*

**Terminal 2 (Web Frontend):**
```bash
# Di direktori proyek Next.js
npm run dev
```
*Web UI akan berjalan di http://localhost:3000*

## Memeriksa Deteksi Hardware SDR
Pastikan hardware Anda terdeteksi dengan menjalankan perintah berikut di terminal:
```bash
SoapySDRUtil --find
```
Jika perangkat Anda (misal HackRF One atau RTL-SDR) muncul dalam daftar, backend siap digunakan.
