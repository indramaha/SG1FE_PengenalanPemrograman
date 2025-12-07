/**
 * MATERI: ARRAY
 * 
 * Array adalah tipe data spesial yang bisa menyimpan BANYAK nilai dalam satu variabel.
 * Indeks array dimulai dari 0.
 */

// 1. Membuat Array
const buah = ["Apel", "Jeruk", "Mangga"];
const angka = [10, 20, 30, 40, 50];
const campur = ["Budi", 25, true]; // Bisa beda tipe data

console.log("Array Buah:", buah);

// 2. Mengakses Elemen
console.log("Buah pertama:", buah[0]); // Apel
console.log("Buah kedua:", buah[1]);   // Jeruk
console.log("Banyaknya data (length):", buah.length);

// 3. Mengubah Data
buah[1] = "Anggur"; // Ganti Jeruk jadi Anggur
console.log("Setelah diubah:", buah);

// 4. Menambah dan Menghapus Data
// push(): Menambah di akhir
buah.push("Durian");
console.log("Setelah push:", buah);

// pop(): Menghapus yang terakhir
const terhapus = buah.pop();
console.log(`Menghapus '${terhapus}', sisa:`, buah);

// 5. Looping Array
console.log("\n--- Daftar Buah ---");
// Cara modern: for..of
for (const item of buah) {
    console.log(`- ${item}`);
}

// Cara fungsional: forEach
console.log("\n--- Dengan forEach ---");
angka.forEach((nilai) => {
    console.log(`Nilai: ${nilai}`);
});
