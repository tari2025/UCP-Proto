/*
 * Autentikasi demo Universitas Mandala
 * Penyimpanan menggunakan LocalStorage agar dapat berjalan tanpa backend/database.
 * Jangan gunakan mekanisme ini untuk autentikasi produksi.
 */

const demoAccounts = [
    {
        email: "client@mandala.ac.id",
        password: "client123",
        name: "Dina Pratama",
        role: "client",
        destination: "pages/client/dashboard.html"
    },
    {
        email: "analisis@mandala.ac.id",
        password: "analisis123",
        name: "Andi Analis",
        role: "analisis",
        destination: "pages/analisis/dashboard.html"
    },
    {
        email: "leader@mandala.ac.id",
        password: "leader123",
        name: "Apiyyah",
        role: "leader",
        destination: "pages/leader/dashboard.html"
    }
];

const demoData = {
    applications: [
        { id: "APP-001", name: "Portal Alumni", unit: "Humas", status: "Menunggu Review", deadline: "2026-12-30", client: "Dina Pratama", urgency: "medium" },
        { id: "APP-002", name: "Peminjaman Ruang Kelas", unit: "Biro Akademik", status: "Perlu Revisi", deadline: "2026-12-20", client: "Dina Pratama", urgency: "high" },
        { id: "APP-003", name: "E-Surat Rektorat", unit: "Sekretariat", status: "Selesai", deadline: "2026-12-18", client: "Dina Pratama", urgency: "low" },
        { id: "APP-004", name: "Aplikasi KKN Online", unit: "LPPM", status: "Siap Dikerjakan", deadline: "2026-12-25", client: "Dina Pratama", urgency: "high" },
        { id: "APP-005", name: "Sistem Beasiswa Mandala", unit: "Kemahasiswaan", status: "Draf", deadline: "2027-01-10", client: "Dina Pratama", urgency: "medium" }
    ],
    programmers: [
        { id: "PG-01", name: "Budi", activeApps: ["Inventaris Lab", "Absen FISIPOL"], progress: 40, score: 50, workload: "Sedang" },
        { id: "PG-02", name: "Sari", activeApps: ["Portal Alumni"], progress: 30, score: 40, workload: "Ringan" },
        { id: "PG-03", name: "Dita", activeApps: ["Siakad"], progress: 80, score: 90, workload: "Berat" },
        { id: "PG-04", name: "Amel", activeApps: ["E-Book"], progress: 65, score: 60, workload: "Sedang" }
    ],
    notifications: [
        { id: "NT-01", category: "Pengajuan", title: "Pengajuan Anda Perlu Revisi", message: "Pengajuan Peminjaman Ruang Kelas perlu direvisi. Silakan cek catatan revisi pada menu Permintaan Saya.", date: "16 Desember 2026", read: false },
        { id: "NT-02", category: "Sistem", title: "Informasi Sistem", message: "Pemeliharaan sistem akan diinformasikan melalui halaman notifikasi.", date: "15 Desember 2026", read: true }
    ]
};

function seedDemoData() {
    if (!localStorage.getItem("mandalaDemoData")) {
        localStorage.setItem("mandalaDemoData", JSON.stringify(demoData));
    }
}
seedDemoData();

const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");

const rememberInput = document.getElementById("rememberMe");
const emailError = document.getElementById("emailError");
const passwordError = document.getElementById("passwordError");
const generalError = document.getElementById("generalError");

function clearErrors() {
    emailError.textContent = "";
    passwordError.textContent = "";
    generalError.textContent = "";
    emailInput.classList.remove("input-error");
    passwordInput.classList.remove("input-error");
}

function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

document.getElementById("togglePassword").addEventListener("click", function () {
    const showing = passwordInput.type === "text";
    passwordInput.type = showing ? "password" : "text";
    this.innerHTML = showing
        ? '<svg class="eye-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="1.8"/></svg>'
        : '<svg class="eye-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m3 3 18 18M10.6 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a16 16 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.4 0 2.7-.3 3.8-.8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
    this.setAttribute("aria-label", showing ? "Tampilkan password" : "Sembunyikan password");
    this.setAttribute("title", showing ? "Tampilkan password" : "Sembunyikan password");
    this.setAttribute("aria-pressed", String(!showing));
});

// Pilih akun demo untuk mengisi form tanpa langsung masuk.
document.querySelectorAll("[data-demo]").forEach(button => {
    button.addEventListener("click", () => {
        const account = demoAccounts.find(item => item.role === button.dataset.demo);
        if (!account) return;
        emailInput.value = account.email;
        passwordInput.value = account.password;
        clearErrors();
        document.getElementById("loginButton").focus();
    });
});

loginForm.addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

    const email = emailInput.value.trim().toLowerCase();
    const password = passwordInput.value;

    let valid = true;

    if (!email) {
        emailError.textContent = "Email wajib diisi.";
        emailInput.classList.add("input-error");
        valid = false;
    } else if (!isValidEmail(email)) {
        emailError.textContent = "Format email tidak valid.";
        emailInput.classList.add("input-error");
        valid = false;
    }

    if (!password) {
        passwordError.textContent = "Password wajib diisi.";
        passwordInput.classList.add("input-error");
        valid = false;
    }
    if (!valid) return;

    const account = demoAccounts.find(user =>
        user.email === email &&
        user.password === password
    );

    if (!account) {
        generalError.textContent = "Email atau password tidak sesuai. Periksa kembali data login.";
        return;
    }

    const session = {
        name: account.name,
        email: account.email,
        role: account.role,
        loginAt: new Date().toISOString()
    };

    const storage = rememberInput.checked ? localStorage : sessionStorage;
    storage.setItem("mandalaSession", JSON.stringify(session));
    localStorage.setItem("userRole", account.role);
    localStorage.setItem("userEmail", account.email);
    localStorage.setItem("userName", account.name);

    window.location.href = account.destination;
});
