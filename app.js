const kategori_menu = [
    { id_kategori: 1, nama_kategori: 'seimbang' },
    { id_kategori: 2, nama_kategori: 'rendah kalori' },
    { id_kategori: 3, nama_kategori: 'tinggi protein' },
    { id_kategori: 4, nama_kategori: 'rendah gula' },
    { id_kategori: 5, nama_kategori: 'tinggi zat besi' },
    { id_kategori: 6, nama_kategori: 'lemak sehat' }
];

const menu = [
    { id_menu: 1, nama_menu: 'Oatmeal + buah berry', id_kategori: 1, kalori: 260, karbo: 40, protein: 8, lemak: 6, deskripsi: 'Sarapan seimbang, tinggi serat, rendah garam', waktu_makan: 'sarapan', alergi: null },
    { id_menu: 2, nama_menu: 'Salad sayur + dada ayam rebus', id_kategori: 2, kalori: 300, karbo: 15, protein: 35, lemak: 8, deskripsi: 'Rendah kalori, tinggi protein', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 3, nama_menu: 'Dada ayam panggang + nasi merah', id_kategori: 3, kalori: 480, karbo: 55, protein: 40, lemak: 8, deskripsi: 'Tinggi protein dan karbo kompleks', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 4, nama_menu: 'Smoothie sayur + protein whey', id_kategori: 3, kalori: 310, karbo: 25, protein: 28, lemak: 5, deskripsi: 'Cocok untuk massa otot', waktu_makan: null, alergi: null },
    { id_menu: 5, nama_menu: 'Tempe panggang + sayur kukus', id_kategori: 1, kalori: 330, karbo: 30, protein: 20, lemak: 10, deskripsi: 'Vegetarian sehat', waktu_makan: 'makan_siang,makan_malam', alergi: null },
    { id_menu: 6, nama_menu: 'Salmon panggang + quinoa', id_kategori: 6, kalori: 520, karbo: 45, protein: 35, lemak: 18, deskripsi: 'Lemak sehat dari ikan', waktu_makan: 'makan_malam', alergi: null },
    { id_menu: 7, nama_menu: 'Alpukat salad + kacang almond', id_kategori: 6, kalori: 450, karbo: 30, protein: 12, lemak: 25, deskripsi: 'Sumber lemak sehat', waktu_makan: 'snack', alergi: null },
    { id_menu: 8, nama_menu: 'Sup bayam + hati ayam + jeruk', id_kategori: 5, kalori: 380, karbo: 25, protein: 30, lemak: 10, deskripsi: 'Sumber tinggi zat besi', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 9, nama_menu: 'Omelet sayur + roti gandum', id_kategori: 1, kalori: 350, karbo: 30, protein: 20, lemak: 12, deskripsi: 'Sarapan seimbang', waktu_makan: 'sarapan', alergi: null },
    { id_menu: 10, nama_menu: 'Sushi salmon + salad', id_kategori: 6, kalori: 420, karbo: 50, protein: 28, lemak: 10, deskripsi: 'Menu rendah lemak jenuh', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 11, nama_menu: 'Yogurt plain + buah + granola', id_kategori: 1, kalori: 300, karbo: 45, protein: 12, lemak: 6, deskripsi: 'Camilan sehat, rendah garam', waktu_makan: 'sarapan,snack', alergi: null },
    { id_menu: 12, nama_menu: 'Pasta gandum + ayam + sayur', id_kategori: 1, kalori: 600, karbo: 80, protein: 35, lemak: 15, deskripsi: 'Menu seimbang', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 13, nama_menu: 'Sayur kukus + tempe', id_kategori: 1, kalori: 290, karbo: 25, protein: 18, lemak: 10, deskripsi: 'Vegetarian rendah kalori, rendah garam', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 14, nama_menu: 'Sandwich gandum + telur', id_kategori: 1, kalori: 360, karbo: 35, protein: 20, lemak: 8, deskripsi: 'Pilihan cepat & sehat', waktu_makan: 'sarapan', alergi: null },
    { id_menu: 15, nama_menu: 'Sup lentil + roti gandum', id_kategori: 1, kalori: 340, karbo: 45, protein: 18, lemak: 6, deskripsi: 'Protein nabati tinggi', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 16, nama_menu: 'Grilled fish + green salad', id_kategori: 6, kalori: 380, karbo: 10, protein: 34, lemak: 8, deskripsi: 'Lemak sehat rendah kalori', waktu_makan: 'makan_malam', alergi: null },
    { id_menu: 17, nama_menu: 'Smoothie hijau (bayam + apel)', id_kategori: 2, kalori: 180, karbo: 35, protein: 4, lemak: 2, deskripsi: 'Detox rendah kalori', waktu_makan: null, alergi: null },
    { id_menu: 18, nama_menu: 'Salad buah tanpa gula', id_kategori: 2, kalori: 120, karbo: 30, protein: 2, lemak: 1, deskripsi: 'Rendah gula, rendah garam', waktu_makan: 'snack', alergi: null },
    { id_menu: 19, nama_menu: 'Ikan tuna + ubi panggang', id_kategori: 6, kalori: 440, karbo: 35, protein: 32, lemak: 10, deskripsi: 'Lemak sehat & karbo kompleks', waktu_makan: 'makan_malam', alergi: null },
    { id_menu: 20, nama_menu: 'Chicken rice bowl sehat', id_kategori: 1, kalori: 500, karbo: 60, protein: 32, lemak: 12, deskripsi: 'Menu seimbang untuk energi harian', waktu_makan: 'makan_siang', alergi: null },
    { id_menu: 21, nama_menu: 'Sup Sayur Rendah Garam', id_kategori: 2, kalori: 120, karbo: 18, protein: 4, lemak: 2, deskripsi: 'Sup sayur segar tanpa tambahan garam, cocok untuk diet rendah sodium', waktu_makan: 'makan_siang', alergi: '' },
    { id_menu: 22, nama_menu: 'Tumis Brokoli & Tahu Rendah Garam', id_kategori: 1, kalori: 180, karbo: 12, protein: 10, lemak: 4, deskripsi: 'Tumis brokoli dan tahu tanpa garam, tetap lezat dan sehat', waktu_makan: 'makan_siang', alergi: 'kedelai' },
    { id_menu: 23, nama_menu: 'Salad Buah Segar', id_kategori: 2, kalori: 110, karbo: 25, protein: 2, lemak: 1, deskripsi: 'Salad buah tanpa tambahan garam, cocok untuk camilan sehat', waktu_makan: 'snack', alergi: '' },
    { id_menu: 24, nama_menu: 'Ikan Kukus Rendah Garam', id_kategori: 6, kalori: 200, karbo: 10, protein: 22, lemak: 5, deskripsi: 'Ikan kukus tanpa garam, kaya protein dan omega-3', waktu_makan: 'makan_malam', alergi: 'ikan' },
    { id_menu: 25, nama_menu: 'Oatmeal Rendah Garam', id_kategori: 2, kalori: 180, karbo: 30, protein: 6, lemak: 3, deskripsi: 'Oatmeal tanpa tambahan garam, cocok untuk sarapan sehat rendah sodium, rendah garam', waktu_makan: 'sarapan', alergi: 'gluten,susu' },
    { id_menu: 26, nama_menu: 'Smoothie Hijau Rendah Garam', id_kategori: 2, kalori: 120, karbo: 22, protein: 3, lemak: 1, deskripsi: 'Smoothie hijau tanpa garam, segar dan sehat, rendah garam', waktu_makan: 'sarapan', alergi: 'susu' },
    { id_menu: 27, nama_menu: 'Salad Buah Pagi Rendah Garam', id_kategori: 2, kalori: 110, karbo: 25, protein: 2, lemak: 1, deskripsi: 'Salad buah segar tanpa garam, cocok untuk sarapan, rendah garam', waktu_makan: 'sarapan', alergi: '' },
    { id_menu: 28, nama_menu: 'Salad Buah Rendah Garam', id_kategori: 2, kalori: 90, karbo: 22, protein: 1, lemak: 0, deskripsi: 'Salad buah segar tanpa tambahan garam, cocok untuk snack sehat, rendah garam', waktu_makan: 'snack', alergi: '' },
    { id_menu: 29, nama_menu: 'Granola Homemade Rendah Garam', id_kategori: 2, kalori: 120, karbo: 18, protein: 3, lemak: 2, deskripsi: 'Granola homemade tanpa garam, camilan sehat, rendah garam', waktu_makan: 'snack', alergi: 'gluten,susu' },
    { id_menu: 30, nama_menu: 'Smoothie Alpukat Rendah Garam', id_kategori: 2, kalori: 140, karbo: 15, protein: 2, lemak: 7, deskripsi: 'Smoothie alpukat tanpa garam, cocok untuk snack, rendah garam', waktu_makan: 'snack', alergi: 'kacang' }
];

const rules = [
    { id_rule: 1, tujuan: 'menurunkan berat badan', aktivitas: 'ringan', kondisi: null, preferensi: null, rekomendasi: 'menu rendah kalori, tinggi serat, rendah lemak' },
    { id_rule: 2, tujuan: 'menurunkan berat badan', aktivitas: 'berat', kondisi: null, preferensi: null, rekomendasi: 'menu tinggi protein, sedang karbohidrat, rendah gula' },
    { id_rule: 3, tujuan: 'menambah berat badan', aktivitas: 'ringan', kondisi: null, preferensi: null, rekomendasi: 'menu tinggi kalori dan protein, dengan karbohidrat kompleks' },
    { id_rule: 4, tujuan: 'menambah berat badan', aktivitas: 'berat', kondisi: null, preferensi: null, rekomendasi: 'menu tinggi kalori, protein, dan lemak sehat' },
    { id_rule: 5, tujuan: 'menjaga berat badan', aktivitas: null, kondisi: null, preferensi: null, rekomendasi: 'menu seimbang: protein, karbohidrat, dan lemak dalam proporsi seimbang' },
    { id_rule: 6, tujuan: null, aktivitas: null, kondisi: 'diabetes', preferensi: null, rekomendasi: 'hindari makanan tinggi gula, konsumsi karbohidrat kompleks dan sayuran hijau' },
    { id_rule: 7, tujuan: null, aktivitas: null, kondisi: 'kolesterol tinggi', preferensi: null, rekomendasi: 'hindari gorengan, perbanyak buah dan lemak sehat seperti alpukat dan ikan' },
    { id_rule: 8, tujuan: null, aktivitas: null, kondisi: 'anemia', preferensi: null, rekomendasi: 'menu tinggi zat besi dan vitamin C seperti bayam, hati ayam, jeruk' },
    { id_rule: 9, tujuan: null, aktivitas: null, kondisi: 'hipertensi', preferensi: null, rekomendasi: 'kurangi garam, hindari makanan olahan, konsumsi sayur dan buah segar' },
    { id_rule: 10, tujuan: null, aktivitas: 'ringan', kondisi: null, preferensi: null, rekomendasi: 'menu rendah kalori tapi tetap bergizi seimbang' },
    { id_rule: 11, tujuan: null, aktivitas: 'sedang', kondisi: null, preferensi: null, rekomendasi: 'menu dengan kalori sedang, karbohidrat kompleks, dan protein cukup' },
    { id_rule: 12, tujuan: null, aktivitas: 'berat', kondisi: null, preferensi: null, rekomendasi: 'menu tinggi protein, karbohidrat kompleks, dan cukup lemak sehat' },
    { id_rule: 13, tujuan: null, aktivitas: null, kondisi: null, preferensi: 'vegetarian', rekomendasi: 'menu berbasis tumbuhan seperti tempe, tahu, sayur, buah, dan kacang-kacangan' },
    { id_rule: 14, tujuan: null, aktivitas: null, kondisi: null, preferensi: 'non-vegetarian', rekomendasi: 'menu dengan sumber protein hewani seperti ayam, ikan, telur, dan daging tanpa lemak' },
    { id_rule: 15, tujuan: 'menurunkan berat badan', aktivitas: 'ringan', kondisi: 'tidak ada penyakit', preferensi: null, rekomendasi: 'salad sayur + dada ayam rebus + jus buah tanpa gula' },
    { id_rule: 16, tujuan: 'menambah massa otot', aktivitas: 'berat', kondisi: null, preferensi: 'non-vegetarian', rekomendasi: 'nasi merah + dada ayam panggang + telur rebus + susu rendah lemak' },
    { id_rule: 17, tujuan: 'menjaga kesehatan', aktivitas: null, kondisi: 'kolesterol tinggi', preferensi: 'vegetarian', rekomendasi: 'oatmeal + buah berry + salad alpukat + jus wortel' }
];

document.addEventListener('DOMContentLoaded', function() {
    const infoBtn = document.getElementById('infoBtn');
    const infoModal = document.getElementById('infoModal');
    const closeInfo = document.getElementById('closeInfo');
    infoBtn.onclick = () => infoModal.style.display = 'block';
    closeInfo.onclick = () => infoModal.style.display = 'none';
    window.onclick = function(e) {
        if (e.target === infoModal) infoModal.style.display = 'none';
    };
});

function getRecommendations(diet, allergies, meal, maxCalorie) {
    // Filter menu sesuai preferensi
    let results = menu.slice();
    // Filter khusus untuk tiap diet
    if (diet === 'normal') {
        // Normal = hanya kategori seimbang
        results = results.filter(m => m.id_kategori === 1);
    } else if (diet === 'vegetarian') {
        // Vegetarian = tanpa daging, ikan, ayam, telur, susu, keju, yogurt, madu
        results = results.filter(m => {
            const nama = m.nama_menu.toLowerCase();
            const desc = (m.deskripsi || '').toLowerCase();
            // Tidak mengandung kata daging, ayam, ikan, telur, susu, keju, yogurt, madu
            const forbidden = ['daging', 'ayam', 'ikan', 'telur', 'susu', 'keju', 'yogurt', 'madu'];
            return !forbidden.some(f => nama.includes(f) || desc.includes(f));
        });
    } else if (diet === 'vegan') {
        // Vegan = vegetarian + tanpa produk hewani sama sekali
        results = results.filter(m => {
            const nama = m.nama_menu.toLowerCase();
            const desc = (m.deskripsi || '').toLowerCase();
            const forbidden = ['daging', 'ayam', 'ikan', 'telur', 'susu', 'keju', 'yogurt', 'madu', 'granola'];
            return !forbidden.some(f => nama.includes(f) || desc.includes(f));
        });
    } else if (diet === 'diabetes') {
        // Diabetes = menu dengan deskripsi rendah gula, karbo kompleks, serat
        results = results.filter(m => {
            const desc = (m.deskripsi || '').toLowerCase();
            return desc.includes('rendah gula') || desc.includes('karbo kompleks') || desc.includes('serat');
        });
    } else if (diet === 'rendah_garam') {
        // Rendah garam = menu dengan deskripsi rendah garam, rendah sodium, rendah lemak
        results = results.filter(m => {
            const desc = (m.deskripsi || '').toLowerCase();
            return desc.includes('rendah garam') || desc.includes('rendah sodium') || desc.includes('rendah lemak') || desc.includes('tanpa garam');
        });
    }
    if (meal && meal !== 'all' && meal !== 'semua') {
        results = results.filter(m => m.waktu_makan && m.waktu_makan.split(',').includes(meal));
    }
    if (maxCalorie) {
        results = results.filter(m => m.kalori <= maxCalorie);
    }
    if (allergies && allergies.length > 0) {
        results = results.filter(m => {
            if (!m.alergi || m.alergi === '') return true;
            const alergiArr = m.alergi.split(',').map(a => a.trim().toLowerCase());
            return !allergies.some(a => alergiArr.includes(a));
        });
    }
    // Tambahkan nama_kategori ke setiap menu
    results = results.map(m => ({
        ...m,
        nama_kategori: (kategori_menu.find(k => k.id_kategori === m.id_kategori) || {}).nama_kategori || '-'
    }));
    return results;
}

function renderRecommendations(results) {
    if (!results || results.length === 0) {
        return '<b>Tidak ada menu yang cocok dengan preferensi Anda.</b>';
    }
    return results.map(menu => `
        <div class="menu-card">
            <div class="menu-title">${menu.nama_menu}</div>
            <div class="menu-info">${menu.deskripsi || ''}</div>
            <div class="menu-info"><b>Kategori:</b> ${menu.nama_kategori || '-'} | <b>Kalori:</b> ${menu.kalori} kkal</div>
            <div class="menu-info"><b>Karbo:</b> ${menu.karbo}g | <b>Protein:</b> ${menu.protein}g | <b>Lemak:</b> ${menu.lemak}g</div>
            <button class="fav-btn" title="Tambah ke Favorit" onclick="addFavorite('${menu.nama_menu.replace(/'/g, "\'")}')">&#10084;</button>
        </div>
    `).join('');
}

function labelMeal(meal) {
    switch(meal) {
        case "sarapan": return "Sarapan";
        case "makan_siang": return "Makan Siang";
        case "makan_malam": return "Makan Malam";
        case "snack": return "Snack";
        default: return meal;
    }
}

function getFavorites() {
    return JSON.parse(localStorage.getItem('favorites') || '[]');
}
function setFavorites(favs) {
    localStorage.setItem('favorites', JSON.stringify(favs));
}
function addFavorite(name) {
    let favs = getFavorites();
    if (!favs.includes(name)) {
        favs.push(name);
        setFavorites(favs);
        renderFavorites();
    }
}
function removeFavorite(name) {
    let favs = getFavorites();
    favs = favs.filter(f => f !== name);
    setFavorites(favs);
    renderFavorites();
}

function renderFavorites() {
    const favs = getFavorites();
    const favList = document.getElementById('favList');
    const favCount = document.getElementById('favCount');
    favCount.textContent = favs.length;
    if (favs.length === 0) {
        favList.innerHTML = '<li><i>Belum ada menu favorit.</i></li>';
        return;
    }
    favList.innerHTML = favs.map(name => {
        const m = menu.find(m => m.nama_menu === name);
        const label = m ? `<b>${m.nama_menu}</b> <span style='font-size:0.9em;color:#888;'>(${m.kalori}kkal)</span>` : `<b>${name}</b>`;
        // Gunakan data-name agar lebih aman
        return `<li class="fav-item" data-name="${encodeURIComponent(m ? m.nama_menu : name)}" style="cursor:pointer;">${label}</li>`;
    }).join('');

    favList.querySelectorAll('.fav-item').forEach(li => {
        li.onclick = function() {
            const name = decodeURIComponent(this.getAttribute('data-name'));
            removeFavorite(name);
        };
    });
}

window.addFavorite = addFavorite;
window.removeFavorite = removeFavorite;


document.addEventListener('DOMContentLoaded', function() {
    renderFavorites();
});


document.getElementById('preferenceForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const diet = document.getElementById('diet').value;
    const meal = document.getElementById('meal').value;
    const calorie = parseInt(document.getElementById('calorie').value);
    const allergyInput = document.getElementById('allergy').value.trim();
    const allergies = allergyInput ? allergyInput.split(',').map(a => a.trim().toLowerCase()) : [];
    const results = getRecommendations(diet, allergies, meal, calorie);
    const recDiv = document.getElementById('recommendation');
    recDiv.innerHTML = renderRecommendations(results);
    // animasi
    recDiv.style.animation = 'none';
    recDiv.offsetHeight; // trigger reflow
    recDiv.style.animation = null;
});


