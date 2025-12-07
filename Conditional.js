/**
 * MATERI: PENGKONDISIAN (CONDITIONAL)
 * 
 * Digunakan untuk menjalan kode tertentu HANYA JIKA kondisi terpenuhi.
 */

const input = require("prompt-sync")({ sigint: true });

console.log("--- Cek Kelulusan ---");
const nilai = Number(input("Masukkan nilai ujian (0-100): "));

// 1. If - Else If - Else
if (nilai >= 90) {
    console.log("Grade: A (Sangat Baik)");
} else if (nilai >= 75) {
    console.log("Grade: B (Baik)");
} else if (nilai >= 60) {
    console.log("Grade: C (Cukup)");
} else {
    // Dijalankan jika semua kondisi di atas salah
    console.log("Grade: D (Perlu Belajar Lagi)");
}

// 2. Nested If (If di dalam If)
if (nilai >= 75) {
    const kehadiran = Number(input("Masukkan persentase kehadiran: "));
    if (kehadiran >= 80) {
        console.log("-> Anda LULUS sepenuhnya.");
    } else {
        console.log("-> Nilai bagus, tapi kehadiran kurang.");
    }
}

// 3. Switch Case
// Cocok untuk mengecek satu variabel terhadap banyak kemungkinan nilai spesifik
console.log("\n--- Lampu Lalu Lintas ---");
const warna = input("Masukkan warna lampu (merah/kuning/hijau): ").toLowerCase();

switch (warna) {
    case "merah":
        console.log("BERHENTI!");
        break; // Stop, jangan lanjut ke case bawahnya
    case "kuning":
        console.log("Hati-hati / Bersiap");
        break;
    case "hijau":
        console.log("Jalan!");
        break;
    default:
        console.log("Warna lampu tidak valid.");
}

// 4. Ternary Operator (Singkat)
// format: kondisi ? nilai_jika_benar : nilai_jika_salah
const status = nilai >= 75 ? "Lulus" : "Tidak Lulus";
console.log(`\nStatus Akhir: ${status}`);