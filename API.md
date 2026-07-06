# API Documentation

Platform ini menggunakan FastAPI untuk menyediakan endpoint REST API yang memungkinkan kontrol perangkat SDR dan pengambilan data spektrum dari Web Dashboard atau aplikasi klien lainnya.

## Base URL
`http://localhost:8000/api/v1`

## Endpoints

### 1. Devices (`/devices`)
Mengelola perangkat SDR yang terhubung.

- **GET `/devices`**
  - **Deskripsi:** Menampilkan daftar semua perangkat keras SDR yang terdeteksi oleh SoapySDR.
  - **Response:**
    ```json
    {
      "status": "success",
      "data": [
        {
          "driver": "hackrf",
          "label": "HackRF One",
          "serial": "0000000000000000"
        }
      ]
    }
    ```

- **POST `/devices/connect`**
  - **Deskripsi:** Menghubungkan ke perangkat SDR tertentu.
  - **Body:** `{"args": "driver=hackrf"}`

### 2. Receiver (`/receiver`)
Mengonfigurasi parameter penerimaan sinyal.

- **POST `/receiver/configure`**
  - **Deskripsi:** Mengatur frekuensi tengah, sample rate, dan gain.
  - **Body:**
    ```json
    {
      "center_freq": 144300000,
      "sample_rate": 2048000,
      "gain": 30
    }
    ```

### 3. Spectrum (`/spectrum`)
Mengambil data FFT dan IQ.

- **GET `/spectrum/fft`**
  - **Deskripsi:** Mengambil data array FFT untuk visualisasi real-time.
  - **Response:** Array nilai dBm.

### 4. AI Classification (`/ai/classify`)
- **POST `/ai/classify`**
  - **Deskripsi:** Menganalisis potongan data IQ untuk mengklasifikasikan jenis sinyal.

### 5. GPS & Localization (`/gps`)
- **GET `/gps/position`**
  - **Deskripsi:** Mengambil posisi koordinat saat ini dari daemon GPSD.
