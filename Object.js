/**
 * MATERI: OBJECT
 * 
 * Object adalah kumpulam data yang lebih kompleks.
 * Formatnya: key: value (properti: nilai)
 * Digunakan untuk merepresentasikan benda nyata (misal: mobil, user, produk).
 */

// 1. Membuat Object
const mahasiswa = {
    nama: "Budi Santoso",
    nim: "12345678",
    jurusan: "Teknik Informatika",
    umur: 20,
    aktif: true,
    alamat: { // Nested Object (Object di dalam Object)
        kota: "Bandung",
        provinsi: "Jawa Barat"
    },
    // Method (Fungsi dalam Object)
    perkenalan: function () {
        return `Halo, nama saya ${this.nama} dari jurusan ${this.jurusan}.`;
    }
};

console.log("Object Mahasiswa:", mahasiswa);

// 2. Mengakses Properti
// Cara Dot Notation (Titik) - Paling umum
console.log("Nama:", mahasiswa.nama);
console.log("Kota:", mahasiswa.alamat.kota);

// Cara Bracket Notation (Kurung Siku) - Berguna jika nama properti ada spasi atau dinamis
console.log("NIM:", mahasiswa["nim"]);

// 3. Mengubah Properti
mahasiswa.umur = 21;
console.log("Umur baru:", mahasiswa.umur);

// 4. Memanggil Method
console.log(mahasiswa.perkenalan());

// 5. Array of Objects (PENTING untuk data aplikasi)
const daftarBuku = [
    { judul: "Harry Potter", harga: 100000 },
    { judul: "Lord of the Rings", harga: 150000 },
    { judul: "Laskar Pelangi", harga: 80000 }
];

console.log("\n--- Daftar Buku ---");
daftarBuku.forEach(buku => {
    console.log(`${buku.judul} - Rp${buku.harga}`);
});
