/**
 * MATERI: FUNCTION (FUNGSI)
 * 
 * Fungsi adalah blok kode yang dirancang untuk melakukan tugas tertentu.
 * Fungsi bisa dipanggil berkali-kali (reusable).
 */

// 1. Function Declaration (Cara Biasa)
function sapa(nama) {
    console.log(`Halo, ${nama}! Selamat belajar JavaScript.`);
}

// Memanggil fungsi
sapa("Budi");
sapa("Ani");

// 2. Function dengan Return Value
// Fungsi yang mengembalikan hasil untuk diolah lagi
function tambah(a, b) {
    return a + b;
}

const hasil = tambah(5, 7);
console.log(`Hasil 5 + 7 = ${hasil}`);
console.log(`Hasil 10 + 20 = ${tambah(10, 20)}`);

// 3. Arrow Function (ES6 - Lebih Singkat)
// Sering digunakan di framework modern seperti React
const kali = (x, y) => {
    return x * y;
};

// Jika hanya satu baris, bisa lebih singkat (implied return):
const bagi = (x, y) => x / y;

console.log(`Hasil kali 3 * 4 = ${kali(3, 4)}`);
console.log(`Hasil bagi 10 / 2 = ${bagi(10, 2)}`);

// 4. Parameter Default
function greet(nama = "Teman") {
    console.log(`Hi, ${nama}`);
}

greet();      // Output: Hi, Teman
greet("Joko"); // Output: Hi, Joko
