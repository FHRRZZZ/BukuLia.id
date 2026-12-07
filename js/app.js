const daftarBuku = [
    {
        judul: "Laut Bercerita",
        penulis: "Leila S. Chudori",
        kategori: "Novel",
        harga: 92000,
        hargaAsli: 115000,
        sampul: "https://cdn.gramedia.com/uploads/items/9786024246945_Laut-Bercerita.png",
        rating: 5,
    },
    {
        judul: "Atomic Habits",
        penulis: "James Clear",
        kategori: "Pengembangan Diri",
        harga: 86400,
        hargaAsli: 108000,
        sampul: "https://cdn.gramedia.com/uploads/items/9786020633176_.Atomic_Habit.jpg",
        rating: 5,
    },
    {
        judul: "Seporsi Mie Ayam Sebelum Mati",
        penulis: "Brian Khrisna",
        kategori: "Novel",
        harga: 74400,
        hargaAsli: 93000,
        sampul: "https://cdn.gramedia.com/uploads/product-metas/semv-ptm-e.jpg",
        rating: 4,
    },
    {
        judul: "Sang Alkemis",
        penulis: "Paulo Coelho",
        kategori: "Novel",
        harga: 55200,
        hargaAsli: 69000,
        sampul: "https://cdn.gramedia.com/uploads/items/9786020656069_Sang_Alkemis_cov.jpg",
        rating: 5,
    },
];

function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

function gradeDiskon(hargaAsli, harga) {
    let diskon = Math.round((1 - harga / hargaAsli) * 100);
    if (diskon >= 25) {
        return "DISKON HEBAT";
    } else if (diskon >= 15) {
        return "PROMO";
    } else {
        return "HEMAT";
    }
}

function labelOngkir(kode) {
    let hasil;
    switch (kode) {
        case "reg":
            hasil = "Reguler (2-4 hari)";
            break;
        case "kilat":
            hasil = "Kilat (1 hari)";
            break;
        case "instan":
            hasil = "Instan (same day)";
            break;
        default:
            hasil = "Reguler (2-4 hari)";
    }
    return hasil;
}

function kodeOngkirAktif() {
    if (document.getElementById("kirimReg").checked) return "reg";
    if (document.getElementById("kirimKilat").checked) return "kilat";
    return "instan";
}

function renderKatalog() {
    const wadah = document.getElementById("katalog-grid");
    if (!wadah) return;

    let html = "";
    for (let i = 0; i < daftarBuku.length; i++) {
        const b = daftarBuku[i];

        let bintang = "";
        if (b.rating === 5) bintang = "★★★★★";
        else bintang = "★★★★☆";

        html += `
        <div class="col-6 col-md-4 col-lg-3">
            <div class="card book-card h-100 shadow-sm border-0 rounded-4">
                <img src="${b.sampul}" class="card-img-top rounded-top-4" alt="Sampul ${b.judul}">
                <div class="card-body">
                    <span class="badge badge-kategori mb-2">${b.kategori}</span>
                    <h6 class="fw-bold">${b.judul}</h6>
                    <small class="text-muted d-block mb-1">${b.penulis}</small>
                    <p class="text-warning mb-1">${bintang}</p>
                    <p class="fw-bold text-primary mb-0">${formatRupiah(b.harga)}</p>
                    <span class="badge bg-success mt-2" style="font-size:.65rem;">${gradeDiskon(b.hargaAsli, b.harga)}</span>
                </div>
                <div class="card-footer bg-transparent border-0 pb-3">
                    <a href="detail.html" class="btn btn-brand w-100 btn-sm">Detail</a>
                </div>
            </div>
        </div>`;
    }
    wadah.innerHTML = html;
}

function hitungTotal() {
    const subtotal = 339200;
    let ongkir = 0;

    if (document.getElementById("kirimReg").checked) {
        ongkir = 15000;
    } else if (document.getElementById("kirimKilat").checked) {
        ongkir = 30000;
    } else {
        ongkir = 45000;
    }

    const pajak = subtotal * 0.1;

    if (subtotal + ongkir + pajak > 500000) {
        ongkir = 0;
    }

    const el = document.getElementById("ringkasan-dinamis");
    if (el) {
        el.innerHTML = `
            <div class="summary-total-row mt-2"><span class="label">Subtotal</span><span>${formatRupiah(subtotal)}</span></div>
            <div class="summary-total-row"><span class="label">Ongkir (${labelOngkir(kodeOngkirAktif())})</span><span>${ongkir === 0 ? '<span class="text-success">GRATIS</span>' : formatRupiah(ongkir)}</span></div>
            <div class="summary-total-row"><span class="label">Pajak (10%)</span><span>${formatRupiah(pajak)}</span></div>
            <div class="summary-grand"><span>Total</span><span class="amount">${formatRupiah(subtotal + ongkir + pajak)}</span></div>`;
    }
}

document.addEventListener("DOMContentLoaded", function () {
    renderKatalog();

    const radioKirim = document.querySelectorAll('input[name="kirim"]');
    if (radioKirim.length > 0) {
        radioKirim.forEach(function (r) {
            r.addEventListener("change", hitungTotal);
        });
        hitungTotal();
    }
});
