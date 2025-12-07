/**
 * MATERI: OPERATOR
 * 
 * Operator digunakan untuk melakukan operasi pada variabel dan nilai.
 */

const a = 10;
const b = 3;

// 1. Operator Aritmatika (Matematika)
console.log("--- Operator Aritmatika ---");
console.log("Penjumlahan (a + b):", a + b);
console.log("Pengurangan (a - b):", a - b);
console.log("Perkalian (a * b):", a * b);
console.log("Pembagian (a / b):", a / b);
console.log("Sisa Bagi / Modulus (a % b):", a % b); // 10 dibagi 3 sisa 1
console.log("Pangkat (a ** b):", a ** b);

// 2. Operator Assignment (Penugasan)
console.log("\n--- Operator Assignment ---");
let nilai = 5;
console.log("Nilai awal:", nilai);
nilai += 2; // sama dengan: nilai = nilai + 2
console.log("Setelah += 2:", nilai);
nilai -= 1; // nilai = nilai - 1
console.log("Setelah -= 1:", nilai);

// 3. Operator Perbandingan (Menghasilkan true/false)
console.log("\n--- Operator Perbandingan ---");
console.log("Apakah a sama dengan 10? (a == 10):", a == 10);
console.log("Apakah a lebih besar dari b? (a > b):", a > b);
console.log("Apakah a tidak sama dengan b? (a != b):", a != b);
// Perbandingan ketat (Strict quality) memeriksa tipe datanya juga
console.log("Strict Equal (10 === '10'):", 10 === '10'); // False, karena beda tipe (number vs string)
console.log("Loose Equal (10 == '10'):", 10 == '10');    // True, karena nilainya dianggap sama

// 4. Operator Logika
console.log("\n--- Operator Logika ---");
const punyaSim = true;
const punyaHelm = false;

// AND (&&) - Keduanya harus true
console.log("Boleh menyetir? (SIM && Helm):", punyaSim && punyaHelm);

// OR (||) - Salah satu true maka hasilnya true
console.log("Punya salah satu dokumen? (SIM || KTP):", punyaSim || false);

// NOT (!) - Kebalikan
console.log("Tidak punya SIM?", !punyaSim);
