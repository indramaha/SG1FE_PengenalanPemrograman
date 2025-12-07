/**
 * MATERI: VARIABEL
 * 
 * Variabel adalah wadah untuk menyimpan data.
 * Di JavaScript modern, ada 3 cara membuat variabel: var, let, dan const.
 */

// 1. var (Cara lama - tidak disarankan untuk kode modern)
// var memiliki scope function dan bisa dideklarasikan ulang.
var nama = "Budi";
console.log("Nama (var):", nama);

// 2. let (Cara modern)
// let bisa diubah nilainya (reassignable) tapi tidak bisa dideklarasikan ulang di scope yang sama.
let umur = 20;
console.log("Umur awal:", umur);
umur = 21; // Mengubah nilai
console.log("Umur setelah ulang tahun:", umur);

// 3. const (Konstanta)
// const tidak bisa diubah nilainya setelah diisi pertama kali.
const phi = 3.14;
console.log("Nilai Phi:", phi);
// phi = 3.15; // Ini akan error: Assignment to constant variable.

/**
 * TIPE DATA DASAR
 */

// String (Teks)
let hobi = "Membaca";
let alamat = 'Jakarta';

// Number (Angka - bulat atau desimal)
let tinggiBadan = 170.5;
let jumlahSaudara = 2;

// Boolean (Benar/Salah)
let isStudent = true;
let isMarried = false;

// Null (Kosong yang disengaja)
let mobil = null; // Belum punya mobil

// Undefined (Belum didefinisikan)
let pekerjaan; // Variabel dibuat tapi belum diisi
console.log("Pekerjaan:", pekerjaan); // Output: undefined

console.log("\n--- Info Tipe Data ---");
console.log("Tipe data hobi:", typeof hobi);
console.log("Tipe data umur:", typeof umur);
console.log("Tipe data isStudent:", typeof isStudent);
