# Aplikasi Mahasiswa dengan Firebase & MMKV

Nama : Gabriel Prakosa Ardhi
NIM : 24060123130094
Kelas PBP : B

Project aplikasi React Native untuk manajemen data mahasiswa menggunakan Firebase Authentication dan Firestore, dengan MMKV untuk local storage.

## Fitur

- Login dengan Firebase Authentication
- Menampilkan daftar mahasiswa dari Firestore
- Menyimpan session user di MMKV storage
- Auto login menggunakan data yang tersimpan di MMKV

## Cara Menjalankan

1. Install dependencies

```bash
npm install
```

2. Jalankan aplikasi di Android

```bash
npm run android
```

   Atau jalankan di iOS (macOS only)

```bash
npm run ios
```

**Note**: Project ini tidak support Expo Go karena menggunakan native modules (MMKV). Harus pakai development build atau emulator.

## Struktur Project

- `src/screens/` - Screen untuk Login dan List Mahasiswa
- `src/context/` - Auth context menggunakan React Context
- `src/firebaseConfig.ts` - Konfigurasi Firebase
- `src/createMMKV.ts` - Setup MMKV storage

## Teknologi

- React Native
- Firebase (Auth & Firestore)
- MMKV untuk storage
- TypeScript
