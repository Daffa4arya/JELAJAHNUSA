document.addEventListener("DOMContentLoaded", function () {
  /* =========================================================================
     1. DATA PAKET WISATA
     Catatan yang aman diubah:
     - `durasi` : teks durasi yang tampil di invoice
     - `malam`  : jumlah malam paket
     - `harga`  : angka harga per orang (dalam Rupiah tanpa titik/spasi)
     ========================================================================= */
  const datapaket = {
    "Bali Escape": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
    "Raja Ampat Discovery": { durasi: "4 Hari 3 Malam", malam: 3, harga: 5750000 },
    "Bromo Sunrise Trip": { durasi: "2 Hari 1 Malam", malam: 1, harga: 1350000 },
    "Labuan Bajo Explorer": { durasi: "3 Hari 2 Malam", malam: 2, harga: 3950000 },
    "Komodo Sailing Trip": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 },
    "Borobudur Heritage Tour": { durasi: "3 Hari 2 Malam", malam: 2, harga: 2450000 }
  };

  /* =========================================================================
     2. PENYESUAIAN RESPONSIF SWIPER (HP, TABLET & DESKTOP)
     Catatan yang aman diubah:
     - Angka `slidesPerView` dan `spaceBetween` pada tiap ukuran layar
     ========================================================================= */
  const destSwiper = document.getElementById("destSwiper");

  function aturSwiperResponsif() {
    if (!destSwiper) return;
    const lebar = window.innerWidth;

    if (lebar < 576) {
      destSwiper.setAttribute("slides-per-view", "1.15");
      destSwiper.setAttribute("space-between", "14");
    } else if (lebar < 992) {
      destSwiper.setAttribute("slides-per-view", "1.65");
      destSwiper.setAttribute("space-between", "20");
    } else {
      destSwiper.setAttribute("slides-per-view", "2.2");
      destSwiper.setAttribute("space-between", "24");
    }
  }

  aturSwiperResponsif();
  window.addEventListener("resize", aturSwiperResponsif);

  /* =========================================================================
     3. MODAL DETAIL PAKET
     Mengisi gambar, deskripsi, fasilitas, dan harga berdasarkan atribut `data-*`
     pada tombol kartu paket yang diklik.
     ========================================================================= */
  const detailModal = document.getElementById("detailModal");
  const modalBookBtn = document.getElementById("modalBookBtn");
  const inputpaket = document.getElementById("paket");
  const bookingSection = document.getElementById("bookingSection");

  if (detailModal) {
    detailModal.addEventListener("show.bs.modal", function (event) {
      const button = event.relatedTarget;
      if (!button) return;

      const title = button.dataset.title || "";
      const modalImg = document.getElementById("modalImage");

      if (modalImg) {
        modalImg.src = button.dataset.image || "";
        modalImg.alt = title || "Destinasi wisata";
      }

      document.getElementById("modalCategory").textContent = button.dataset.category || "";
      document.getElementById("modalDuration").textContent = button.dataset.duration || "";
      document.getElementById("modalTitle").textContent = title;
      document.getElementById("modalLocation").textContent = button.dataset.location || "";
      document.getElementById("modalDescription").textContent = button.dataset.description || "";
      document.getElementById("modalPrice").textContent = button.dataset.price || "";

      if (modalBookBtn) {
        modalBookBtn.dataset.selectedPackage = title;
      }

      // Render daftar fasilitas (dipisahkan tanda titik koma `;` di atribut data-facilities)
      const facilityContainer = document.getElementById("modalFacilities");
      facilityContainer.innerHTML = "";

      const facilities = button.dataset.facilities || "";
      if (facilities.trim() !== "") {
        facilities.split(";").forEach(function (item) {
          const cleanItem = item.trim();
          if (!cleanItem) return;

          const col = document.createElement("div");
          col.className = "col-md-6";

          const facility = document.createElement("div");
          facility.className = "facility-item";

          const icon = document.createElement("i");
          icon.className = "fa-solid fa-check";

          facility.appendChild(icon);
          facility.append(" " + cleanItem);
          col.appendChild(facility);
          facilityContainer.appendChild(col);
        });
      }
    });
  }

  /* =========================================================================
     4. FORM BOOKING & RINGKASAN INVOICE
     Catatan yang aman diubah:
     - Batas minimal & maksimal peserta (saat ini minimal 1, maksimal 20 orang)
     - Minimal panjang nama (saat ini 3 karakter)
     ========================================================================= */
  const bagianform = document.getElementById("bagianForm");
  const formbooking = document.getElementById("formBooking");
  const bagianInvoice = document.getElementById("bagianInvoice");
  const tombolKembali = document.getElementById("tombolKembali");

  const inputnama = document.getElementById("nama");
  const inputjumlah = document.getElementById("jumlah");
  const inputdate = document.getElementById("berangkat");
  const pesanError = document.getElementById("pesanError");

  const outNama = document.getElementById("outNama");
  const outPaket = document.getElementById("outPaket");
  const outBerangkat = document.getElementById("outBerangkat");
  const outDurasi = document.getElementById("outDurasi");
  const outPeserta = document.getElementById("outPeserta");
  const outHarga = document.getElementById("outHarga");
  const outTotal = document.getElementById("outTotal");

 // Klik "PESAN PAKET" di modal -> isi otomatis dropdown paket -> tutup modal -> scroll mulus ke #bookingSection
  if (modalBookBtn && inputpaket) {
    modalBookBtn.addEventListener("click", function () {
      const selected = modalBookBtn.dataset.selectedPackage || "";
      if (!selected) return;

      inputpaket.value = selected;
      inputpaket.dispatchEvent(new Event("change", { bubbles: true }));

      if (bagianInvoice && bagianform && !bagianInvoice.classList.contains("d-none")) {
        bagianInvoice.classList.add("d-none");
        bagianform.classList.remove("d-none");
      }

      const scrollKeBooking = function () {
        if (!bookingSection) return;
        const y = bookingSection.getBoundingClientRect().top + window.scrollY - 24;
        window.scrollTo({ top: Math.max(0, y), behavior: "smooth" });
      };

      if (detailModal && window.bootstrap && window.bootstrap.Modal) {
        const inst =
          window.bootstrap.Modal.getInstance(detailModal) ||
          new window.bootstrap.Modal(detailModal);

        // Tunggu sampai modal benar-benar tertutup sempurna baru scroll ke #bookingSection
        detailModal.addEventListener(
          "hidden.bs.modal",
          function () {
            scrollKeBooking();
          },
          { once: true }
        );

        inst.hide();
      } else {
        scrollKeBooking();
      }
    });
  }

  function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
  }

  function formatTanggal(tanggal) {
    return tanggal.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }

  if (formbooking) {
    formbooking.addEventListener("submit", function (event) {
      event.preventDefault();

      const nama = inputnama.value.trim();
      const paket = inputpaket.value;
      const jumlah = Number(inputjumlah.value);
      const date = inputdate.value;
      const daftarError = [];

      const hariIni = new Date();
      hariIni.setHours(0, 0, 0, 0);

      let tglBerangkat = null;
      if (date !== "") {
        const [thn, bln, hri] = date.split("-").map(Number);
        tglBerangkat = new Date(thn, bln - 1, hri);
      }

      if (nama === "") {
        daftarError.push("Nama kamu wajib diisi!");
      } else if (nama.length < 3) {
        daftarError.push("Nama minimal 3 karakter!");
      }

      if (paket === "") {
        daftarError.push("Paket pilihan wajib dipilih!");
      }

      if (inputjumlah.value === "") {
        daftarError.push("Jumlah orang wajib diisi!");
      } else if (!Number.isInteger(jumlah) || jumlah < 1) {
        daftarError.push("Jumlah orang harus bilangan bulat, minimal 1!");
      } else if (jumlah > 20) {
        daftarError.push("Jumlah orang maksimal 20!");
      }

      if (date === "") {
        daftarError.push("Tanggal perjalanan wajib diisi!");
      } else if (tglBerangkat < hariIni) {
        daftarError.push("Tanggal perjalanan tidak boleh sebelum hari ini!");
      }

      if (daftarError.length > 0) {
        pesanError.innerHTML = daftarError.join("<br>");
        pesanError.classList.remove("d-none");
        return;
      }

      const detail = datapaket[paket];
      const total = detail.harga * jumlah;

      outNama.textContent = nama;
      outPaket.textContent = paket;
      outBerangkat.textContent = formatTanggal(tglBerangkat);
      outDurasi.textContent = detail.durasi;
      outPeserta.textContent = jumlah + " orang";
      outHarga.textContent = formatRupiah(detail.harga);
      outTotal.textContent = formatRupiah(total);

      pesanError.classList.add("d-none");
      bagianform.classList.add("d-none");
      bagianInvoice.classList.remove("d-none");
    });
  }

  if (tombolKembali) {
    tombolKembali.addEventListener("click", function () {
      bagianInvoice.classList.add("d-none");
      bagianform.classList.remove("d-none");
      formbooking.reset();
      pesanError.classList.add("d-none");
    });
  }

  /* =========================================================================
     5. FORM KONTAK (SIMULASI FRONT-END)
     ========================================================================= */
  const contactForm = document.getElementById("contactMessageForm");
  const contactAlert = document.getElementById("contactFormAlert");

  if (contactForm && contactAlert) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const namaPesan = document.getElementById("pesanNama").value.trim();
      const emailPesan = document.getElementById("pesanEmail").value.trim();
      const subjekPesan = document.getElementById("pesanSubjek").value.trim();
      const isiPesan = document.getElementById("pesanIsi").value.trim();

      contactAlert.classList.remove("d-none", "alert-danger", "alert-success");

      if (!namaPesan || !emailPesan || !subjekPesan || !isiPesan) {
        contactAlert.textContent = "Harap lengkapi semua kolom pesan terlebih dahulu.";
        contactAlert.classList.add("alert-danger");
        return;
      }

      contactAlert.textContent =
        "Terima kasih, " + namaPesan + "! Pesan simulasi kamu sudah tercatat.";
      contactAlert.classList.add("alert-success");
      contactForm.reset();
    });
  }

  /* =========================================================================
     6. TOMBOL SCROLL KE ATAS
     Catatan yang aman diubah:
     - Jarak scroll munculnya tombol: angka `300` pada `window.scrollY > 300`
     ========================================================================= */
  const btnTop = document.getElementById("tombolrowup");

  if (btnTop) {
    window.addEventListener("scroll", function () {
      if (window.scrollY > 300) {
        btnTop.style.display = "flex";
      } else {
        btnTop.style.display = "none";
      }
    });

    btnTop.addEventListener("click", function () {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
});

const tripNewsModal = document.getElementById("tripNewsModal");
if (tripNewsModal) {
  tripNewsModal.addEventListener("show.bs.modal", function (event) {
    const btn = event.relatedTarget;
    if (!btn) return;

    const img = document.getElementById("tripNewsImg");
    img.src = btn.dataset.img || "";
    img.alt = btn.dataset.title || "Destinasi";

    document.getElementById("tripNewsPlace").textContent = btn.dataset.place || "";
    document.getElementById("tripNewsTitle").textContent = btn.dataset.title || "";
    document.getElementById("tripNewsDesc").textContent = btn.dataset.news || "";
  });
}