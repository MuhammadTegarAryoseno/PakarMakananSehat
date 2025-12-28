-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Waktu pembuatan: 28 Des 2025 pada 10.49
-- Versi server: 10.4.32-MariaDB
-- Versi PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `db_sistem_pakar_menu_makanan`
--

-- --------------------------------------------------------

--
-- Struktur dari tabel `kategori_menu`
--

CREATE TABLE `kategori_menu` (
  `id_kategori` int(11) NOT NULL,
  `nama_kategori` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `kategori_menu`
--

INSERT INTO `kategori_menu` (`id_kategori`, `nama_kategori`) VALUES
(1, 'seimbang'),
(2, 'rendah kalori'),
(3, 'tinggi protein'),
(4, 'rendah gula'),
(5, 'tinggi zat besi'),
(6, 'lemak sehat');

-- --------------------------------------------------------

--
-- Struktur dari tabel `menu`
--

CREATE TABLE `menu` (
  `id_menu` int(11) NOT NULL,
  `nama_menu` varchar(255) NOT NULL,
  `id_kategori` int(11) DEFAULT NULL,
  `kalori` int(11) DEFAULT NULL,
  `karbo` int(11) DEFAULT NULL,
  `protein` int(11) DEFAULT NULL,
  `lemak` int(11) DEFAULT NULL,
  `deskripsi` text DEFAULT NULL,
  `waktu_makan` varchar(50) DEFAULT NULL,
  `alergi` text DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `menu`
--

INSERT INTO `menu` (`id_menu`, `nama_menu`, `id_kategori`, `kalori`, `karbo`, `protein`, `lemak`, `deskripsi`, `waktu_makan`, `alergi`) VALUES
(1, 'Oatmeal + buah berry', 1, 260, 40, 8, 6, 'Sarapan seimbang, tinggi serat, rendah garam', 'sarapan', NULL),
(2, 'Salad sayur + dada ayam rebus', 2, 300, 15, 35, 8, 'Rendah kalori, tinggi protein', 'makan_siang', NULL),
(3, 'Dada ayam panggang + nasi merah', 3, 480, 55, 40, 8, 'Tinggi protein dan karbo kompleks', 'makan_siang', NULL),
(4, 'Smoothie sayur + protein whey', 3, 310, 25, 28, 5, 'Cocok untuk massa otot', NULL, NULL),
(5, 'Tempe panggang + sayur kukus', 1, 330, 30, 20, 10, 'Vegetarian sehat', 'makan_siang,makan_malam', NULL),
(6, 'Salmon panggang + quinoa', 6, 520, 45, 35, 18, 'Lemak sehat dari ikan', 'makan_malam', NULL),
(7, 'Alpukat salad + kacang almond', 6, 450, 30, 12, 25, 'Sumber lemak sehat', 'snack', NULL),
(8, 'Sup bayam + hati ayam + jeruk', 5, 380, 25, 30, 10, 'Sumber tinggi zat besi', 'makan_siang', NULL),
(9, 'Omelet sayur + roti gandum', 1, 350, 30, 20, 12, 'Sarapan seimbang', 'sarapan', NULL),
(10, 'Sushi salmon + salad', 6, 420, 50, 28, 10, 'Menu rendah lemak jenuh', 'makan_siang', NULL),
(11, 'Yogurt plain + buah + granola', 1, 300, 45, 12, 6, 'Camilan sehat, rendah garam', 'sarapan,snack', NULL),
(12, 'Pasta gandum + ayam + sayur', 1, 600, 80, 35, 15, 'Menu seimbang', 'makan_siang', NULL),
(13, 'Sayur kukus + tempe', 1, 290, 25, 18, 10, 'Vegetarian rendah kalori, rendah garam', 'makan_siang', NULL),
(14, 'Sandwich gandum + telur', 1, 360, 35, 20, 8, 'Pilihan cepat & sehat', 'sarapan', NULL),
(15, 'Sup lentil + roti gandum', 1, 340, 45, 18, 6, 'Protein nabati tinggi', 'makan_siang', NULL),
(16, 'Grilled fish + green salad', 6, 380, 10, 34, 8, 'Lemak sehat rendah kalori', 'makan_malam', NULL),
(17, 'Smoothie hijau (bayam + apel)', 2, 180, 35, 4, 2, 'Detox rendah kalori', NULL, NULL),
(18, 'Salad buah tanpa gula', 2, 120, 30, 2, 1, 'Rendah gula, rendah garam', 'snack', NULL),
(19, 'Ikan tuna + ubi panggang', 6, 440, 35, 32, 10, 'Lemak sehat & karbo kompleks', 'makan_malam', NULL),
(20, 'Chicken rice bowl sehat', 1, 500, 60, 32, 12, 'Menu seimbang untuk energi harian', 'makan_siang', NULL),
(21, 'Sup Sayur Rendah Garam', 2, 120, 18, 4, 2, 'Sup sayur segar tanpa tambahan garam, cocok untuk diet rendah sodium', 'makan_siang', ''),
(22, 'Tumis Brokoli & Tahu Rendah Garam', 1, 180, 12, 10, 4, 'Tumis brokoli dan tahu tanpa garam, tetap lezat dan sehat', 'makan_siang', 'kedelai'),
(23, 'Salad Buah Segar', 2, 110, 25, 2, 1, 'Salad buah tanpa tambahan garam, cocok untuk camilan sehat', 'snack', ''),
(24, 'Ikan Kukus Rendah Garam', 6, 200, 10, 22, 5, 'Ikan kukus tanpa garam, kaya protein dan omega-3', 'makan_malam', 'ikan'),
(25, 'Oatmeal Rendah Garam', 2, 180, 30, 6, 3, 'Oatmeal tanpa tambahan garam, cocok untuk sarapan sehat rendah sodium, rendah garam', 'sarapan', 'gluten,susu'),
(26, 'Smoothie Hijau Rendah Garam', 2, 120, 22, 3, 1, 'Smoothie hijau tanpa garam, segar dan sehat, rendah garam', 'sarapan', 'susu'),
(27, 'Salad Buah Pagi Rendah Garam', 2, 110, 25, 2, 1, 'Salad buah segar tanpa garam, cocok untuk sarapan, rendah garam', 'sarapan', ''),
(28, 'Salad Buah Rendah Garam', 2, 90, 22, 1, 0, 'Salad buah segar tanpa tambahan garam, cocok untuk snack sehat, rendah garam', 'snack', ''),
(29, 'Granola Homemade Rendah Garam', 2, 120, 18, 3, 2, 'Granola homemade tanpa garam, camilan sehat, rendah garam', 'snack', 'gluten,susu'),
(30, 'Smoothie Alpukat Rendah Garam', 2, 140, 15, 2, 7, 'Smoothie alpukat tanpa garam, cocok untuk snack, rendah garam', 'snack', 'kacang');

-- --------------------------------------------------------

--
-- Struktur dari tabel `rules`
--

CREATE TABLE `rules` (
  `id_rule` int(11) NOT NULL,
  `tujuan` varchar(100) DEFAULT NULL,
  `aktivitas` varchar(50) DEFAULT NULL,
  `kondisi` varchar(100) DEFAULT NULL,
  `preferensi` varchar(50) DEFAULT NULL,
  `rekomendasi` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data untuk tabel `rules`
--

INSERT INTO `rules` (`id_rule`, `tujuan`, `aktivitas`, `kondisi`, `preferensi`, `rekomendasi`) VALUES
(1, 'menurunkan berat badan', 'ringan', NULL, NULL, 'menu rendah kalori, tinggi serat, rendah lemak'),
(2, 'menurunkan berat badan', 'berat', NULL, NULL, 'menu tinggi protein, sedang karbohidrat, rendah gula'),
(3, 'menambah berat badan', 'ringan', NULL, NULL, 'menu tinggi kalori dan protein, dengan karbohidrat kompleks'),
(4, 'menambah berat badan', 'berat', NULL, NULL, 'menu tinggi kalori, protein, dan lemak sehat'),
(5, 'menjaga berat badan', NULL, NULL, NULL, 'menu seimbang: protein, karbohidrat, dan lemak dalam proporsi seimbang'),
(6, NULL, NULL, 'diabetes', NULL, 'hindari makanan tinggi gula, konsumsi karbohidrat kompleks dan sayuran hijau'),
(7, NULL, NULL, 'kolesterol tinggi', NULL, 'hindari gorengan, perbanyak buah dan lemak sehat seperti alpukat dan ikan'),
(8, NULL, NULL, 'anemia', NULL, 'menu tinggi zat besi dan vitamin C seperti bayam, hati ayam, jeruk'),
(9, NULL, NULL, 'hipertensi', NULL, 'kurangi garam, hindari makanan olahan, konsumsi sayur dan buah segar'),
(10, NULL, 'ringan', NULL, NULL, 'menu rendah kalori tapi tetap bergizi seimbang'),
(11, NULL, 'sedang', NULL, NULL, 'menu dengan kalori sedang, karbohidrat kompleks, dan protein cukup'),
(12, NULL, 'berat', NULL, NULL, 'menu tinggi protein, karbohidrat kompleks, dan cukup lemak sehat'),
(13, NULL, NULL, NULL, 'vegetarian', 'menu berbasis tumbuhan seperti tempe, tahu, sayur, buah, dan kacang-kacangan'),
(14, NULL, NULL, NULL, 'non-vegetarian', 'menu dengan sumber protein hewani seperti ayam, ikan, telur, dan daging tanpa lemak'),
(15, 'menurunkan berat badan', 'ringan', 'tidak ada penyakit', NULL, 'salad sayur + dada ayam rebus + jus buah tanpa gula'),
(16, 'menambah massa otot', 'berat', NULL, 'non-vegetarian', 'nasi merah + dada ayam panggang + telur rebus + susu rendah lemak'),
(17, 'menjaga kesehatan', NULL, 'kolesterol tinggi', 'vegetarian', 'oatmeal + buah berry + salad alpukat + jus wortel');

--
-- Indexes for dumped tables
--

--
-- Indeks untuk tabel `kategori_menu`
--
ALTER TABLE `kategori_menu`
  ADD PRIMARY KEY (`id_kategori`);

--
-- Indeks untuk tabel `menu`
--
ALTER TABLE `menu`
  ADD PRIMARY KEY (`id_menu`),
  ADD KEY `id_kategori` (`id_kategori`);

--
-- Indeks untuk tabel `rules`
--
ALTER TABLE `rules`
  ADD PRIMARY KEY (`id_rule`);

--
-- AUTO_INCREMENT untuk tabel yang dibuang
--

--
-- AUTO_INCREMENT untuk tabel `kategori_menu`
--
ALTER TABLE `kategori_menu`
  MODIFY `id_kategori` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=7;

--
-- AUTO_INCREMENT untuk tabel `menu`
--
ALTER TABLE `menu`
  MODIFY `id_menu` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=31;

--
-- AUTO_INCREMENT untuk tabel `rules`
--
ALTER TABLE `rules`
  MODIFY `id_rule` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=18;

--
-- Ketidakleluasaan untuk tabel pelimpahan (Dumped Tables)
--

--
-- Ketidakleluasaan untuk tabel `menu`
--
ALTER TABLE `menu`
  ADD CONSTRAINT `menu_ibfk_1` FOREIGN KEY (`id_kategori`) REFERENCES `kategori_menu` (`id_kategori`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
