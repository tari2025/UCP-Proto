
/* ==========================================================
   SISTEM MANAJEMEN ANTREAN APLIKASI
   UNIVERSITAS MANDALA
   ROLE: TIM ANALISIS
   FRONTEND SIMULATION - TANPA BACKEND
========================================================== */


/* ==========================================================
   1. AUTENTIKASI ROLE
========================================================== */

const userRole = localStorage.getItem("userRole");

if (userRole && userRole !== "analisis") {
    window.location.href = "../../index.html";
}


/* ==========================================================
   2. KONFIGURASI LOCAL STORAGE
========================================================== */

const STORAGE_KEYS = {
    applications: "mandalaAnalystApplications",
    drafts: "mandalaAnalystDrafts",
    profile: "mandalaAnalystProfile",
    password: "analystPassword",
    clientRequests: "mandalaClientRequests",
    clientNotifications: "mandalaClientNotifications"
};


/* ==========================================================
   3. DATA DUMMY PENGAJUAN
========================================================== */

const initialApplications = [
    {
        id: 1,
        name: "Portal Alumni",
        unit: "Humas",
        status: "Menunggu Review",
        viewed: false,
        pic: "Bu Rina",
        contact: "0812-3456-7890",
        deadline: "28-01-2026",
        purpose: "Tracer study & jejaring alumni",
        users: "Alumni",
        description: "Aplikasi untuk membantu proses kerja unit.",
        documents: [
            {
                label: "Surat Permohonan Resmi",
                name: "surat-permohonan.pdf"
            },
            {
                label: "Lampiran Proses Bisnis",
                name: "proses-bisnis.png"
            },
            {
                label: "Lampiran Pendukung",
                name: "mockup.jpg"
            },
            {
                label: "Lampiran Pendukung",
                name: "data-alumni.xlsx"
            }
        ],
        note: "",
        urgency: "",
        decision: "",
        readiness: []
    },

    {
        id: 2,
        name: "Portal Peminjaman Ruang",
        unit: "Biro Akademik",
        status: "Menunggu Review",
        viewed: true,
        pic: "PIC Akademik",
        contact: "081234567890",
        deadline: "10-12-2026",
        purpose: "Peminjaman ruang",
        users: "Mahasiswa dan dosen",
        description: "Portal pengajuan peminjaman ruang.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-peminjaman-ruang.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-peminjaman.png" }
        ],
        note: "Menunggu pemeriksaan kelengkapan dokumen dan kejelasan alur persetujuan peminjaman.",
        urgency: "medium",
        decision: "Menunggu Review",
        readiness: ["Kelengkapan"]
    },

    {
        id: 3,
        name: "Sistem Pengajuan Penelitian",
        unit: "LPPM",
        status: "Perlu Revisi",
        viewed: true,
        pic: "PIC LPPM",
        contact: "lppm@mandala.ac.id",
        deadline: "20-12-2026",
        purpose: "Pengajuan penelitian",
        users: "Dosen",
        description: "Sistem pengajuan penelitian secara online.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-penelitian.pdf" },
            { label: "Lampiran Proses Bisnis", name: "proses-penelitian.png" },
            { label: "Lampiran Pendukung", name: "proposal-penelitian.pdf" }
        ],
        note: "Mohon lengkapi dokumen proses bisnis.",
        revisionNote: "Mohon lengkapi dokumen proses bisnis.",
        urgency: "",
        decision: "Perlu Revisi",
        readiness: []
    },

    {
        id: 4,
        name: "Portal Layanan Praktikum",
        unit: "Fakultas Teknik",
        status: "Siap Dikerjakan",
        viewed: true,
        pic: "PIC Praktikum",
        contact: "praktikum@mandala.ac.id",
        deadline: "20-12-2026",
        purpose: "Layanan praktikum",
        users: "Mahasiswa",
        description: "Portal layanan kegiatan praktikum.",
        documents: [],
        note: "",
        urgency: "medium",
        decision: "Siap Dikerjakan",
        readiness: [
            "Kelengkapan",
            "Kejelasan Kebutuhan",
            "Kejelasan Proses Bisnis"
        ]
    },

    {
        id: 5,
        name: "Portal Inventaris Laboratorium",
        unit: "Fakultas Teknik",
        status: "Selesai",
        viewed: true,
        pic: "PIC Laboratorium",
        contact: "lab@mandala.ac.id",
        deadline: "20-12-2026",
        purpose: "Inventaris laboratorium",
        users: "Laboran",
        description: "Portal pengelolaan inventaris laboratorium.",
        documents: [],
        note: "",
        urgency: "high",
        decision: "Siap Dikerjakan",
        readiness: []
    },

    {
        id: 6,
        name: "Aplikasi Perpus",
        unit: "Humas",
        status: "Sudah direview",
        viewed: true,
        pic: "PIC Perpustakaan",
        contact: "perpus@mandala.ac.id",
        deadline: "20-12-2026",
        purpose: "Pengelolaan perpustakaan",
        users: "Mahasiswa",
        description: "Aplikasi pengelolaan perpustakaan.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-perpus.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-perpus.png" },
            { label: "Lampiran Pendukung", name: "katalog-buku.xlsx" }
        ],
        note: "Pengajuan telah direview. Fitur pencarian katalog, peminjaman, pengembalian, dan pengelolaan data buku sudah dijelaskan.",
        urgency: "low",
        decision: "Selesai",
        readiness: ["Kelengkapan", "Kejelasan Kebutuhan", "Kejelasan Proses Bisnis"]
    }
];


/* ==========================================================
   4. LOAD DAN SAVE DATA PENGAJUAN
========================================================== */

function loadApplications() {

    try {

        const saved = localStorage.getItem(
            STORAGE_KEYS.applications
        );

        if (saved) {

            const parsed = JSON.parse(saved);

            if (Array.isArray(parsed)) {
                return parsed;
            }

        }

    } catch (error) {

        console.error("Gagal membaca data pengajuan:", error);

    }

    return initialApplications.map(item => ({
        ...item,
        documents: item.documents.map(document => ({ ...document })),
        readiness: [...item.readiness]
    }));

}


let applications = loadApplications();

// Pengajuan contoh tambahan. Gunakan identitas stabil dan ID yang tidak
// bentrok agar contoh juga muncul pada browser yang memakai data revisi lama.
const additionalUnreadDemoApplications = [
    {
        demoKey: "demo-v10-konsultasi-akademik",
        name: "Sistem Reservasi Konsultasi Akademik",
        unit: "Biro Akademik",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Akademik",
        contact: "akademik@mandala.ac.id",
        deadline: "15-01-2027",
        purpose: "Mempermudah penjadwalan konsultasi akademik mahasiswa dengan dosen pembimbing.",
        users: "Mahasiswa dan dosen pembimbing akademik",
        description: "Aplikasi pemilihan jadwal konsultasi, persetujuan reservasi, dan riwayat konsultasi akademik.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-konsultasi-akademik.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-reservasi-konsultasi.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-v10-layanan-alumni",
        name: "Portal Layanan Legalisasi Ijazah",
        unit: "Biro Akademik",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Layanan Akademik",
        contact: "layanan.akademik@mandala.ac.id",
        deadline: "31-01-2027",
        purpose: "Mempermudah pengajuan legalisasi ijazah oleh alumni secara online.",
        users: "Alumni dan petugas layanan akademik",
        description: "Portal permohonan legalisasi dokumen dengan unggahan berkas, verifikasi dan pelacakan status permohonan.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-layanan-legalisasi.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-legalisasi-ijazah.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-v10-pendaftaran-seminar",
        name: "Sistem Pendaftaran Seminar Kampus",
        unit: "Kemahasiswaan",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Kemahasiswaan",
        contact: "kemahasiswaan@mandala.ac.id",
        deadline: "12-02-2027",
        purpose: "Mengelola pendaftaran peserta seminar dan daftar kehadiran.",
        users: "Mahasiswa dan panitia kegiatan kampus",
        description: "Aplikasi pendaftaran seminar, konfirmasi peserta, presensi, dan pengelolaan sertifikat kegiatan.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-pendaftaran-seminar.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-pendaftaran-seminar.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-cuti-akademik",
        name: "Sistem Pengajuan Cuti Akademik",
        unit: "Biro Akademik",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Akademik",
        contact: "akademik@mandala.ac.id",
        deadline: "15-02-2027",
        purpose: "Digitalisasi pengajuan dan persetujuan cuti akademik",
        users: "Mahasiswa dan staf akademik",
        description: "Sistem untuk mengajukan cuti akademik, mengunggah persyaratan, dan memantau proses persetujuan.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-cuti-akademik.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-cuti-akademik.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-pengaduan-fasilitas",
        name: "Portal Pengaduan Fasilitas",
        unit: "Sarana dan Prasarana",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Sarana dan Prasarana",
        contact: "sarpras@mandala.ac.id",
        deadline: "28-02-2027",
        purpose: "Pencatatan pengaduan dan pemantauan perbaikan fasilitas kampus",
        users: "Mahasiswa, dosen, dan petugas fasilitas",
        description: "Portal pelaporan kerusakan fasilitas kampus dengan foto, lokasi, dan riwayat tindak lanjut.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-pengaduan-fasilitas.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-pengaduan-fasilitas.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-peminjaman-peralatan-laboratorium",
        name: "Portal Peminjaman Peralatan Laboratorium",
        unit: "Fakultas Teknik",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Laboratorium",
        contact: "laboratorium@mandala.ac.id",
        deadline: "20-02-2027",
        purpose: "Mempermudah permohonan peminjaman dan pengembalian peralatan laboratorium.",
        users: "Mahasiswa, dosen, dan pengelola laboratorium",
        description: "Aplikasi untuk melihat ketersediaan alat, mengajukan pinjaman, serta mencatat persetujuan dan pengembalian alat.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-peminjaman-peralatan-laboratorium.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-peminjaman-peralatan-laboratorium.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    },
    {
        demoKey: "demo-pengajuan-izin-kegiatan-mahasiswa",
        name: "Sistem Pengajuan Izin Kegiatan Mahasiswa",
        unit: "Kemahasiswaan",
        status: "Menunggu Review",
        viewed: false,
        pic: "PIC Kemahasiswaan",
        contact: "kemahasiswaan@mandala.ac.id",
        deadline: "25-02-2027",
        purpose: "Mempermudah pengajuan dan pemantauan izin kegiatan mahasiswa secara digital.",
        users: "Mahasiswa, pengurus organisasi, dan staf kemahasiswaan",
        description: "Sistem pengajuan izin kegiatan, unggah proposal, pemeriksaan persyaratan, serta pelacakan hasil persetujuan.",
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-pengajuan-izin-kegiatan.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-pengajuan-izin-kegiatan.pdf" }
        ],
        note: "", urgency: "", decision: "", readiness: []
    }
];

for (const demo of additionalUnreadDemoApplications) {
    if (applications.some(item => item.demoKey === demo.demoKey)) continue;
    const id = Math.max(0, ...applications.map(item => Number(item.id) || 0)) + 1;
    applications.push({ ...demo, id });
}


// Migrasi data dummy lama: lengkapi dokumen dan hasil review yang sebelumnya kosong.
const completedDemoDefaults = {
    5: {
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-inventaris.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-inventaris.png" },
            { label: "Lampiran Pendukung", name: "daftar-aset.xlsx" }
        ],
        note: "Pengajuan telah diperiksa. Seluruh kebutuhan inventaris, alur pencatatan, dan hak akses telah dijelaskan dengan baik.",
        urgency: "high",
        decision: "Selesai",
        readiness: ["Kelengkapan", "Kejelasan Kebutuhan", "Kejelasan Proses Bisnis"]
    },
    6: {
        documents: [
            { label: "Surat Permohonan Resmi", name: "surat-perpus.pdf" },
            { label: "Lampiran Proses Bisnis", name: "alur-perpus.png" },
            { label: "Lampiran Pendukung", name: "katalog-buku.xlsx" }
        ],
        note: "Pengajuan telah direview. Fitur pencarian katalog, peminjaman, pengembalian, dan pengelolaan data buku sudah dijelaskan.",
        urgency: "low",
        decision: "Selesai",
        readiness: ["Kelengkapan", "Kejelasan Kebutuhan", "Kejelasan Proses Bisnis"]
    }
};
applications = applications.map(item => {
    const defaults = completedDemoDefaults[item.id];
    if (defaults && !item.clientRequestId && ["Selesai", "Sudah direview"].includes(item.status)) {
        return {
            ...item,
            documents: Array.isArray(item.documents) && item.documents.length ? item.documents : defaults.documents,
            note: item.note || defaults.note,
            urgency: item.urgency || defaults.urgency,
            decision: item.decision || defaults.decision,
            readiness: Array.isArray(item.readiness) && item.readiness.length ? item.readiness : defaults.readiness
        };
    }
    if (!item.clientRequestId && (!Array.isArray(item.documents) || item.documents.length === 0)) {
        item.documents = [
            { label: "Surat Permohonan Resmi", name: `surat-pengajuan-${item.id}.pdf` },
            { label: "Lampiran Proses Bisnis", name: `alur-proses-${item.id}.png` }
        ];
    }
    return item;
});
localStorage.setItem(STORAGE_KEYS.applications, JSON.stringify(applications));


function saveApplications() {

    try {

        localStorage.setItem(
            STORAGE_KEYS.applications,
            JSON.stringify(applications)
        );

    } catch (error) {

        console.error("Gagal menyimpan pengajuan:", error);

        showToast(
            "error",
            "Data pengajuan gagal disimpan."
        );

    }

}


function clientRequestsFromStorage() {
    return mandalaReadClientRequests();
}

function clientDocuments(files = {}) {
    return mandalaAttachments.keys.flatMap(key =>
        mandalaAttachments.normalize(files?.[key]).map(file => ({
            ...file, category: key, label: mandalaAttachments.labels[key]
        }))
    );
}

function clientMatch(application, records) {
    if (application.clientRequestId != null) {
        return records.find(item => Number(item.id) === Number(application.clientRequestId));
    }
    return records.find(item => normalizeText(item.name) === normalizeText(application.name) && item.status !== "Draf");
}

function syncIncomingClientRequests() {
    const clientRequests = clientRequestsFromStorage();
    // Koreksi salinan pengajuan yang sudah tersimpan, tanpa mengubah status/isi pengajuan lain.
    for (const app of applications) {
        mandalaRenameDeniApplication(app);
        if (app.name === mandalaRevisionDemo.name
            && app.status === "Perlu Revisi"
            && Number(app.submissionVersion) === 2
            && app.previousSubmission && !app.clientSubmittedAt && !app.reviewedAt) {
            app.status = "Menunggu Review";
            if (app.decision === "Perlu Revisi") app.decision = "";
        }
    }
    for (const request of clientRequests) {
        if (request.status === "Draf") continue;
        let app = applications.find(item => item.clientRequestId != null && Number(item.clientRequestId) === Number(request.id));
        if (!app) app = applications.find(item => item.clientRequestId == null && normalizeText(item.name) === normalizeText(request.name));
        const firstLink = !app || app.clientRequestId == null;
        if (!app) {
            const id = Math.max(0, ...applications.map(item => Number(item.id) || 0)) + 1;
            app = { id, viewed: request.status !== "Menunggu Review", readiness: [], note: "", urgency: "", decision: "" };
            applications.push(app);
        }
        app.clientRequestId = request.id;
        const newSubmission = Boolean(request.submittedAt && request.submittedAt !== app.clientSubmittedAt);
        if (!firstLink && !newSubmission) continue;
        for (const key of ["name", "unit", "pic", "contact", "deadline", "purpose", "users", "description"]) {
            app[key] = request[key] || "";
        }
        app.documents = clientDocuments(request.files);
        app.status = request.status;
        app.clientSubmittedAt = request.submittedAt || "";
        app.submissionVersion = request.submissionVersion || 1;
        app.previousSubmission = request.previousSubmission || null;
        app.revisionNote = request.revisionNote || "";
        if (newSubmission) {
            app.viewed = false;
            app.note = "";
            app.urgency = "";
            app.decision = "";
            app.readiness = [];
            clearAssessmentDraft(app.id);
        } else {
            app.note = request.revisionNote || app.note || "";
            if (["Perlu Revisi", "Siap Dikerjakan"].includes(request.status)) app.decision = request.status;
        }
    }
    saveApplications();
}

function clearAssessmentDraft(applicationId) {
    try {
        const drafts = JSON.parse(localStorage.getItem(STORAGE_KEYS.drafts) || "[]");
        localStorage.setItem(STORAGE_KEYS.drafts, JSON.stringify(drafts.filter(item => Number(item.applicationId) !== Number(applicationId))));
    } catch (error) { console.warn(error); }
}

function hasAssessmentDraft(applicationId, mode) {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEYS.drafts) || "[]").some(item => Number(item.applicationId) === Number(applicationId) && item.mode === mode);
    } catch (_) { return false; }
}

/* ==========================================================
   5. DATA PROFIL TIM ANALISIS
========================================================== */

const defaultProfile = {
    fullName: "Tim Analisis Mandala",
    username: "analisis01",
    email: localStorage.getItem("userEmail") ||
        "analisis@mandala.ac.id",
    photo: ""
};


function loadProfile() {

    try {

        const saved = localStorage.getItem(
            STORAGE_KEYS.profile
        );

        if (saved) {

            return {
                ...defaultProfile,
                ...JSON.parse(saved)
            };

        }

    } catch (error) {

        console.error("Gagal membaca profil:", error);

    }

    return { ...defaultProfile };

}


let analystProfile = loadProfile();

let analystPassword =
    localStorage.getItem(STORAGE_KEYS.password) || "analisis123";


function saveProfile() {

    localStorage.setItem(
        STORAGE_KEYS.profile,
        JSON.stringify(analystProfile)
    );

}


/* ==========================================================
   6. STATE APLIKASI
========================================================== */

let activeApplicationId = null;
let currentReviewMode = "initial";

let previousComparisonData = null;
let latestComparisonData = null;

let currentDocumentName = "";


/* ==========================================================
   7. ELEMENT HTML
========================================================== */

const pages = {
    dashboard: document.getElementById("dashboardPage"),
    review: document.getElementById("reviewPage"),
    comparison: document.getElementById("comparisonPage"),
    notifications: document.getElementById("notificationsPage"),
    profile: document.getElementById("profilePage")
};

const navigation = document.getElementById("analystNavigation");

const navLinks = document.querySelectorAll(".analyst-nav-link");

const tableBody = document.getElementById("applicationTableBody");

const toastContainer = document.getElementById("toastContainer");


/* ==========================================================
   8. HELPER FUNCTIONS
========================================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


function getApplicationById(id) {

    return applications.find(
        item => Number(item.id) === Number(id)
    );

}


function normalizeText(value) {

    return String(value || "").trim().toLowerCase();

}


function getDateToday() {

    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${day}-${month}-${year}`;

}


/* ==========================================================
   9. TOAST POPUP VALIDASI
========================================================== */

function showToast(type, message, duration = 3500) {

    const toast = document.createElement("div");

    toast.className = `toast ${type}`;

    const icon = document.createElement("span");

    icon.className = "toast-icon";
    icon.textContent = type === "success" ? "✓" : "!";

    const text = document.createElement("span");

    text.className = "toast-message";
    text.textContent = message;

    const close = document.createElement("button");

    close.type = "button";
    close.className = "toast-close";
    close.textContent = "×";

    toast.append(icon, text, close);

    toastContainer.appendChild(toast);

    close.addEventListener("click", () => toast.remove());

    setTimeout(() => {

        if (toast.isConnected) {
            toast.remove();
        }

    }, duration);

}


function showConfirmToast(message, onConfirm) {

    const toast = document.createElement("div");

    toast.className = "toast confirm";

    const icon = document.createElement("span");

    icon.className = "toast-icon";
    icon.textContent = "!";

    const text = document.createElement("span");

    text.className = "toast-message";
    text.textContent = message;

    const actions = document.createElement("div");

    actions.className = "toast-actions";

    const yesButton = document.createElement("button");

    yesButton.type = "button";
    yesButton.textContent = "Ya";

    const cancelButton = document.createElement("button");

    cancelButton.type = "button";
    cancelButton.textContent = "Batal";

    actions.append(yesButton, cancelButton);

    toast.append(icon, text, actions);

    toastContainer.appendChild(toast);

    yesButton.addEventListener("click", () => {

        toast.remove();
        onConfirm();

    });

    cancelButton.addEventListener("click", () => {

        toast.remove();

        showToast(
            "error",
            "Aksi dibatalkan."
        );

    });

}


/* ==========================================================
   10. NAVIGASI HALAMAN
========================================================== */

function showPage(pageName, updateUrl = true) {
    if (!pages[pageName]) pageName = "dashboard";
    const fragment = ["review", "comparison"].includes(pageName)
        ? "detail/" + activeApplicationId : pageName;
    if (updateUrl && location.hash !== "#" + fragment) {
        history.pushState(null, "", "#" + fragment);
    }
    Object.values(pages).forEach(page => page.classList.add("hidden"));
    pages[pageName].classList.remove("hidden");
    window.scrollTo(0, 0);
    navigation.classList.toggle("hidden", pageName !== "dashboard");
    if (pageName === "dashboard") {
        syncIncomingClientRequests();
        renderApplications();
        updateSummary();
    } else if (pageName === "notifications") {
        analystNotificationPage.render();
    }
}

// Satu menu saja: daftar seluruh pengajuan yang sudah dikirim.
navLinks.forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("applicationStatusFilter").value = "all";
        showPage("dashboard");
    });
});

// Profil
createMandalaProfileMenu({triggerId: "profileBtn", onSettings: () => {
    renderProfile();
    showPage("profile");
}});

// Notifikasi dibuka langsung sebagai halaman penuh.
document.getElementById("notificationBtn").addEventListener("click", () => showPage("notifications"));

// Kembali ke Dashboard
document.querySelectorAll("[data-back-dashboard]")
    .forEach(button => {

        button.addEventListener("click", () => {

            showPage("dashboard");

        });

    });


/* ==========================================================
   11. MODAL MANAGEMENT
========================================================== */

function openModal(id) {

    document.getElementById(id).classList.remove("hidden");

}


function closeModal(id) {

    document.getElementById(id).classList.add("hidden");

}


document.querySelectorAll("[data-close]").forEach(button => {

    button.addEventListener("click", () => {

        button.closest(".modal-overlay").classList.add("hidden");

    });

});


document.querySelectorAll(".modal-overlay").forEach(overlay => {

    overlay.addEventListener("click", event => {

        if (event.target === overlay) {
            overlay.classList.add("hidden");
        }

    });

});


/* ==========================================================
   12. DASHBOARD SUMMARY
========================================================== */

function updateSummary() {
    document.getElementById("allCount").textContent = applications.length;
    document.getElementById("unseenCount").textContent = applications.filter(item => !item.viewed).length;
    document.getElementById("revisionCount").textContent = applications.filter(item => item.status === "Perlu Revisi").length;
    document.getElementById("readyCount").textContent = applications.filter(item => item.status === "Siap Dikerjakan").length;
}

/* ==========================================================
   13. DASHBOARD - ACTION BUTTON
========================================================== */

function getApplicationAction(application) {
    if (["Menunggu Review", "Perlu Revisi"].includes(application.status)) {
        const comparison = Boolean(application.previousSubmission);
        const hasDraft = hasAssessmentDraft(application.id, comparison ? "comparison" : "initial");
        return {
            label: "Lihat",
            action: comparison ? "comparison" : "review",
            title: hasDraft ? "Lanjutkan draf penilaian" : comparison ? "Tinjau revisi pengajuan" : application.status === "Perlu Revisi" ? "Lihat pengajuan dan revisi catatan" : "Lihat pengajuan",
            primary: false
        };
    }
    return {
        label: "Lihat",
        action: "review-detail",
        title: application.status === "Perlu Revisi" ? "Lihat catatan revisi" : "Lihat detail penilaian",
        primary: false
    };
}

// Badge hanya menunjukkan tahap revisi; aksi Lihat tetap menggunakan alur lama.
function getRevisionBadge(application) {
    const hasPrevious = Boolean(application.previousSubmission);
    // Status Perlu Revisi berarti masih menunggu kiriman perbaikan Client.
    if (application.status === "Perlu Revisi") {
        return {
            label: "Belum Direvisi",
            type: "pending",
            title: "Menunggu Client mengirim hasil perbaikan."
        };
    }
    if (hasPrevious) {
        const version = Number(application.submissionVersion);
        const revisionNumber = Number.isInteger(version) && version >= 2 ? version - 1 : 1;
        return {
            label: `Revisi ke-${revisionNumber}`,
            type: "submitted",
            title: "Pengajuan telah dikirim kembali dan memiliki versi sebelumnya."
        };
    }
    return {
        label: "Pengajuan Awal",
        type: "initial",
        title: "Pengajuan pertama, belum memiliki riwayat revisi."
    };
}

/* ==========================================================
   14. RENDER TABEL PENGAJUAN
========================================================== */

function renderApplications() {

    tableBody.innerHTML = "";

    const keyword = document.getElementById("applicationSearch")
        .value.toLowerCase().trim();

    const statusFilter = document.getElementById(
        "applicationStatusFilter"
    ).value;


    const filtered = applications.filter(application => {

        const matchKeyword =
            normalizeText(application.name).includes(keyword) ||
            normalizeText(application.unit).includes(keyword);

        const matchStatus = statusFilter === "all" ||
            (statusFilter === "unseen" ? !application.viewed : application.status === statusFilter);

        return matchKeyword && matchStatus;

    });


    // Pengajuan yang belum dilihat berada di atas. Tiga pengajuan contoh baru
    // berada paling atas saat pertama dibuka, tanpa mereset status dilihat.
    const newSampleOrder = additionalUnreadDemoApplications.slice(0, 3).map(item => item.demoKey);
    const rank = item => {
        if (item.viewed) return 10;
        const demoRank = newSampleOrder.indexOf(item.demoKey);
        return demoRank < 0 ? 3 : demoRank;
    };
    filtered.sort((a, b) => {
        const isDone = item => /selesai/i.test(String(item.status || ""));
        const completedOrder = Number(isDone(a)) - Number(isDone(b));
        return completedOrder || rank(a) - rank(b);
    });

    document.querySelectorAll("[data-summary-filter]").forEach(card => {
        card.setAttribute("aria-pressed", String(card.dataset.summaryFilter === statusFilter));
    });

    const statusClasses = {
        "Menunggu Review": "waiting",
        "Perlu Revisi": "revision",
        "Siap Dikerjakan": "ready",
        "Selesai": "completed",
        "Sudah direview": "reviewed"
    };

    filtered.forEach(application => {

        const row = document.createElement("tr");

        const action = getApplicationAction(application);
        const revisionBadge = getRevisionBadge(application);

        const viewedText = application.viewed
            ? "Sudah Dilihat"
            : "Belum Dilihat";


        row.innerHTML = `
            <td class="application-name">
                ${escapeHTML(application.name)}
                ${revisionBadge.type !== "initial" ? `
                    <span class="revision-history-badge revision-history-badge--${revisionBadge.type}"
                          title="${escapeHTML(revisionBadge.title)}">${escapeHTML(revisionBadge.label)}</span>
                ` : ""}
            </td>

            <td>
                ${escapeHTML(application.unit)}
            </td>

            <td>
                <span class="table-status status-${statusClasses[application.status] || "other"}">
                    ${escapeHTML(application.status)}
                </span>
            </td>

            <td>
                <span class="view-status ${application.viewed ? "viewed" : "unviewed"}">
                    ${viewedText}
                </span>
            </td>

            <td>
                <button
                    class="table-action-button ${action.primary ? "primary" : ""}"
                    data-action="${action.action}"
                    data-id="${application.id}"
                    title="${escapeHTML(action.title)}"
                    aria-label="Lihat ${escapeHTML(application.name)}">
                    ${action.label}
                </button>
            </td>
        `;

        tableBody.appendChild(row);

    });


    document.getElementById("applicationEmpty").style.display =
        filtered.length === 0 ? "block" : "none";

}


// Search
document.getElementById("applicationSearch")
    .addEventListener("input", renderApplications);


// Filter
document.getElementById("applicationStatusFilter").addEventListener("change", renderApplications);

// Kartu ringkasan berfungsi sebagai filter yang sinkron dengan dropdown.
document.querySelectorAll("[data-summary-filter]").forEach(card => {
    card.addEventListener("click", () => {
        document.getElementById("applicationStatusFilter").value = card.dataset.summaryFilter;
        document.getElementById("applicationSearch").value = "";
        renderApplications();
    });
});

/* ==========================================================
   15. BUKA DETAIL REVIEW
========================================================== */

function openReview(applicationId, readOnly = false, updateUrl = true) {

    const application = getApplicationById(applicationId);

    if (!application) {

        showToast(
            "error",
            "Data pengajuan tidak ditemukan."
        );

        return;

    }

    activeApplicationId = application.id;

    currentReviewMode = readOnly ? "read-only" : "initial";

    application.viewed = true;

    saveApplications();

    document.getElementById("reviewApplicationTitle")
        .textContent = application.name;


    renderReviewInformation(application);

    renderReviewDocuments(application);

    resetReviewForm();

    setReviewReadOnly(readOnly);
    if (!readOnly) {
        fillAssessmentFromApplication(application);
        loadAssessmentDraft("");
    }
    updateAssessmentGuidance("review");
    document.getElementById("reviewPageSubtitle").textContent = readOnly
        ? "Detail pengajuan · Lihat hasil penilaian yang telah dikirim."
        : "Status: " + application.status + " · Data Client hanya dapat dilihat. Isi hasil penilaian, lalu simpan atau kirim.";
    showPage("review", updateUrl);

}


// Isi informasi pengajuan
function renderReviewInformation(application) {

    const fields = [
        ["Nama aplikasi", application.name],
        ["Unit pengusul", application.unit],
        ["Nama PIC", application.pic],
        ["Kontak PIC", application.contact],
        ["Deadline", application.deadline],
        ["Tujuan aplikasi", application.purpose],
        ["Calon pengguna", application.users],
        ["Deskripsi aplikasi", application.description]
    ];

    const tbody = document.getElementById(
        "reviewInformationBody"
    );

    tbody.innerHTML = "";

    fields.forEach(([label, value]) => {
        const row = document.createElement("tr");
        row.innerHTML = `<td>${escapeHTML(label)}</td><td class="readonly-review-value">${escapeHTML(value || "-")}</td>`;
        tbody.appendChild(row);
    });
}

// Isi dokumen pengajuan
function renderReviewDocuments(application, listId = "reviewDocumentList") {

    const list = document.getElementById(listId);

    list.innerHTML = "";

    const documents = application.documents || [];

    if (documents.length === 0) {

        list.innerHTML = `
            <p class="section-description">
                Belum ada dokumen pengajuan.
            </p>
        `;

        return;

    }

    documents.forEach(doc => {

        const row = document.createElement("div");

        row.className = "document-row";

        const label = escapeHTML(doc.label);
        const name = escapeHTML(doc.name);
        const id = escapeHTML(doc.id || "");

        row.innerHTML = `
            <div class="document-information">
                <span>${label}</span>
                <strong>${name}</strong>
            </div>

            <button class="secondary-button document-preview"
                    data-file="${name}" data-file-id="${id}">
                Lihat
            </button>

            <button class="secondary-button document-download"
                    data-file="${name}" data-file-id="${id}">
                Unduh
            </button>
        `;

        list.appendChild(row);

    });

}


// Atur mode baca saja
function setReviewReadOnly(readOnly) {

    const elements = [
        document.getElementById("reviewNotes"),
        document.getElementById("reviewUrgency"),
        document.getElementById("reviewDecision")
    ];

    elements.forEach(element => {
        element.disabled = readOnly;
    });

    document.querySelectorAll(".readiness-check")
        .forEach(check => {
            check.disabled = readOnly;
        });

    document.getElementById("reviewAiBtn")
        .disabled = readOnly;

    document.getElementById("autoAnalysisBtn")
        .disabled = readOnly;

    document.getElementById("submitReviewBtn")
        .classList.toggle("hidden", readOnly);

    document.getElementById("saveReviewDraftBtn")
        .classList.toggle("hidden", readOnly);

    document.getElementById("cancelReviewBtn").classList.toggle("hidden", readOnly);

    if (readOnly) fillAssessmentFromApplication(getApplicationById(activeApplicationId));
}

function fillAssessmentFromApplication(application) {
    if (!application) return;
    document.getElementById("reviewNotes").value = application.note || application.revisionNote || "";
    document.getElementById("reviewUrgency").value = application.urgency || "";
    const select = document.getElementById("reviewDecision");
    select.querySelectorAll("[data-history-option]").forEach(option => option.remove());
    const decision = application.decision || (application.status === "Menunggu Review" ? "" : application.status);
    if (decision && !Array.from(select.options).some(option => option.value === decision)) {
        const option = new Option(decision, decision);
        option.dataset.historyOption = "true";
        option.disabled = true;
        select.add(option);
    }
    select.value = decision;
    document.querySelectorAll(".readiness-check").forEach(check => {
        check.checked = (application.readiness || []).includes(check.value);
        updateReadinessLabel(check);
    });
}

/* ==========================================================
   16. EVENT TOMBOL DASHBOARD
========================================================== */

function openAnalystApplication(applicationId, updateUrl = true) {
    const application = getApplicationById(applicationId);
    if (!application) {
        showToast("error", "Pengajuan tidak ditemukan.");
        showPage("dashboard", updateUrl);
        return;
    }
    const action = getApplicationAction(application).action;
    if (action === "comparison") openComparison(application.id, updateUrl);
    else openReview(application.id, action === "review-detail", updateUrl);
}
tableBody.addEventListener("click", event => {
    const button = event.target.closest("[data-action]");
    if (button) openAnalystApplication(button.dataset.id);
});

function openAnalystRoute() {
    const [page, id] = location.hash.slice(1).split("/");
    if (page === "detail" && id) {
        syncIncomingClientRequests();
        openAnalystApplication(id, false);
    } else if (page === "notifications") showPage("notifications", false);
    else if (page === "profile") {
        renderProfile();
        showPage("profile", false);
    } else showPage("dashboard", false);
}
window.addEventListener("popstate", openAnalystRoute);

const analystNotificationPage = createMandalaNotificationPage({
    key: "mandalaAnalystNotifications",
    defaults: [
        {id: "new-app", title: "Pengajuan Baru Menunggu Review", description: "Portal Alumni telah masuk ke antrean dan siap diperiksa.", date: "Hari ini, 09:15", unread: true, clientRequestId: 1},
        {id: "revision-sent", title: "Pengajuan Perlu Revisi", description: "Peminjaman Ruang Kelas menunggu perbaikan dari Client.", date: "Kemarin, 14:10", unread: false, clientRequestId: 2},
        {id: "system-a", title: "Pengingat Review", description: "Pastikan keputusan dan penilaian kesiapan sesuai sebelum mengirim hasil review.", date: "15 Desember 2026", unread: false}
    ],
    requestId: item => item.clientRequestId ?? (item.id === "new-app" ? 1 : item.id === "revision-sent" ? 2 : null),
    actionText: "Lihat pengajuan →",
    badgeId: "notificationCount",
    onOpen: id => {
        syncIncomingClientRequests();
        const application = applications.find(item => Number(item.clientRequestId) === Number(id));
        if (application) openAnalystApplication(application.id);
        else showToast("error", "Pengajuan belum tersedia.");
    },
    onBack: () => showPage("dashboard"),
    toast: showToast
});

// Batalkan perubahan penilaian yang belum disimpan, tanpa menghapus draf tersimpan.
for (const id of ["cancelReviewBtn", "cancelComparisonBtn"]) {
    document.getElementById(id).addEventListener("click", () => {
        showConfirmToast("Batalkan perubahan penilaian yang belum disimpan?", () => {
            showPage("dashboard");
            showToast("success", "Penilaian dibatalkan.");
        });
    });
}

/* ==========================================================
   17. RESET FORM PENILAIAN
========================================================== */

function resetReviewForm() {

    document.getElementById("reviewNotes").value = "";
    document.getElementById("reviewUrgency").value = "";
    document.getElementById("reviewDecision").value = "";

    document.querySelectorAll(".readiness-check")
        .forEach(check => {

            check.checked = false;

            updateReadinessLabel(check);

        });

}


/* ==========================================================
   18. PENILAIAN KESIAPAN
========================================================== */

function updateReadinessLabel(checkbox) {

    const item = checkbox.closest(".readiness-item");

    const label = item.querySelector("small");

    if (checkbox.checked) {

        label.textContent = "Sudah sesuai";

        item.classList.add("checked");

    } else {

        label.textContent = "Belum sesuai";

        item.classList.remove("checked");

    }

}


// Panduan catatan mengikuti keputusan, bukan tampil wajib setiap saat.
function updateAssessmentGuidance(prefix) {
    const decision = document.getElementById(prefix + "Decision");
    const notes = document.getElementById(prefix + "Notes");
    const label = document.querySelector('label[for="' + prefix + 'Notes"]');
    const help = document.getElementById(prefix + "AssessmentHelp");
    const needsRevision = decision.value === "Perlu Revisi";
    const ready = decision.value === "Siap Dikerjakan";

    label.textContent = needsRevision
        ? "Catatan Perbaikan (wajib)"
        : ready ? "Catatan Perbaikan (opsional)" : "Catatan Perbaikan";

    notes.required = needsRevision && !decision.disabled;
    notes.placeholder = needsRevision
        ? "Tuliskan bagian yang perlu diperbaiki oleh Client."
        : "Isi jika ada catatan tambahan.";

    help.textContent = needsRevision
        ? "Isi catatan perbaikan untuk Client sebelum mengirim penilaian."
        : ready
            ? "Pastikan semua aspek sesuai dan rekomendasi urgensi terisi."
            : "Pilih keputusan analis sesuai hasil pemeriksaan.";

    help.hidden = decision.disabled;
}


// Berlaku untuk review awal maupun perbandingan pengajuan revisi.
for (const [prefix, selector] of [
    ["review", ".readiness-check"],
    ["comparison", ".comparison-readiness-check"]
]) {
    const decision = document.getElementById(prefix + "Decision");
    const checks = [...document.querySelectorAll(selector)];

    checks.forEach(checkbox => {
        checkbox.addEventListener("change", () => {
            updateReadinessLabel(checkbox);

            // Saat semua aspek ditandai sesuai, pilih keputusan persetujuan.
            // Analis tetap dapat mengganti keputusan secara manual.
            if (!decision.disabled && checks.length === 3 &&
                checks.every(check => check.checked)) {
                decision.value = "Siap Dikerjakan";
            }

            updateAssessmentGuidance(prefix);
        });
    });

    decision.addEventListener("change", () => updateAssessmentGuidance(prefix));
}


/* ==========================================================
   19. SIMULASI MANDALA AI
========================================================== */

document.getElementById("reviewAiBtn")
    .addEventListener("click", () => {

        const application = getApplicationById(
            activeApplicationId
        );

        if (!application) return;

        document.getElementById("reviewNotes").value =
            `1. Periksa kembali kelengkapan dokumen pengajuan ${application.name}.\n\n` +
            `2. Tinjau kejelasan kebutuhan aplikasi dan pengguna.\n\n` +
            `3. Pastikan proses bisnis telah dijelaskan dengan baik.\n\n` +
            `4. Lengkapi informasi yang masih belum sesuai sebelum aplikasi dikerjakan.`;

        document.getElementById("reviewUrgency").value = "medium";

        showToast(
            "success",
            "Ringkasan catatan analisis berhasil dibuat."
        );

    });


document.getElementById("autoAnalysisBtn")
    .addEventListener("click", () => {

        const application = getApplicationById(
            activeApplicationId
        );

        if (!application) return;

        document.getElementById("reviewNotes").value =
            `Hasil analisis untuk ${application.name}:\n\n` +
            `Perlu dilakukan pemeriksaan kelengkapan dokumen, kejelasan kebutuhan, ` +
            `dan kejelasan proses bisnis. Tinjau kembali informasi pengajuan sebelum keputusan akhir.`;

        document.getElementById("reviewUrgency").value = "medium";

        showToast(
            "success",
            "Auto-Isi Analisis AI berhasil dijalankan."
        );

    });


/* ==========================================================
   20. VALIDASI PENILAIAN
========================================================== */

function validateAssessment(prefix = "") {

    const comparison = prefix === "comparison";

    const notes = document.getElementById(
        comparison ? "comparisonNotes" : "reviewNotes"
    ).value.trim();

    const urgency = document.getElementById(
        comparison ? "comparisonUrgency" : "reviewUrgency"
    ).value;

    const decision = document.getElementById(
        comparison ? "comparisonDecision" : "reviewDecision"
    ).value;

    const checks = [
        ...document.querySelectorAll(
            comparison
                ? ".comparison-readiness-check"
                : ".readiness-check"
        )
    ];

    const readyCount = checks.filter(check => check.checked).length;


    if (!["Perlu Revisi", "Siap Dikerjakan"].includes(decision)) {

        showToast(
            "error",
            "Silakan pilih Keputusan Analis."
        );

        return null;

    }


    if (decision === "Perlu Revisi") {

        if (!notes) {

            showToast(
                "error",
                "Catatan Perbaikan wajib diisi untuk keputusan Perlu Revisi."
            );

            return null;

        }

    }


    if (decision === "Siap Dikerjakan") {

        if (!urgency) {

            showToast(
                "error",
                "Pilih rekomendasi urgensi terlebih dahulu."
            );

            return null;

        }

        if (readyCount !== 3) {

            showToast(
                "error",
                "Semua tiga aspek penilaian kesiapan harus dicentang."
            );

            return null;

        }

    }


    return {
        notes,
        urgency,
        decision,
        readiness: checks
            .filter(check => check.checked)
            .map(check => check.value)
    };

}


/* ==========================================================
   21. SINKRONISASI HASIL KE CLIENT
========================================================== */

function syncClientApplication(application, result) {

    try {

        const saved = localStorage.getItem(
            STORAGE_KEYS.clientRequests
        );

        if (!saved) return;

        const clientRequests = JSON.parse(saved);

        const clientApplication = clientMatch(application, clientRequests);

        if (!clientApplication || clientApplication.status === "Draf") return;


        clientApplication.status = result.decision;

        clientApplication.revisionNote =
            result.decision === "Perlu Revisi"
                ? result.notes
                : "";

        clientApplication.note =
            result.decision === "Perlu Revisi"
                ? "Ada catatan revisi"
                : "Sudah diperiksa Tim Analisis";


        localStorage.setItem(
            STORAGE_KEYS.clientRequests,
            JSON.stringify(clientRequests)
        );


        // Membuat notifikasi Client
        const savedNotifications = localStorage.getItem(
            STORAGE_KEYS.clientNotifications
        );

        const clientNotifications = savedNotifications
            ? JSON.parse(savedNotifications)
            : JSON.parse(JSON.stringify(mandalaInitialClientNotifications));

        clientNotifications.unshift({
            id: `analyst-${application.id}-${Date.now()}`,
            category: "pengajuan",
            title: result.decision === "Perlu Revisi"
                ? "Pengajuan Anda Perlu Revisi"
                : "Pengajuan Anda Siap Dikerjakan",
            description: result.decision === "Perlu Revisi"
                ? `Pengajuan "${application.name}" perlu direvisi. ${result.notes}`
                : `Pengajuan "${application.name}" telah lolos pemeriksaan analis dan siap dikerjakan.`,
            date: "Hari ini",
            unread: true,
            requestId: clientApplication.id
        });

        localStorage.setItem(
            STORAGE_KEYS.clientNotifications,
            JSON.stringify(clientNotifications)
        );

    } catch (error) {

        console.error("Sinkronisasi Client gagal:", error);

    }

}


/* ==========================================================
   22. KIRIM HASIL PENILAIAN
========================================================== */

function submitAssessment(result) {

    const application = getApplicationById(
        activeApplicationId
    );

    if (!application) {

        showToast(
            "error",
            "Data pengajuan tidak ditemukan."
        );

        return;

    }


    showConfirmToast(
        `Anda yakin ingin mengirim keputusan ${result.decision} untuk ${application.name}?`,
        () => {

            application.status = result.decision;

            application.viewed = true;

            application.note = result.notes;

            application.revisionNote =
                result.decision === "Perlu Revisi"
                    ? result.notes
                    : "";

            application.urgency = result.urgency;

            application.decision = result.decision;

            application.readiness = result.readiness;

            application.reviewedAt = new Date().toISOString();

            saveApplications();

            syncClientApplication(application, result);
            clearAssessmentDraft(application.id);

            showPage("dashboard");

            showToast(
                "success",
                `Hasil penilaian ${application.name} berhasil dikirim.`
            );

        }
    );

}


/* ==========================================================
   23. KIRIM HASIL REVIEW AWAL
========================================================== */

document.getElementById("submitReviewBtn")
    .addEventListener("click", () => {

        if (currentReviewMode === "read-only") {
            return;
        }

        const result = validateAssessment("");

        if (!result) return;

        submitAssessment(result);

    });


/* ==========================================================
   24. SIMPAN DRAF ANALISIS
========================================================== */

function saveAssessmentDraft(prefix = "") {

    const comparison = prefix === "comparison";

    const notes = document.getElementById(
        comparison ? "comparisonNotes" : "reviewNotes"
    ).value;

    const urgency = document.getElementById(
        comparison ? "comparisonUrgency" : "reviewUrgency"
    ).value;

    const decision = document.getElementById(
        comparison ? "comparisonDecision" : "reviewDecision"
    ).value;

    const checks = [
        ...document.querySelectorAll(
            comparison
                ? ".comparison-readiness-check"
                : ".readiness-check"
        )
    ];

    const draft = {
        applicationId: activeApplicationId,
        mode: prefix || "initial",
        notes,
        urgency,
        decision,
        readiness: checks
            .filter(check => check.checked)
            .map(check => check.value),
        savedAt: new Date().toISOString()
    };


    try {

        const drafts = JSON.parse(
            localStorage.getItem(STORAGE_KEYS.drafts) || "[]"
        );

        const existingIndex = drafts.findIndex(item =>
            item.applicationId === activeApplicationId &&
            item.mode === draft.mode
        );

        if (existingIndex >= 0) {

            drafts[existingIndex] = draft;

        } else {

            drafts.push(draft);

        }

        localStorage.setItem(
            STORAGE_KEYS.drafts,
            JSON.stringify(drafts)
        );

        showToast(
            "success",
            "Draf hasil analisis berhasil disimpan."
        );

    } catch (error) {

        showToast(
            "error",
            "Draf gagal disimpan."
        );

    }

}


document.getElementById("saveReviewDraftBtn")
    .addEventListener("click", () => {

        if (currentReviewMode === "read-only") return;

        saveAssessmentDraft("");

    });


/* ==========================================================
   25. LOAD DRAF ANALISIS
========================================================== */

function loadAssessmentDraft(prefix = "") {

    const comparison = prefix === "comparison";

    try {

        const drafts = JSON.parse(
            localStorage.getItem(STORAGE_KEYS.drafts) || "[]"
        );

        const draft = drafts.find(item =>
            item.applicationId === activeApplicationId &&
            item.mode === (prefix || "initial")
        );

        if (!draft) return false;

        document.getElementById(
            comparison ? "comparisonNotes" : "reviewNotes"
        ).value = draft.notes || "";

        document.getElementById(
            comparison ? "comparisonUrgency" : "reviewUrgency"
        ).value = draft.urgency || "";

        document.getElementById(
            comparison ? "comparisonDecision" : "reviewDecision"
        ).value = draft.decision || "";


        const checks = document.querySelectorAll(
            comparison
                ? ".comparison-readiness-check"
                : ".readiness-check"
        );

        checks.forEach(check => {

            check.checked = (draft.readiness || []).includes(check.value);

            updateReadinessLabel(check);

        });

        return true;

    } catch (error) {

        console.error("Gagal memuat draf:", error);

        return false;

    }

}


/* ==========================================================
   26. HALAMAN PERBANDINGAN REVISI
========================================================== */

function getComparisonData(application) {
    const map = (item, files) => ({
        applicationName: item.name, unit: item.unit, pic: item.pic, contact: item.contact,
        purpose: item.purpose, users: item.users, deadline: item.deadline,
        description: item.description, officialLetter: mandalaAttachments.names(files.officialLetter),
        businessProcess: mandalaAttachments.names(files.businessProcess), supporting: mandalaAttachments.names(files.supportingDocument)
    });
    const currentFiles = mandalaAttachments.normalizeAll();
    for (const doc of application.documents || []) {
        const key = doc.category || mandalaAttachments.keys.find(key => mandalaAttachments.labels[key] === doc.label);
        if (key && currentFiles[key]) currentFiles[key].push(doc);
    }
    return {
        previous: map(application.previousSubmission || application, application.previousSubmission?.files || currentFiles),
        latest: map(application, currentFiles)
    };
}

function openComparison(applicationId, updateUrl = true) {

    const application = getApplicationById(applicationId);

    if (!application) {

        showToast(
            "error",
            "Data pengajuan tidak ditemukan."
        );

        return;

    }

    activeApplicationId = application.id;

    currentReviewMode = "comparison";

    application.viewed = true;

    saveApplications();


    document.getElementById("comparisonApplicationTitle")
        .textContent = application.name;


    const comparisonData = getComparisonData(application);
    const version = application.submissionVersion || 2;
    document.getElementById("comparisonVersionTitle").textContent = `Perbandingan Pengajuan ke-${version - 1} vs ke-${version}`;
    document.getElementById("comparisonDocumentTitle").textContent = `Dokumen Terbaru · Pengajuan ke-${version}`;
    document.getElementById("previousVersionSelect").options[0].text = `Sebelumnya: Pengajuan ke-${version - 1}`;
    document.getElementById("previousVersionSelect").options[1].text = `Sebelumnya: Pengajuan ke-${version}`;
    document.getElementById("latestVersionSelect").options[0].text = `Terbaru: Pengajuan ke-${version}`;
    document.getElementById("latestVersionSelect").options[1].text = `Terbaru: Pengajuan ke-${version - 1}`;
    renderReviewDocuments(application, "comparisonDocumentList");

    previousComparisonData = comparisonData.previous;
    latestComparisonData = comparisonData.latest;


    // Reset versi
    document.getElementById("previousVersionSelect").value = "1";
    document.getElementById("latestVersionSelect").value = "2";


    // Reset form perbandingan
    document.getElementById("comparisonNotes").value = "";
    document.getElementById("comparisonUrgency").value = "";
    document.getElementById("comparisonDecision").value = "";

    document.querySelectorAll(".comparison-readiness-check")
        .forEach(check => {

            check.checked = false;

            updateReadinessLabel(check);

        });


    renderComparisonTable();

    document.getElementById("comparisonPageSubtitle").textContent =
        "Status: " + application.status + " · Bandingkan data Client (hanya lihat), lalu simpan atau kirim hasil penilaian.";
    if (application.status === "Perlu Revisi") {
        document.getElementById("comparisonNotes").value = application.note || application.revisionNote || "";
        document.getElementById("comparisonUrgency").value = application.urgency || "";
        document.getElementById("comparisonDecision").value = "Perlu Revisi";
        document.querySelectorAll(".comparison-readiness-check").forEach(check => {
            check.checked = (application.readiness || []).includes(check.value);
            updateReadinessLabel(check);
        });
    }
    loadAssessmentDraft("comparison");
    updateAssessmentGuidance("comparison");

    showPage("comparison", updateUrl);

}


/* ==========================================================
   27. RENDER TABEL PERBANDINGAN
========================================================== */

const comparisonFieldNames = {
    applicationName: "Nama aplikasi",
    unit: "Unit pengusul",
    pic: "Nama PIC",
    contact: "Kontak PIC",
    purpose: "Tujuan aplikasi",
    users: "Calon pengguna",
    deadline: "Deadline",
    description: "Deskripsi aplikasi",
    officialLetter: "Surat permohonan",
    businessProcess: "Proses bisnis",
    supporting: "Pendukung"
};


function renderComparisonTable() {

    if (!previousComparisonData || !latestComparisonData) {
        return;
    }

    const previousVersion =
        document.getElementById("previousVersionSelect").value;

    const latestVersion =
        document.getElementById("latestVersionSelect").value;

    const oldData =
        previousVersion === "1"
            ? previousComparisonData
            : latestComparisonData;

    const newData =
        latestVersion === "1"
            ? previousComparisonData
            : latestComparisonData;


    const tbody = document.getElementById("comparisonTableBody");

    tbody.innerHTML = "";

    let changed = 0;
    let unchanged = 0;


    Object.keys(comparisonFieldNames).forEach(key => {

        const oldValue = oldData[key] || "-";
        const newValue = newData[key] || "-";

        const isChanged = oldValue !== newValue;

        if (isChanged) {
            changed++;
        } else {
            unchanged++;
        }

        const row = document.createElement("tr");

        if (isChanged) {
            row.classList.add("changed-row");
        }

        row.innerHTML = `
            <td>${escapeHTML(comparisonFieldNames[key])}</td>
            <td class="readonly-review-value">${escapeHTML(oldValue)}</td>
            <td class="readonly-review-value">${escapeHTML(newValue)}</td>
        `;
        tbody.appendChild(row);

    });


    document.getElementById("changeCount").textContent =
        `${changed} berubah - ${unchanged} tetap`;

}


document.getElementById("previousVersionSelect")
    .addEventListener("change", renderComparisonTable);

document.getElementById("latestVersionSelect")
    .addEventListener("change", renderComparisonTable);


/* ==========================================================
   28. MANDALA AI - PERBANDINGAN
========================================================== */

document.getElementById("comparisonAiBtn")
    .addEventListener("click", () => {

        const application = getApplicationById(
            activeApplicationId
        );

        if (!application) return;

        document.getElementById("comparisonNotes").value =
            `Perbandingan pengajuan ${application.name}: ${Object.keys(comparisonFieldNames).filter(key => previousComparisonData[key] !== latestComparisonData[key]).map(key => comparisonFieldNames[key]).join(", ") || "tidak ada perubahan terdeteksi"}. Periksa kesesuaian perubahan dengan kebutuhan aplikasi.`;

        document.getElementById("comparisonUrgency").value = "medium";

        showToast(
            "success",
            "Ringkasan perubahan berhasil dibuat."
        );

    });


document.getElementById("comparisonAutoAnalysisBtn")
    .addEventListener("click", () => {

        const application = getApplicationById(
            activeApplicationId
        );

        if (!application) return;

        document.getElementById("comparisonNotes").value =
            `Pengajuan terbaru ${application.name}: ${Object.keys(comparisonFieldNames).filter(key => previousComparisonData[key] !== latestComparisonData[key]).map(key => comparisonFieldNames[key]).join(", ") || "tidak ada perubahan terdeteksi"}. Tinjau dokumen dan nilai semua aspek kesiapan sebelum mengambil keputusan.`;

        document.getElementById("comparisonUrgency").value = "medium";

        showToast(
            "success",
            "Auto-Isi Analisis AI berhasil dijalankan."
        );

    });


/* ==========================================================
   29. KIRIM HASIL PERBANDINGAN
========================================================== */

document.getElementById("submitComparisonBtn")
    .addEventListener("click", () => {

        const result = validateAssessment("comparison");

        if (!result) return;

        submitAssessment(result);

    });


document.getElementById("saveComparisonDraftBtn")
    .addEventListener("click", () => {

        saveAssessmentDraft("comparison");

    });


/* ==========================================================
   30. DOKUMEN - LIHAT DAN UNDUH
========================================================== */

document.addEventListener("click", function(event) {

    const previewButton = event.target.closest(".document-preview");

    const downloadButton = event.target.closest(".document-download");

    if (!previewButton && !downloadButton) return;

    const button = previewButton || downloadButton;

    currentDocumentName = button.dataset.file || "";
    if (button.dataset.fileId) {
        const entry = {id: button.dataset.fileId, name: currentDocumentName};
        mandalaAttachments.access(entry, Boolean(previewButton))
            .catch(error => showToast("error", error.message));
        return;
    }

    if (previewButton) {

        document.getElementById("documentModalContent").innerHTML = `
            <p><strong>Nama dokumen:</strong></p>
            <p>${escapeHTML(currentDocumentName)}</p>
            <p class="section-description">
                File asli belum tersedia.
                Dokumen dapat dilihat setelah sistem terhubung dengan penyimpanan file.
            </p>
        `;

        openModal("documentModal");

    } else {

        showToast(
            "error",
            `File ${currentDocumentName} belum tersedia untuk diunduh.`
        );

    }

});


/* ==========================================================
   31. PROFIL TIM ANALISIS
========================================================== */

function renderProfile() {

    document.getElementById("profileFullName").textContent =
        analystProfile.fullName;

    document.getElementById("profileUsername").textContent =
        analystProfile.username;

    document.getElementById("profileEmail").textContent =
        analystProfile.email;


    const headerAvatar = document.getElementById("headerAvatar");
    const profileAvatar = document.getElementById("profileAvatar");


    if (analystProfile.photo) {

        headerAvatar.innerHTML = "";

        const headerImage = document.createElement("img");

        headerImage.src = analystProfile.photo;
        headerImage.alt = "Foto Tim Analisis";

        headerAvatar.appendChild(headerImage);


        profileAvatar.innerHTML = "";

        const profileImage = document.createElement("img");

        profileImage.src = analystProfile.photo;
        profileImage.alt = "Foto profil Tim Analisis";

        profileAvatar.appendChild(profileImage);

    } else {

        headerAvatar.textContent = "TA";

        profileAvatar.innerHTML = `
            <svg viewBox="0 0 120 120" fill="none"
                 stroke="currentColor" stroke-width="7">
                <circle cx="60" cy="60" r="53"/>
                <circle cx="60" cy="43" r="18"/>
                <path d="M22 103c3-23 17-34 38-34s35 11 38 34"/>
            </svg>
        `;

    }

}


/* ==========================================================
   32. UBAH FOTO
========================================================== */

document.getElementById("changePhotoBtn")
    .addEventListener("click", () => {

        document.getElementById("profilePhotoInput").click();

    });


document.getElementById("profilePhotoInput")
    .addEventListener("change", function() {

        const file = this.files[0];

        if (!file) return;


        if (!file.type.startsWith("image/")) {

            showToast(
                "error",
                "File harus berupa gambar."
            );

            this.value = "";

            return;

        }


        if (file.size > 2 * 1024 * 1024) {

            showToast(
                "error",
                "Ukuran foto maksimal 2 MB."
            );

            this.value = "";

            return;

        }


        const reader = new FileReader();

        reader.onload = event => {

            analystProfile.photo = event.target.result;

            saveProfile();

            renderProfile();

            showToast(
                "success",
                "Foto profil berhasil diubah."
            );

        };

        reader.onerror = () => {

            showToast(
                "error",
                "Foto gagal dibaca."
            );

        };

        reader.readAsDataURL(file);

    });


/* ==========================================================
   33. UBAH PROFIL
========================================================== */

document.getElementById("editProfileBtn")
    .addEventListener("click", () => {

        document.getElementById("editFullName").value =
            analystProfile.fullName;

        document.getElementById("editUsername").value =
            analystProfile.username;

        document.getElementById("editEmail").value =
            analystProfile.email;

        openModal("profileModal");

    });


document.getElementById("profileForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("editFullName")
            .value.trim();

        const username = document.getElementById("editUsername")
            .value.trim();

        const email = document.getElementById("editEmail")
            .value.trim();


        if (!fullName || !username || !email) {

            showToast(
                "error",
                "Semua informasi profil wajib diisi."
            );

            return;

        }


        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            showToast(
                "error",
                "Format email tidak valid."
            );

            return;

        }


        analystProfile.fullName = fullName;
        analystProfile.username = username;
        analystProfile.email = email;

        saveProfile();

        renderProfile();

        closeModal("profileModal");

        showToast(
            "success",
            "Informasi profil berhasil diperbarui."
        );

    });


/* ==========================================================
   34. UBAH PASSWORD
========================================================== */

document.getElementById("changePasswordBtn")
    .addEventListener("click", () => {

        openModal("passwordModal");

    });


document.getElementById("passwordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const oldPassword =
            document.getElementById("oldPassword").value;

        const newPassword =
            document.getElementById("newPassword").value;

        const confirmPassword =
            document.getElementById("confirmPassword").value;


        if (oldPassword !== analystPassword) {

            showToast(
                "error",
                "Password lama tidak sesuai."
            );

            return;

        }


        if (newPassword.length < 6) {

            showToast(
                "error",
                "Password baru minimal 6 karakter."
            );

            return;

        }


        if (newPassword !== confirmPassword) {

            showToast(
                "error",
                "Konfirmasi password tidak cocok."
            );

            return;

        }


        analystPassword = newPassword;

        localStorage.setItem(
            STORAGE_KEYS.password,
            newPassword
        );

        this.reset();

        closeModal("passwordModal");

        showToast(
            "success",
            "Password berhasil diperbarui pada simulasi lokal."
        );

    });


/* ==========================================================
   35. LOGOUT
========================================================== */

document.getElementById("logoutBtn")
    .addEventListener("click", () => {

        showConfirmToast(
            "Anda yakin ingin keluar?",
            () => {

                localStorage.removeItem("userRole");
                localStorage.removeItem("userEmail");
                localStorage.removeItem(STORAGE_KEYS.password);

                window.location.href = "../../index.html";

            }
        );

    });


/* ==========================================================
   36. INITIALIZATION
========================================================== */

function initializeAnalystDashboard() {

    syncIncomingClientRequests();
    updateSummary();

    renderApplications();

    renderProfile();

    openAnalystRoute();

}


initializeAnalystDashboard();
