/**
 * MATERI: PERULANGAN (LOOPING)
 * 
 * Digunakan untuk mengulang kode berkali-kali tanpa menulis ulang manual.
 */

// 1. For Loop
// Format: for (inisialisasi; kondisi; increment/decrement)
console.log("--- For Loop (Hitung 1 sampai 5) ---");
for (let i = 1; i <= 5; i++) {
    console.log(`Hitungan ke-${i}`);
}

// 2. While Loop
// Cek kondisi DULU, baru jalankan. Jika dari awal salah, tidak jalan sama sekali.
console.log("\n--- While Loop (Mundur dari 5) ---");
let count = 5;
while (count > 0) {
    console.log(count);
    count--; // Jangan lupa ini, atau akan infinite loop!
}

// 3. Do-While Loop
// Jalankan DULU minimal sekali, baru cek kondisi.
console.log("\n--- Do-While Loop ---");
let angka = 1;
do {
    console.log(`Angka: ${angka}`);
    angka++;
} while (angka <= 3);

// 4. Contoh Penerapan: Menjumlahkan angka 1-10
let total = 0;
for (let j = 1; j <= 10; j++) {
    total += j;
}
console.log(`\nTotal jumlahan 1 sampai 10 adalah: ${total}`);
