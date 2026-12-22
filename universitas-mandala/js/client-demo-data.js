/* Data demo bersama Client dan Tim Analis. */
const mandalaInitialClientRequests = [
    {
        id: 1,
        name: "Portal Alumni",
        applicationDate: "20-11-2023",
        deadline: "30-12-2026",
        status: "Menunggu Review",
        note: "",
        unit: "Humas",
        pic: "Bu Rina",
        contact: "0812-3456-7890",
        purpose: "Tracer study & jejaring alumni",
        users: "Alumni",
        description: "Aplikasi untuk membantu proses kerja unit.",
        files: {
            officialLetter: "surat-permohonan.pdf",
            businessProcess: "proses-bisnis.png",
            supportingDocument: "data-alumni.xlsx"
        }
    },
    {
        id: 2,
        name: "Peminjaman Ruang Kelas",
        applicationDate: "20-11-2023",
        deadline: "10-12-2026",
        status: "Perlu Revisi",
        note: "Ada catatan revisi",
        unit: "Akademik",
        pic: "PIC Akademik",
        contact: "081234567890",
        purpose: "Peminjaman ruang kelas",
        users: "Mahasiswa dan dosen",
        description: "Sistem pengajuan peminjaman ruang kelas.",
        revisionNote: "Mohon periksa kembali informasi kebutuhan pengajuan dan kelengkapan dokumen pendukung.",
        files: {
            officialLetter: "surat-peminjaman.pdf",
            businessProcess: "proses-peminjaman.pdf",
            supportingDocument: ""
        }
    },
    {
        id: 3,
        name: "E-Surat Rektorat",
        applicationDate: "20-11-2023",
        deadline: "01-10-2026",
        status: "Selesai",
        note: "",
        unit: "Rektorat",
        pic: "PIC Rektorat",
        contact: "rektorat@mandala.ac.id",
        purpose: "Pengelolaan surat",
        users: "Pegawai",
        description: "Aplikasi pengelolaan surat elektronik.",
        files: {
            officialLetter: "surat-resmi.pdf",
            businessProcess: "proses-surat.pdf",
            supportingDocument: ""
        }
    },
    {
        id: 4,
        name: "Aplikasi KKN Online",
        applicationDate: "20-11-2023",
        deadline: "15-12-2026",
        status: "Siap Dikerjakan",
        note: "Sudah masuk antrean",
        unit: "LPPM",
        pic: "PIC LPPM",
        contact: "lppm@mandala.ac.id",
        purpose: "Pengelolaan kegiatan KKN",
        users: "Mahasiswa dan dosen",
        description: "Aplikasi pengelolaan kegiatan KKN secara online.",
        files: {
            officialLetter: "surat-kkn.pdf",
            businessProcess: "proses-kkn.pdf",
            supportingDocument: ""
        }
    },
    {
        id: 5,
        name: "Sistem Beasiswa Mandala",
        applicationDate: "12-01-2024",
        deadline: "20-12-2026",
        status: "Draf",
        note: "Dokumen sudah lengkap",
        unit: "Kemahasiswaan",
        pic: "PIC Kemahasiswaan",
        contact: "kemahasiswaan@mandala.ac.id",
        purpose: "Pengelolaan beasiswa",
        users: "Mahasiswa",
        description: "Aplikasi pengelolaan pendaftaran beasiswa.",
        files: {
            officialLetter: "surat-beasiswa.pdf",
            businessProcess: "proses-beasiswa.pdf",
            supportingDocument: ""
        }
    }
];

const mandalaInitialClientNotifications = [
    {
        id: "revision",
        category: "pengajuan",
        title: "Pengajuan Anda Perlu Revisi",
        description: "Pengajuan “Peminjaman Ruang Kelas” perlu direvisi. Silakan cek catatan revisi pada menu Permintaan Saya.",
        date: "Hari ini, 15:20",
        unread: true,
        requestId: 2
    },
    {
        id: "demo-ready-kkn",
        category: "pengajuan",
        title: "Pengajuan Siap Dikerjakan",
        description: "Aplikasi KKN Online telah lolos pemeriksaan dan masuk antrean pengerjaan.",
        date: "Hari ini",
        unread: true,
        requestId: 4
    },
    {
        id: "demo-completed-esurat",
        category: "pengajuan",
        title: "Pengajuan Selesai",
        description: "E-Surat Rektorat telah selesai diproses. Detail pengajuan dapat dilihat pada menu Permintaan Saya.",
        date: "Kemarin",
        unread: false,
        requestId: 3
    },
    {
        id: "system",
        category: "sistem",
        title: "Informasi Sistem",
        description: "Pemeliharaan sistem akan dilakukan pada 12 Desember 2026 pukul 21.00 – 23.00 WIB.",
        date: "10 Nov 2026",
        unread: false,
        requestId: null
    }
];

// Demo revisi bersama agar dapat diperagakan dari Client maupun Tim Analis.
// Versi awal dan versi kedua sengaja berbeda supaya perbandingan langsung terlihat.
const mandalaRevisionDemo = {
    demoKey: "demo-revisi-surat-aktif",
    name: "Portal Pengajuan Surat Aktif Kuliah",
    applicationDate: "16-12-2026",
    deadline: "28-02-2027",
    status: "Menunggu Review",
    demoRevisionStatusCorrected: true,
    note: "Ada catatan revisi",
    unit: "Akademik",
    pic: "PIC Akademik",
    contact: "akademik@mandala.ac.id",
    purpose: "Mempercepat pengajuan dan pemantauan surat aktif kuliah",
    users: "Mahasiswa, staf akademik",
    description: "Mahasiswa mengajukan surat, memantau status, dan menerima surat yang telah disetujui oleh staf akademik.",
    revisionNote: "Lengkapi alur persetujuan staf akademik, tambahkan keterangan notifikasi ketika surat selesai, serta lampirkan kebutuhan pendukung.",
    files: {
        officialLetter: "surat-permohonan-aktif-kuliah.pdf",
        businessProcess: "alur-surat-aktif-v2.pdf",
        supportingDocument: ""
    },
    submissionVersion: 2,
    previousSubmission: {
        name: "Portal Pengajuan Surat Aktif Kuliah",
        unit: "Akademik",
        pic: "PIC Akademik",
        contact: "akademik@mandala.ac.id",
        purpose: "Pengajuan surat aktif kuliah secara online",
        users: "Mahasiswa",
        deadline: "28-02-2027",
        description: "Mahasiswa mengajukan surat aktif kuliah melalui portal.",
        files: {
            officialLetter: "surat-permohonan-aktif-kuliah.pdf",
            businessProcess: "alur-surat-aktif-v1.pdf",
            supportingDocument: ""
        }
    }
};

// Perubahan nama khusus pengajuan "deni" dari Fakultas Teknik, bukan pengajuan lain.
function mandalaRenameDeniApplication(item) {
    if (String(item.name || "").trim().toLowerCase() !== "deni"
        || String(item.unit || "").trim().toLowerCase() !== "fakultas teknik") return false;
    item.name = "Aplikasi Absen TI";
    return true;
}

function mandalaReadClientRequests() {
    const key = "mandalaClientRequests";
    let items;
    let changed = false;
    try {
        const saved = JSON.parse(localStorage.getItem(key) || "null");
        if (Array.isArray(saved)) items = saved;
    } catch (error) {
        console.warn("Gagal membaca data pengajuan:", error);
    }
    if (!items) {
        items = JSON.parse(JSON.stringify(mandalaInitialClientRequests));
        changed = true;
    }
    if (!items.some(item => item.demoKey === mandalaRevisionDemo.demoKey)) {
        const id = Math.max(0, ...items.map(item => Number(item.id) || 0)) + 1;
        items.push({...JSON.parse(JSON.stringify(mandalaRevisionDemo)), id});
        changed = true;
        // Seed satu notifikasi untuk contoh ini tanpa mereset pesan yang sudah ada.
        try {
            const keyNotification = "mandalaClientNotifications";
            const stored = JSON.parse(localStorage.getItem(keyNotification) || "null");
            const list = Array.isArray(stored) ? stored : JSON.parse(JSON.stringify(mandalaInitialClientNotifications));
            const notificationId = "demo-revisi-surat-aktif";
            if (!list.some(item => item.id === notificationId)) {
                list.unshift({
                    id: notificationId, category: "pengajuan",
                    title: "Pengajuan Anda Perlu Revisi",
                    description: mandalaRevisionDemo.name + ". " + mandalaRevisionDemo.revisionNote,
                    date: "Hari ini", unread: true, requestId: id
                });
                localStorage.setItem(keyNotification, JSON.stringify(list));
            }
        } catch (error) {
            console.warn("Notifikasi demo tidak bisa ditambahkan:", error);
        }
    }
    // Koreksi satu kali untuk data contoh lama yang sudah dikirim ulang tetapi salah status.
    for (const item of items) {
        if (mandalaRenameDeniApplication(item)) changed = true;
        if (item.demoKey !== mandalaRevisionDemo.demoKey || item.demoRevisionStatusCorrected) continue;
        if (item.status === "Perlu Revisi" && Number(item.submissionVersion) === 2
            && item.previousSubmission && !item.submittedAt) {
            let alreadyReviewed = false;
            try {
                const analysts = JSON.parse(localStorage.getItem("mandalaAnalystApplications") || "[]");
                alreadyReviewed = Array.isArray(analysts) && analysts.some(app =>
                    (Number(app.clientRequestId) === Number(item.id) || app.name === item.name) &&
                    Boolean(app.reviewedAt));
            } catch (_) { /* Gunakan koreksi data contoh bila data analis lama belum tersedia. */ }
            if (!alreadyReviewed) item.status = "Menunggu Review";
        }
        item.demoRevisionStatusCorrected = true;
        changed = true;
    }
    if (changed) {
        try { localStorage.setItem(key, JSON.stringify(items)); }
        catch (error) { console.warn("Gagal menyimpan data demo:", error); }
    }
    return items;
}
