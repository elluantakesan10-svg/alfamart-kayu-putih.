// Kredensial Login Admin
const ADMIN_USER = "admin";
const ADMIN_PASS = "123123";

// Profil Admin & Penulis
const profilAdmin = {
  nama: "ELLUAN TAKESAN",
  peran: "Admin Utama & Penulis Sistem",
  unit: "Alfamart Kayu Putih"
};

// Daftar 10 Unit Alfamart Kayu Putih
const daftarUnitKayuPutih = [
  "Alfamart Kayu Putih 01",
  "Alfamart Kayu Putih 02",
  "Alfamart Kayu Putih 03",
  "Alfamart Kayu Putih 04",
  "Alfamart Kayu Putih 05",
  "Alfamart Kayu Putih 06",
  "Alfamart Kayu Putih 07",
  "Alfamart Kayu Putih 08",
  "Alfamart Kayu Putih 09",
  "Alfamart Kayu Putih 10"
];

// Generator 70 Pegawai Alfamart Kayu Putih
const namaDepan = [
  "Yohanes", "Maria", "Petrus", "Fransiskus", "Elisabeth", "Andreas", "Katarina",
  "Mikhael", "Agustinus", "Theresia", "Paulus", "Magdalena", "Stefanus", "Bernadetha",
  "Gregorius", "Natalia", "Hendrikus", "Veronika", "Antonius", "Yuliana", "Dominggus",
  "Helena", "Nikolaus", "Rosalia", "Kornelis", "Aurelia", "Melkianus", "Kristina",
  "Oktavianus", "Margaretha", "Servasius", "Imakulata", "Ferdinandus", "Sisilia", "Adrianus"
];

const namaBelakang = [
  "Neno", "Taneo", "Bria", "Seran", "Kolo", "Taolin", "Lake", "Manek", "Luan", "Foni",
  "Bani", "Siki", "Naiheli", "Lopes", "Fernandes", "Da Costa", "Soares", "Mauk",
  "Kefi", "Oematan", "Tefa", "Kase", "Abatan", "Nenobais", "Snae", "Benu", "Liu",
  "Haning", "Ratu", "Lado", "Ndolu", "Dethan", "Mbura", "Wadu", "Pello"
];

let dataPegawai = [];
let riwayatMutasi = [
  {
    tanggal: "2026-11-15",
    pegawai: "KP-24001 - Yohanes Neno",
    asal: "Alfamart Kayu Putih 04",
    tujuan: "Alfamart Kayu Putih 01",
    jabatan: "Chief of Store (COS)",
    admin: profilAdmin.nama
  }
];

// Fitur Login & Logout
document.getElementById("form-login").addEventListener("submit", e => {
  e.preventDefault();
  const user = document.getElementById("login-username").value.trim();
  const pass = document.getElementById("login-password").value;
  const errEl = document.getElementById("login-error");

  if (user === ADMIN_USER && pass === ADMIN_PASS) {
    errEl.innerText = "";
    sessionStorage.setItem("alfa_kp_logged_in", "true");
    tampilkanAplikasi();
  } else {
    errEl.innerText = "Username atau password salah! (Gunakan: admin / 123123)";
  }
});

function logoutSistem() {
  sessionStorage.removeItem("alfa_kp_logged_in");
  document.getElementById("app-container").style.display = "none";
  document.getElementById("login-screen").style.display = "flex";
  document.getElementById("form-login").reset();
}

function tampilkanAplikasi() {
  document.getElementById("login-screen").style.display = "none";
  document.getElementById("app-container").style.display = "flex";
}

// Inisialisasi 70 Data Pegawai Alfamart Kayu Putih
function initData70Pegawai() {
  for (let i = 1; i <= 70; i++) {
    const depan = namaDepan[(i - 1) % namaDepan.length];
    const belakang = namaBelakang[(i * 3) % namaBelakang.length].trim();
    const jabatan = i % 10 === 0 ? "Chief of Store (COS)" :
                    i % 7 === 0 ? "Assistant Chief of Store (ACOS)" :
                    i === 1 ? "Area Coordinator" :
                    i % 2 === 0 ? "Kasir" : "Crew Store";
    const gerai = daftarUnitKayuPutih[(i - 1) % daftarUnitKayuPutih.length];
    const status = i % 3 === 0 ? "Kontrak" : "Tetap";
    const shift = i % 2 === 0 ? "Shift 1 (07:00 - 15:00)" : "Shift 2 (14:30 - 22:30)";
    const kehadiran = i % 14 === 0 ? "Izin/Sakit" : "Hadir";

    dataPegawai.push({
      nik: `KP-24${String(i).padStart(3, "0")}`,
      nama: `${depan} ${belakang}`,
      jabatan: jabatan,
      gerai: gerai,
      status: status,
      hp: `0812-38${String(1000 + i * 13)}`,
      shift: shift,
      kehadiran: kehadiran
    });
  }
}

// Ganti Tab Aktif
function aktifkanTab(target) {
  document.querySelectorAll(".nav-btn").forEach(b => {
    b.classList.toggle("active", b.getAttribute("data-tab") === target);
  });
  document.querySelectorAll(".tab-content").forEach(t => {
    t.classList.toggle("active", t.id === `tab-${target}`);
  });

  const judulMap = {
    dashboard: "Dashboard & Statistik Kepegawaian Alfamart Kayu Putih",
    pegawai: "Master Data Pegawai Alfamart Kayu Putih (70 Personel)",
    absensi: "Monitoring Absensi & Shift Alfamart Kayu Putih",
    mutasi: "Manajemen Mutasi & Penempatan Alfamart Kayu Putih",
    gaji: "Rekapitulasi Penggajian Pegawai Alfamart Kayu Putih",
    profil: "Profil Penulis & Admin - ELLUAN TAKESAN"
  };
  document.getElementById("page-title").innerText = judulMap[target];
  document.getElementById("print-doc-title").innerText = judulMap[target];
}

function bukaTabProfil() {
  aktifkanTab("profil");
}

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    aktifkanTab(btn.getAttribute("data-tab"));
  });
});

// Isi Dropdown Unit & Pegawai
function populateDropdowns() {
  const filterGerai = document.getElementById("filter-gerai");
  const inputGerai = document.getElementById("input-gerai");
  const mutasiGerai = document.getElementById("mutasi-gerai-baru");

  filterGerai.innerHTML = `<option value="">Semua Unit Kayu Putih</option>`;
  inputGerai.innerHTML = "";
  mutasiGerai.innerHTML = "";

  daftarUnitKayuPutih.forEach(g => {
    filterGerai.innerHTML += `<option value="${g}">${g}</option>`;
    inputGerai.innerHTML += `<option value="${g}">${g}</option>`;
    mutasiGerai.innerHTML += `<option value="${g}">${g}</option>`;
  });

  const mutasiPegawai = document.getElementById("mutasi-pegawai");
  mutasiPegawai.innerHTML = "";
  dataPegawai.forEach((p, idx) => {
    mutasiPegawai.innerHTML += `<option value="${idx}">${p.nik} - ${p.nama} (${p.gerai})</option>`;
  });
}

// Render Fitur 1: Dashboard
function renderDashboard() {
  const total = dataPegawai.length;
  const tetap = dataPegawai.filter(p => p.status === "Tetap").length;
  const kontrak = dataPegawai.filter(p => p.status === "Kontrak").length;
  const hadir = dataPegawai.filter(p => p.kehadiran === "Hadir").length;

  document.getElementById("stat-total").innerText = total;
  document.getElementById("stat-tetap").innerText = tetap;
  document.getElementById("stat-kontrak").innerText = kontrak;
  document.getElementById("stat-hadir").innerText = hadir;

  const container = document.getElementById("distribusi-container");
  container.innerHTML = "";
  daftarUnitKayuPutih.forEach(gerai => {
    const jumlah = dataPegawai.filter(p => p.gerai === gerai).length;
    container.innerHTML += `
      <div class="dist-item">
        <span>${gerai}</span>
        <strong>${jumlah} Orang</strong>
      </div>
    `;
  });
}

// Render Fitur 2: Data Pegawai
function renderTabelPegawai() {
  const keyword = document.getElementById("search-input").value.toLowerCase();
  const filterGerai = document.getElementById("filter-gerai").value;
  const tbody = document.getElementById("tbody-pegawai");
  tbody.innerHTML = "";

  const filtered = dataPegawai.filter(p => {
    const cocokText = p.nik.toLowerCase().includes(keyword) ||
                      p.nama.toLowerCase().includes(keyword) ||
                      p.jabatan.toLowerCase().includes(keyword) ||
                      p.gerai.toLowerCase().includes(keyword);
    const cocokGerai = filterGerai === "" || p.gerai === filterGerai;
    return cocokText && cocokGerai;
  });

  filtered.forEach((p, i) => {
    const realIndex = dataPegawai.indexOf(p);
    const badgeClass = p.status === "Tetap" ? "badge-tetap" : "badge-kontrak";
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td><strong>${p.nik}</strong></td>
        <td>${p.nama}</td>
        <td>${p.jabatan}</td>
        <td>${p.gerai}</td>
        <td><span class="badge ${badgeClass}">${p.status}</span></td>
        <td>${p.hp}</td>
        <td class="no-print">
          <button onclick="editPegawai(${realIndex})" class="btn btn-sm btn-edit">Edit</button>
          <button onclick="hapusPegawai(${realIndex})" class="btn btn-sm btn-del">Hapus</button>
        </td>
      </tr>
    `;
  });
}

// Render Fitur 3: Absensi & Shift
function renderTabelAbsensi() {
  const keyword = document.getElementById("search-absensi").value.toLowerCase();
  const tbody = document.getElementById("tbody-absensi");
  tbody.innerHTML = "";

  dataPegawai
    .filter(p => p.nama.toLowerCase().includes(keyword) || p.nik.toLowerCase().includes(keyword))
    .forEach((p, i) => {
      const realIndex = dataPegawai.indexOf(p);
      const badgeClass = p.kehadiran === "Hadir" ? "badge-hadir" : "badge-izin";
      tbody.innerHTML += `
        <tr>
          <td>${i + 1}</td>
          <td>${p.nik}</td>
          <td>${p.nama}</td>
          <td>${p.gerai}</td>
          <td>${p.shift}</td>
          <td><span class="badge ${badgeClass}">${p.kehadiran}</span></td>
          <td class="no-print">
            <button onclick="toggleAbsensi(${realIndex})" class="btn btn-sm btn-primary">Ganti Status</button>
          </td>
        </tr>
      `;
    });
}

function toggleAbsensi(index) {
  dataPegawai[index].kehadiran = dataPegawai[index].kehadiran === "Hadir" ? "Izin/Sakit" : "Hadir";
  refreshAll();
}

// Render Fitur 4: Mutasi
function renderTabelMutasi() {
  const tbody = document.getElementById("tbody-mutasi");
  tbody.innerHTML = "";
  riwayatMutasi.forEach((m, i) => {
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${m.tanggal}</td>
        <td>${m.pegawai}</td>
        <td>${m.asal}</td>
        <td><strong>${m.tujuan}</strong></td>
        <td>${m.jabatan}</td>
        <td>ADMIN: ${m.admin}</td>
      </tr>
    `;
  });
}

document.getElementById("form-mutasi").addEventListener("submit", e => {
  e.preventDefault();
  const idx = document.getElementById("mutasi-pegawai").value;
  const geraiBaru = document.getElementById("mutasi-gerai-baru").value;
  const jabatanBaru = document.getElementById("mutasi-jabatan-baru").value;

  const pegawai = dataPegawai[idx];
  const geraiAsal = pegawai.gerai;

  pegawai.gerai = geraiBaru;
  pegawai.jabatan = jabatanBaru;

  riwayatMutasi.unshift({
    tanggal: new Date().toISOString().split("T")[0],
    pegawai: `${pegawai.nik} - ${pegawai.nama}`,
    asal: geraiAsal,
    tujuan: geraiBaru,
    jabatan: jabatanBaru,
    admin: profilAdmin.nama
  });

  refreshAll();
  alert(`Mutasi berhasil diproses oleh Admin ${profilAdmin.nama}!`);
});

// Render Fitur 5: Rekap Penggajian
function renderTabelGaji() {
  const tbody = document.getElementById("tbody-gaji");
  tbody.innerHTML = "";

  const tunjanganMap = {
    "Crew Store": 350000,
    "Kasir": 450000,
    "Assistant Chief of Store (ACOS)": 950000,
    "Chief of Store (COS)": 1600000,
    "Area Coordinator": 2800000
  };

  const gajiPokok = 2328969;

  dataPegawai.forEach((p, i) => {
    const tunjangan = tunjanganMap[p.jabatan] || 350000;
    const total = gajiPokok + tunjangan;
    tbody.innerHTML += `
      <tr>
        <td>${i + 1}</td>
        <td>${p.nik}</td>
        <td>${p.nama}</td>
        <td>${p.jabatan}</td>
        <td>Rp ${gajiPokok.toLocaleString("id-ID")}</td>
        <td>Rp ${tunjangan.toLocaleString("id-ID")}</td>
        <td><strong>Rp ${total.toLocaleString("id-ID")}</strong></td>
      </tr>
    `;
  });
}

// CRUD Modal Pegawai
function bukaModalTambah() {
  document.getElementById("modal-title").innerText = "Tambah Pegawai Alfamart Kayu Putih";
  document.getElementById("form-pegawai").reset();
  document.getElementById("edit-index").value = "";
  document.getElementById("input-nik").value = `KP-24${String(dataPegawai.length + 1).padStart(3, "0")}`;
  document.getElementById("modal-pegawai").style.display = "flex";
}

function editPegawai(index) {
  const p = dataPegawai[index];
  document.getElementById("modal-title").innerText = "Edit Data Pegawai Alfamart Kayu Putih";
  document.getElementById("edit-index").value = index;
  document.getElementById("input-nik").value = p.nik;
  document.getElementById("input-nama").value = p.nama;
  document.getElementById("input-jabatan").value = p.jabatan;
  document.getElementById("input-gerai").value = p.gerai;
  document.getElementById("input-status").value = p.status;
  document.getElementById("input-hp").value = p.hp;
  document.getElementById("modal-pegawai").style.display = "flex";
}

function tutupModal() {
  document.getElementById("modal-pegawai").style.display = "none";
}

document.getElementById("form-pegawai").addEventListener("submit", e => {
  e.preventDefault();
  const editIndex = document.getElementById("edit-index").value;
  const objPegawai = {
    nik: document.getElementById("input-nik").value,
    nama: document.getElementById("input-nama").value,
    jabatan: document.getElementById("input-jabatan").value,
    gerai: document.getElementById("input-gerai").value,
    status: document.getElementById("input-status").value,
    hp: document.getElementById("input-hp").value,
    shift: "Shift 1 (07:00 - 15:00)",
    kehadiran: "Hadir"
  };

  if (editIndex === "") {
    dataPegawai.push(objPegawai);
  } else {
    objPegawai.shift = dataPegawai[editIndex].shift;
    objPegawai.kehadiran = dataPegawai[editIndex].kehadiran;
    dataPegawai[editIndex] = objPegawai;
  }

  tutupModal();
  refreshAll();
});

function hapusPegawai(index) {
  if (confirm(`Yakin ingin menghapus data ${dataPegawai[index].nama}?`)) {
    dataPegawai.splice(index, 1);
    refreshAll();
  }
}

// Fitur Cetak Laporan
function cetakLaporan() {
  window.print();
}

// Event Pencarian & Filter
document.getElementById("search-input").addEventListener("input", renderTabelPegawai);
document.getElementById("filter-gerai").addEventListener("change", renderTabelPegawai);
document.getElementById("search-absensi").addEventListener("input", renderTabelAbsensi);

function refreshAll() {
  populateDropdowns();
  renderDashboard();
  renderTabelPegawai();
  renderTabelAbsensi();
  renderTabelMutasi();
  renderTabelGaji();
}

// Jalankan Saat Halaman Dimuat
initData70Pegawai();
refreshAll();

if (sessionStorage.getItem("alfa_kp_logged_in") === "true") {
  tampilkanAplikasi();
}