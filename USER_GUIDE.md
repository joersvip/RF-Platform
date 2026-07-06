# Panduan Penggunaan (User Guide)

Dokumen ini menjelaskan cara menggunakan antarmuka **RF Spectrum Intelligence Platform** setelah Anda berhasil menjalankan backend Python dan Web Dashboard.

## 1. Dashboard Utama
Saat aplikasi pertama kali dibuka (di `http://localhost:3000`), Anda akan melihat halaman **Dashboard**.
- **Active Device:** Menampilkan perangkat keras SDR yang sedang terhubung (misalnya HackRF One). Jika perangkat tidak terbaca, periksa koneksi USB dan pastikan backend Python berjalan.
- **Center Frequency:** Frekuensi tengah yang saat ini sedang dipantau.
- **AI Classification:** Menampilkan prediksi jenis sinyal tertinggi berdasarkan analisis spektrum secara real-time (contoh: APRS, Marine, ADS-B).
- **Live Spectrum Analyzer:** Grafik yang memvisualisasikan daya sinyal (Power dalam dBm) terhadap frekuensi secara real-time. Puncak grafik menandakan adanya aktivitas sinyal.

## 2. Navigasi Menu
Di bilah sisi (sidebar) sebelah kiri, terdapat beberapa tab navigasi utama:

### Dashboard
Halaman ringkasan yang menampilkan seluruh metrik penting, mini-map, dan daftar sinyal yang baru saja terdeteksi beserta estimasi kekuatan sinyalnya (RSSI).

### Spectrum (Spectrum Analyzer)
*Masih dalam tahap pengembangan lebih lanjut dalam UI.* Di sinilah Anda dapat memfokuskan layar hanya pada grafik FFT dan Waterfall. Anda dapat mengatur rentang waktu (persistence) dan melihat visualisasi noise floor secara lebih detail.

### Localization Map
Menampilkan antarmuka peta OpenStreetMap secara penuh (Full Screen Map).
- **Marker Biru:** Menunjukkan posisi Anda (Receiver Node) yang didapatkan dari modul GPS.
- **Marker Merah & Lingkaran Estimasi:** Menunjukkan perkiraan lokasi (Direction Finding / Heatmap) sumber sinyal RF yang tidak diketahui, berdasarkan algoritma lokalisasi dan RSSI.

### AI Classifier
Modul cerdas yang menganalisis pola Waterfall dan IQ Data untuk menentukan jenis transmisi. Model AI akan memberikan *Confidence Score* (Persentase Keyakinan).

### Data Logs
Menampilkan log dari database SQLite/PostgreSQL. Anda dapat melihat riwayat sinyal yang terekam lengkap dengan timestamp, titik koordinat, SNR, dan *Occupied Bandwidth*.

### Settings
- **Device Manager:** Tombol untuk memindai ulang perangkat SoapySDR jika Anda baru saja mencolokkan perangkat keras baru ke port USB.
- **Database Configuration:** Form untuk mengubah connection string ke server PostgreSQL jika Anda tidak menggunakan SQLite bawaan.

## 3. Ekspor Data
Di sudut kanan atas layar (Header), terdapat tombol **Export IQ**.
Gunakan fitur ini untuk menyimpan sesi data I/Q saat ini ke dalam format WAV, RAW, atau GeoJSON (apabila menyertakan posisi map). File ini dapat di-replay atau dianalisis nanti dengan GNU Radio atau platform lain.
