/**
 * MATERI: INPUT USER
 * 
 * Di lingkungan Node.js, kita tidak bisa menggunakan window.prompt() seperti di browser.
 * Kita perlu menggunakan modul eksternal atau built-in.
 * Di sini kita menggunakan library 'prompt-sync'.
 * 
 * Pastikan sudah install: npm install prompt-sync
 */

const input = require("prompt-sync")({ sigint: true });
// sigint: true memungkinkan kita keluar program dengan CTRL+C

console.log("--- Program Sapaan ---");

// Mengambil input string
const nama = input("Siapa nama kamu? ");

// Mengambil input angka (perlu dikonversi karena defaultnya string)
// Kita bisa bungkus dengan Number() atau parseInt()
const umurStr = input("Berapa umur kamu? ");
const umur = Number(umurStr);

console.log(`\nHalo, ${nama}! Senang bertemu denganmu.`);
console.log(`Kamu berumur ${umur} tahun.`);
console.log(`Tahun depan umurmu akan menjadi ${umur + 1} tahun.`);