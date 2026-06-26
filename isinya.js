// 1. Ambil semua elemen tombol dan halaman dari HTML
const btnMau = document.getElementById('btn-mau');
const btnEngga = document.getElementById('btn-engga');
const btnKembali = document.getElementById('btn-kembali');

const halamanBertanya = document.getElementById('halaman-bertanya');
const halamanYa = document.getElementById('halaman-ya');
const halamanTidak = document.getElementById('halaman-tidak');

// 2. FUNGSI KETIKA TOMBOL "MAU" DIKLIK
btnMau.addEventListener('click', function() {
    halamanBertanya.classList.add('hidden'); // Sembunyikan halaman tanya
    halamanYa.classList.remove('hidden');    // Munculkan halaman "Yuk nonton"
});

// 3. FUNGSI KETIKA TOMBOL "ENGGA DEH" DIKLIK
btnEngga.addEventListener('click', function() {
    halamanBertanya.classList.add('hidden'); // Sembunyikan halaman tanya
    halamanTidak.classList.remove('hidden'); // Munculkan halaman "Yah, sayang"
});

// 4. FUNGSI KETIKA TOMBOL "KEMBALI" DIKLIK
if (btnKembali) {
    btnKembali.addEventListener('click', function() {
        halamanTidak.classList.add('hidden');       // Sembunyikan halaman tidak
        halamanBertanya.classList.remove('hidden'); // Balikkan ke halaman utama
    });
}