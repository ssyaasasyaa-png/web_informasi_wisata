/* Jelajah Nusantara - JavaScript, DOM, Event Handling, jQuery, AJAX */
const STORAGE_DESTINATIONS = "jn_destinations_v3";
const STORAGE_PLANS = "jn_plans_v3";

let destinations = [];
let plans = JSON.parse(localStorage.getItem(STORAGE_PLANS) || "[]");

const rupiah = (value) => Number(value) === 0
  ? "Gratis"
  : "Rp" + Number(value).toLocaleString("id-ID");

function saveDestinations() {
  localStorage.setItem(STORAGE_DESTINATIONS, JSON.stringify(destinations));
}

function showMessage(selector, message, success = false) {
  $(selector).text(message).toggleClass("success", success);
}

function renderDestinations() {
  const keyword = String($("#searchInput").val() || "").toLowerCase().trim();
  const category = $("#categoryFilter").val() || "semua";
  const filtered = destinations.filter((item) => {
    const text = `${item.name} ${item.location} ${item.category}`.toLowerCase();
    return text.includes(keyword) && (category === "semua" || item.category === category);
  });

  const $grid = $("#destinationGrid").empty();

  filtered.forEach((item) => {
    const $card = $("<article>", { class: "destination-card" });
    const $imageWrap = $("<div>", { class: "card-image" });
    const $image = $("<img>", {
      src: item.image,
      alt: `Foto ${item.name}`,
      loading: "lazy"
    });
    $image.on("error", function () {
      // Fallback lokal jika sebuah file gambar tidak ditemukan.
      $(this).off("error").attr("src", "assets/bali.jpg");
    });

    $imageWrap.append($image);
    $imageWrap.append($("<span>", { class: "card-tag", text: item.category }));

    const $body = $("<div>", { class: "card-body" });
    $body.append($("<span>", { class: "card-location", text: `⌖ ${item.location}` }));
    $body.append($("<h3>", { text: item.name }));
    $body.append($("<p>", { text: item.description || "Temukan pengalaman menarik di destinasi wisata ini." }));

    const $meta = $("<div>", { class: "card-meta" });
    const $price = $("<div>", { class: "card-price" });
    $price.append($("<strong>", { text: rupiah(item.price) }));
    $price.append($("<span>", { text: "Perkiraan tiket masuk" }));
    $meta.append($price);
    $meta.append($("<span>", { class: "card-detail", text: "Info wisata ↗" }));
    $body.append($meta);

    const $delete = $("<button>", {
      class: "card-delete",
      type: "button",
      text: "Hapus destinasi ×"
    }).attr("data-delete-destination", item.id);
    $body.append($delete);

    $card.append($imageWrap, $body);
    $grid.append($card);
  });

  $("#emptyState").prop("hidden", filtered.length !== 0);
  refreshDestinationOptions();
}

function refreshDestinationOptions() {
  const $select = $("#visitDestination");
  const selected = $select.val();
  $select.empty().append($("<option>", { value: "", text: "Pilih destinasi" }));
  destinations.forEach((item) => {
    $select.append($("<option>", { value: item.name, text: item.name }));
  });
  if (selected) $select.val(selected);
}

function renderPlans() {
  const $list = $("#plansList").empty();
  $("#planCount").text(plans.length);
  $("#planHint").text(plans.length ? `${plans.length} rencana tersimpan` : "Belum ada data");

  if (plans.length === 0) {
    $list.append($("<p>", { class: "muted", text: "Belum ada rencana kunjungan yang disimpan." }));
    return;
  }

  plans.forEach((plan, index) => {
    const $row = $("<div>", { class: "plan-item" });
    const $info = $("<div>");
    $info.append($("<strong>", { text: `${plan.name} · ${plan.destination}` }));
    $info.append($("<span>", { text: `${plan.date} · ${plan.count} pengunjung${plan.note ? " · " + plan.note : ""}` }));
    const $button = $("<button>", { class: "delete-plan", type: "button", text: "Hapus" })
      .attr("data-delete-plan", index);
    $row.append($info, $button);
    $list.append($row);
  });
}

function loadDestinationsJSON() {
  $("#ajaxStatus").text("Sedang memuat data wisata dari destinasi.json...");
  $("#destinationGrid").html('<p class="status-text">Memuat foto dan informasi destinasi...</p>');

  $.ajax({
    url: "destinasi.json",
    method: "GET",
    dataType: "json",
    cache: false
  })
    .done((data) => {
      if (!Array.isArray(data)) {
        $("#ajaxStatus").text("Format data JSON tidak sesuai.");
        return;
      }

      // Data JSON menjadi sumber utama. Data tambahan yang dibuat pengguna ikut dipertahankan.
      const saved = JSON.parse(localStorage.getItem(STORAGE_DESTINATIONS) || "null");
      destinations = Array.isArray(saved) ? saved : data;
      renderDestinations();
      $("#ajaxStatus").text(`Berhasil memuat ${data.length} data destinasi dari JSON.`);
    })
    .fail((xhr, status) => {
      $("#destinationGrid").empty();
      $("#ajaxStatus").text(`Gagal memuat destinasi.json (${status}). Jalankan melalui Live Server atau GitHub Pages.`);
    });
}

$(function () {
  renderPlans();
  loadDestinationsJSON();

  // Pencarian dan filter.
  $("#searchInput").on("input", renderDestinations);
  $("#categoryFilter").on("change", renderDestinations);
  $("#loadJsonBtn").on("click", loadDestinationsJSON);

  // Navigasi untuk tampilan smartphone.
  $("#menuToggle").on("click", function () {
    $("#navLinks").toggleClass("open");
  });
  $("#navLinks a").on("click", function () {
    $("#navLinks").removeClass("open");
  });

  // Efek dan event jQuery.
  $(".hero-note").hide().fadeIn(900);
  $(".brand").on("mouseenter", function () {
    $(this).find(".brand-mark").css("transform", "rotate(-8deg)");
  }).on("mouseleave", function () {
    $(this).find(".brand-mark").css("transform", "rotate(0deg)");
  });
  $("#info h2").on("dblclick", function () {
    $(this).fadeOut(120).fadeIn(350);
  });

  // Hapus destinasi dari daftar.
  $("#destinationGrid").on("click", "[data-delete-destination]", function () {
    const id = Number($(this).attr("data-delete-destination"));
    if (window.confirm("Yakin ingin menghapus destinasi ini?")) {
      destinations = destinations.filter((item) => Number(item.id) !== id);
      saveDestinations();
      renderDestinations();
    }
  });

  // Validasi dan simpan rencana kunjungan.
  $("#visitForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#visitorName").val().trim();
    const email = $("#visitorEmail").val().trim();
    const phone = $("#visitorPhone").val().trim();
    const destination = $("#visitDestination").val();
    const date = $("#visitDate").val();
    const count = Number($("#visitorCount").val());

    if (!name || !email || !phone || !destination || !date) {
      showMessage("#formMessage", "Semua kolom bertanda * wajib diisi.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage("#formMessage", "Format email belum benar. Contoh: nama@email.com");
      return;
    }
    if (!/^[0-9+]{9,15}$/.test(phone)) {
      showMessage("#formMessage", "Nomor telepon harus terdiri dari 9–15 angka.");
      return;
    }
    if (!Number.isInteger(count) || count < 1 || count > 50) {
      showMessage("#formMessage", "Jumlah pengunjung harus 1 sampai 50 orang.");
      return;
    }
    const selectedDate = new Date(`${date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectedDate < today) {
      showMessage("#formMessage", "Tanggal kunjungan tidak boleh sudah lewat.");
      return;
    }

    plans.push({
      name, email, phone, destination, date, count,
      note: $("#visitorNote").val().trim()
    });
    localStorage.setItem(STORAGE_PLANS, JSON.stringify(plans));
    renderPlans();
    this.reset();
    showMessage("#formMessage", "Rencana kunjungan berhasil disimpan!", true);
  });

  // Tambah destinasi baru.
  $("#addDestinationForm").on("submit", function (event) {
    event.preventDefault();
    const name = $("#newPlaceName").val().trim();
    const location = $("#newPlaceLocation").val().trim();
    const category = $("#newPlaceCategory").val();
    const priceInput = $("#newPlacePrice").val();
    const price = Number(priceInput);

    if (!name || !location || priceInput === "" || !Number.isFinite(price) || price < 0) {
      showMessage("#addMessage", "Lengkapi semua data dengan benar.");
      return;
    }
    if (destinations.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
      showMessage("#addMessage", "Destinasi tersebut sudah ada.");
      return;
    }

    destinations.push({
      id: Date.now(), name, location, category, price,
      image: "assets/bali.jpg",
      description: "Destinasi tambahan dari pengunjung.",
      facilities: "Informasi fasilitas dapat diperbarui."
    });
    saveDestinations();
    renderDestinations();
    this.reset();
    showMessage("#addMessage", "Destinasi berhasil ditambahkan!", true);
  });

  // Hapus rencana kunjungan.
  $("#plansList").on("click", "[data-delete-plan]", function () {
    const index = Number($(this).attr("data-delete-plan"));
    if (window.confirm("Hapus rencana kunjungan ini?")) {
      plans.splice(index, 1);
      localStorage.setItem(STORAGE_PLANS, JSON.stringify(plans));
      renderPlans();
    }
  });

  $("#visitorName").on("focus", function () {
    $(this).css("border-color", "#78a58a");
  }).on("blur", function () {
    $(this).css("border-color", "");
  });
});
