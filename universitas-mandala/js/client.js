
/* ==================================================
   SISTEM ANTREAN UNIVERSITAS MANDALA
   CLIENT DASHBOARD
   FRONTEND SIMULATION - TANPA BACKEND
================================================== */


/* ==================================================
   1. AUTHENTICATION ROLE
================================================== */

const userRole = localStorage.getItem("userRole");

if (userRole && userRole !== "client") {
    window.location.href = "../../index.html";
}


/* ==================================================
   2. DATA AWAL PENGAJUAN
================================================== */

const REQUEST_STORAGE_KEY = "mandalaClientRequests";
const NOTIFICATION_STORAGE_KEY = "mandalaClientNotifications";
const PROFILE_STORAGE_KEY = "mandalaClientProfile";

function loadRequests() {
    return mandalaReadClientRequests();
}

let requests = loadRequests();

function saveRequests() {

    try {

        localStorage.setItem(
            REQUEST_STORAGE_KEY,
            JSON.stringify(requests)
        );
        return true;

    } catch (error) {

        console.error("Gagal menyimpan pengajuan:", error);

        showToast(
            "error",
            "Data tidak dapat disimpan di browser."
        );
        return false;

    }

}


/* ==================================================
   3. DATA NOTIFIKASI
================================================== */

/* ==================================================
   4. DATA PROFIL
================================================== */

const defaultProfile = {
    fullName: "Client Mandala",
    username: "client01",
    email: localStorage.getItem("userEmail") ||
        "client@mandala.ac.id",
    photo: ""
};


function loadProfile() {

    try {

        const saved = localStorage.getItem(PROFILE_STORAGE_KEY);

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


let clientProfile = loadProfile();

let clientPassword =
    localStorage.getItem("clientPassword") || "client123";

let editingRequestId = null;
let selectedRequestId = null;
let currentFiles = mandalaAttachments.normalizeAll();
let pendingFiles = new Map();
let savingApplication = false;

const standardUnits = ["Rektorat", "Akademik", "Kemahasiswaan", "Humas", "LPPM", "Keuangan",
    "SDM", "Biro Akademik", "Fakultas Teknik", "Fakultas/Program Studi", "UPT Perpustakaan", "UPT TIK", "Sarana dan Prasarana"];


/* ==================================================
   5. ELEMENT
================================================== */

const pages = {
    requests: document.getElementById("requestsPage"),
    form: document.getElementById("requestFormPage"),
    detail: document.getElementById("requestDetailPage"),
    notifications: document.getElementById("clientNotificationsPage"),
    profile: document.getElementById("profilePage")
};

const navLinks = document.querySelectorAll(".client-nav-link");

const requestTableBody =
    document.getElementById("requestTableBody");

const toastContainer =
    document.getElementById("toastContainer");


/* ==================================================
   6. HELPER
================================================== */

function escapeHTML(value) {

    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);

}


function formatDate(dateString) {

    if (!dateString) return "-";

    if (dateString.includes("-") &&
        dateString.split("-")[0].length === 4) {

        const [year, month, day] = dateString.split("-");

        return `${day.padStart(2, "0")}-${month.padStart(2, "0")}-${year}`;

    }

    return dateString;

}


function getTodayFormatted() {

    const today = new Date();

    const day = String(today.getDate()).padStart(2, "0");
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const year = today.getFullYear();

    return `${day}-${month}-${year}`;

}


function getNextRequestId() {

    return requests.length
        ? Math.max(...requests.map(item => Number(item.id))) + 1
        : 1;

}


/* ==================================================
   7. POPUP VALIDASI
================================================== */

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


/* ==================================================
   8. NAVIGASI
================================================== */

function showPage(pageName, updateUrl = true) {
    if (savingApplication && !["requests", "detail"].includes(pageName)) return;
    if (!pages[pageName]) pageName = "requests";
    const fragment = pageName === "detail" ? "detail/" + selectedRequestId
        : pageName === "form" ? (editingRequestId === null ? "form" : "edit/" + editingRequestId)
        : pageName;
    if (updateUrl && location.hash !== "#" + fragment) {
        history.pushState(null, "", "#" + fragment);
    }
    window.scrollTo(0, 0);

    Object.values(pages).forEach(page => {
        page.classList.add("hidden");
    });

    pages[pageName].classList.remove("hidden");

    // Visibility tetap eksplisit untuk menghindari aturan CSS lama yang menutup notifikasi.
    // Class hidden masih dipakai agar halaman tidak muncul di menu lain.
    if (typeof pages.notifications.style.setProperty === "function") {
        pages.notifications.style.setProperty("display", pageName === "notifications" ? "block" : "none", "important");
    } else {
        pages.notifications.style.display = pageName === "notifications" ? "block" : "none";
    }

    navLinks.forEach(link => {

        link.classList.toggle(
            "active",
            link.dataset.view === (["detail", "form"].includes(pageName) ? "requests" : pageName)
        );

    });

    if (pageName === "requests") {
        renderRequests();
    }

    document.querySelector(".client-navigation").classList.toggle("hidden", pageName === "notifications");
    if (pageName === "notifications") {
        clientNotificationPage.render();
    }

    if (pageName === "profile") {
        renderProfile();
    }

}


navLinks.forEach(link => {

    link.addEventListener("click", () => {

        showPage(link.dataset.view);

    });

});


/* Tombol notifikasi di header */

document.getElementById("headerNotificationBtn")
    .addEventListener("click", () => {

        showPage("notifications");

    });


/* Profil diakses melalui ikon akun di pojok kanan atas. */
createMandalaProfileMenu({triggerId: "accountDropdownBtn", onSettings: () => showPage("profile")});


/* ==================================================
   9. MODAL
================================================== */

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


/* ==================================================
   10. DASHBOARD - TABEL PERMINTAAN
================================================== */

function getStatusClass(status) {

    return status.toLowerCase()
        .replace(/\s+/g, "-");

}


function renderRequests() {

    requestTableBody.innerHTML = "";

    const keyword = document.getElementById("requestSearch")
        .value.toLowerCase().trim();

    const status = document.getElementById("statusFilter").value;

    document.querySelectorAll("[data-summary-filter]").forEach(card => {
        card.setAttribute("aria-pressed", String(card.dataset.summaryFilter === status));
    });

    const filtered = requests.filter(request => {

        const matchName = (request.name || "Draf tanpa judul")
            .toLowerCase()
            .includes(keyword);

        const matchStatus =
            status === "all" || request.status === status;

        return matchName && matchStatus;

    });

    // Pengajuan yang selesai selalu berada di urutan paling bawah.
    filtered.sort((a, b) => {
        const isDone = item => /selesai/i.test(String(item.status || ""));
        return Number(isDone(a)) - Number(isDone(b));
    });

    filtered.forEach(request => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <span class="request-name">
                    ${escapeHTML(request.name || "Draf tanpa judul")}
                </span>
            </td>

            <td>${escapeHTML(request.applicationDate)}</td>

            <td>${escapeHTML(formatDate(request.deadline))}</td>

            <td>
                <span class="status-badge ${getStatusClass(request.status)}">
                    ${escapeHTML(request.status)}
                </span>
            </td>

            <td>
                <button
                    class="primary-button detail-button"
                    data-detail-id="${request.id}">
                    Detail
                </button>
            </td>
        `;

        requestTableBody.appendChild(row);

    });


    document.getElementById("requestDisplayCount")
        .textContent =
        `${filtered.length} dari ${requests.length} pengajuan ditampilkan`;

    document.getElementById("requestEmpty")
        .style.display =
        filtered.length === 0 ? "block" : "none";


    updateSummary();

}


function updateSummary() {

    const total = requests.length;

    const waiting = requests.filter(
        item => item.status === "Menunggu Review"
    ).length;

    const revision = requests.filter(
        item => item.status === "Perlu Revisi"
    ).length;

    const completed = requests.filter(
        item => item.status === "Selesai"
    ).length;

    document.getElementById("totalRequestCount").textContent = total;

    document.getElementById("waitingCount").textContent = waiting;

    document.getElementById("revisionCount").textContent = revision;

    document.getElementById("completedCount").textContent = completed;

}


document.getElementById("requestSearch")
    .addEventListener("input", renderRequests);

document.getElementById("statusFilter")
    .addEventListener("change", renderRequests);

// Seluruh kartu indikator Client berfungsi sebagai filter daftar permintaan.
document.querySelectorAll("[data-summary-filter]").forEach(card => {
    card.addEventListener("click", () => {
        document.getElementById("statusFilter").value = card.dataset.summaryFilter;
        document.getElementById("requestSearch").value = "";
        requests = loadRequests();
        renderRequests();
    });
});


/* ==================================================
   11. DETAIL PENGAJUAN
================================================== */

function showRequestDetail(requestId, updateUrl = true) {
    requests = loadRequests();

    const request = requests.find(
        item => Number(item.id) === Number(requestId)
    );

    if (!request) {

        showToast("error", "Data pengajuan tidak ditemukan.");
        return;

    }

    selectedRequestId = request.id;
    if (request.status !== "Selesai") {
        openRevisionForm(request.id, updateUrl);
        return;
    }
    document.getElementById("requestDetailSubtitle").textContent = request.name || "-";

    const fields = [
        ["Nama aplikasi", request.name],
        ["Unit pengusul", request.unit],
        ["Nama PIC", request.pic],
        ["Kontak PIC", request.contact],
        ["Tujuan aplikasi", request.purpose],
        ["Calon pengguna", request.users],
        ["Deadline", formatDate(request.deadline)],
        ["Deskripsi aplikasi", request.description],
        ["Tanggal pengajuan", request.applicationDate],
        ["Status", request.status]
    ];

    if (request.revisionNote) {
        fields.push(["Catatan revisi", request.revisionNote]);
    }

    const detailContent =
        document.getElementById("requestDetailContent");

    detailContent.innerHTML = `
        <table class="detail-information-table">
            <tbody>
                ${fields.map(([label, value]) => `
                    <tr>
                        <th>${escapeHTML(label)}</th>
                        <td>${escapeHTML(value || "-")}</td>
                    </tr>
                `).join("")}
            </tbody>
        </table>
    `;
    const list = document.getElementById("detailAttachmentList");
    list.replaceChildren();
    for (const key of mandalaAttachments.keys) {
        const section = document.createElement("div");
        section.className = "detail-attachment-section";
        const heading = document.createElement("h3");
        heading.textContent = mandalaAttachments.labels[key];
        section.appendChild(heading);
        renderAttachmentRows(section, mandalaAttachments.normalize(request.files?.[key]));
        list.appendChild(section);
    }

    showPage("detail", updateUrl);

}


// Detail dari tabel
requestTableBody.addEventListener("click", function(event) {

    const button = event.target.closest("[data-detail-id]");

    if (!button) return;

    const request = requests.find(item => Number(item.id) === Number(button.dataset.detailId));
    if (!request) return;
    showRequestDetail(request.id);

});


/* ==================================================
   12. FORM PENGAJUAN
================================================== */

const applicationForm =
    document.getElementById("applicationForm");


function renderUserOptions(value = "") {
    const select = document.getElementById("appUsers");
    if (!select) return;

    const options = [
        ["", "Pilih calon pengguna"],
        ["Mahasiswa", "Mahasiswa"],
        ["Dosen", "Dosen"],
        ["Tenaga Kependidikan", "Tenaga Kependidikan"],
        ["Mahasiswa dan Dosen", "Mahasiswa dan Dosen"],
        ["Mahasiswa, Dosen, dan Tenaga Kependidikan", "Mahasiswa, Dosen, dan Tenaga Kependidikan"],
        ["Alumni", "Alumni"],
        ["Masyarakat Umum", "Masyarakat Umum"],
        ["Pegawai", "Pegawai"]
    ];

    const selected = String(value || "").trim();
    select.replaceChildren();

    options.forEach(([optionValue, label]) => {
        const option = document.createElement("option");
        option.value = optionValue;
        option.textContent = label;
        select.appendChild(option);
    });

    // Pertahankan data pengguna dari pengajuan lama yang tidak ada di daftar standar.
    if (selected && !options.some(([optionValue]) => optionValue === selected)) {
        const legacyOption = document.createElement("option");
        legacyOption.value = selected;
        legacyOption.textContent = selected;
        select.appendChild(legacyOption);
    }

    select.value = selected;
}

function renderUnitOptions(value = "") {
    const selected = Array.isArray(value) ? value.join(", ") : String(value || "").trim();
    const select = document.getElementById("unitName");
    select.replaceChildren();
    // Pertahankan nilai unit pengajuan lama jika sebelumnya pernah diisi secara manual.
    // Pengajuan baru hanya menggunakan daftar unit yang tersedia, tanpa opsi Lainnya.
    const units = [...standardUnits];
    if (selected && selected.toLowerCase() !== "lainnya" && !units.includes(selected)) units.push(selected);
    for (const unit of ["", ...units]) {
        const option = document.createElement("option");
        option.value = unit;
        option.textContent = unit || "Pilih unit pengusul";
        select.appendChild(option);
    }
    select.value = units.includes(selected) ? selected : "";
}

function selectedUnits() {
    return document.getElementById("unitName").value;
}

document.getElementById("unitName").addEventListener("change", () => {
    setFieldError("unitName", "unitNameError", "");
});

function renderAttachmentRows(container, entries, key = null) {
    if (!entries.length) {
        const empty = document.createElement("p");
        empty.className = "file-name";
        empty.textContent = "Belum ada file";
        container.appendChild(empty);
        return;
    }
    entries.forEach((entry, index) => {
        const row = document.createElement("div");
        row.className = "attachment-item";
        const name = document.createElement("span");
        name.className = "attachment-name";
        name.textContent = entry.name + (entry.size != null ? ` · ${Math.max(1, Math.round(entry.size / 1024))} KB` : "");
        row.appendChild(name);
        const actions = document.createElement("div");
        actions.className = "attachment-actions";
        if (entry.id) {
            const action = (label, preview) => {
                const button = document.createElement("button");
                button.type = "button";
                button.className = "attachment-action";
                button.textContent = label;
                button.addEventListener("click", () => {
                    mandalaAttachments.access(entry, preview, pendingFiles.get(entry.id))
                        .catch(error => showToast("error", error.message));
                });
                actions.appendChild(button);
            };
            if (mandalaAttachments.previewType(entry.name)) action("Lihat", true);
            action("Unduh", false);
        }
        if (key) {
            const remove = document.createElement("button");
            remove.type = "button";
            remove.className = "attachment-action attachment-remove";
            remove.textContent = "Hapus";
            remove.setAttribute("aria-label", "Hapus " + entry.name);
            remove.addEventListener("click", () => {
                if (savingApplication) return;
                currentFiles[key].splice(index, 1);
                if (entry.id) pendingFiles.delete(entry.id);
                renderClientAttachments(key);
            });
            actions.appendChild(remove);
        }
        row.appendChild(actions);
        container.appendChild(row);
    });
}

function renderClientAttachments(key) {
    const container = document.getElementById(key + "Name");
    container.replaceChildren();
    renderAttachmentRows(container, currentFiles[key], key);
    document.getElementById(key + "Count").textContent = currentFiles[key].length + " file";
}

function getFormData() {

    return {

        name: document.getElementById("appName").value.trim(),

        unit: selectedUnits(),

        pic: document.getElementById("picName").value.trim(),

        contact: document.getElementById("picContact").value.trim(),

        purpose: document.getElementById("appPurpose").value.trim(),

        users: document.getElementById("appUsers").value.trim(),

        deadline: document.getElementById("appDeadline").value,

        description: document.getElementById("appDescription").value.trim(),

        files: mandalaAttachments.normalizeAll(currentFiles)

    };

}


function setFieldError(inputId, errorId, message) {

    const input = document.getElementById(inputId);
    const error = document.getElementById(errorId);

    error.textContent = message;

    input.classList.toggle(
        "input-invalid",
        Boolean(message)
    );

}


function clearFormErrors() {

    const fields = [
        ["appName", "appNameError"],
        ["unitName", "unitNameError"],
        ["picName", "picNameError"],
        ["picContact", "picContactError"],
        ["appPurpose", "appPurposeError"],
        ["appUsers", "appUsersError"],
        ["appDeadline", "appDeadlineError"],
        ["appDescription", "appDescriptionError"],
        ["officialLetter", "officialLetterError"],
        ["businessProcess", "businessProcessError"]
    ];

    fields.forEach(([input, error]) => {
        setFieldError(input, error, "");
    });

}


function validateApplicationForm(data) {

    clearFormErrors();

    let valid = true;

    const requiredFields = [
        ["name", "appName", "appNameError", "Nama aplikasi wajib diisi."],
        ["unit", "unitName", "unitNameError", "Unit pengusul wajib diisi."],
        ["pic", "picName", "picNameError", "Nama PIC wajib diisi."],
        ["contact", "picContact", "picContactError", "Kontak PIC wajib diisi."],
        ["purpose", "appPurpose", "appPurposeError", "Tujuan aplikasi wajib diisi."],
        ["users", "appUsers", "appUsersError", "Calon pengguna wajib diisi."],
        ["deadline", "appDeadline", "appDeadlineError", "Deadline wajib diisi."],
        ["description", "appDescription", "appDescriptionError", "Deskripsi aplikasi wajib diisi."]
    ];

    requiredFields.forEach(([key, input, error, message]) => {

        if (!data[key]) {

            setFieldError(input, error, message);
            valid = false;

        }

    });


    const priorDeadline = requests.find(item => Number(item.id) === Number(editingRequestId))?.deadline;
    if (
        data.deadline &&
        data.deadline < getTodayFormatted().split("-").reverse().join("-") &&
        formatDate(data.deadline) !== formatDate(priorDeadline)
    ) {

        setFieldError(
            "appDeadline",
            "appDeadlineError",
            "Deadline tidak boleh sebelum hari ini."
        );

        valid = false;

    }


    if (!data.files.officialLetter.length) {

        setFieldError(
            "officialLetter",
            "officialLetterError",
            "Surat permohonan resmi wajib dilampirkan."
        );

        valid = false;

    }


    if (!data.files.businessProcess.length) {

        setFieldError(
            "businessProcess",
            "businessProcessError",
            "Lampiran proses bisnis utama wajib dilampirkan."
        );

        valid = false;

    }


    if (data.contact && data.contact.length < 5) {

        setFieldError(
            "picContact",
            "picContactError",
            "Kontak PIC tidak valid."
        );

        valid = false;

    }

    return valid;

}


// Pilihan file ditambahkan ke daftar, bukan menggantikan lampiran sebelumnya.
for (const key of mandalaAttachments.keys) {
    const input = document.getElementById(key);
    document.getElementById(key + "PickBtn").addEventListener("click", () => {
        if (!savingApplication) input.click();
    });
    input.addEventListener("change", function() {
        for (const file of Array.from(this.files)) {
            const allowed = this.accept.split(",").map(ext => ext.trim().toLowerCase());
            if (!allowed.some(ext => file.name.toLowerCase().endsWith(ext))) {
                showToast("error", "Format lampiran tidak didukung: " + file.name);
                continue;
            }
            if (currentFiles[key].some(item => item.name === file.name && item.size === file.size && item.lastModified === file.lastModified)) continue;
            const entry = mandalaAttachments.create(file);
            currentFiles[key].push(entry);
            pendingFiles.set(entry.id, file);
        }
        this.value = "";
        renderClientAttachments(key);
        const error = document.getElementById(key + "Error");
        if (error) setFieldError(key, key + "Error", "");
    });
}

/* ==================================================
   13. BUKA FORM PENGAJUAN
================================================== */

function resetApplicationForm() {

    editingRequestId = null;
    currentFiles = mandalaAttachments.normalizeAll();
    pendingFiles = new Map();
    document.getElementById("formRevisionNote").classList.add("hidden");
    document.getElementById("formRevisionNote").textContent = "";
    document.getElementById("formIntro").textContent = "Lengkapi informasi aplikasi dan dokumen. Tanda * wajib diisi saat dikirim.";
    document.getElementById("submitRequestBtn").textContent = "Kirim Permintaan";
    document.getElementById("saveDraftBtn").textContent = "Simpan sebagai Draf";

    applicationForm.reset();

    clearFormErrors();

    renderUnitOptions();
    renderUserOptions("");
    for (const key of mandalaAttachments.keys) renderClientAttachments(key);

    document.querySelector(
        "#requestFormPage .page-intro h2"
    ).textContent = "Ajukan Permintaan Aplikasi Baru";

}


function openNewRequestForm(updateUrl = true) {
    if (savingApplication) return;

    resetApplicationForm();

    showPage("form", updateUrl);

}


document.getElementById("openRequestFormBtn")
    .addEventListener("click", () => openNewRequestForm());


/* ==================================================
   14. ISI FORM UNTUK REVISI
================================================== */

function openRevisionForm(requestId, updateUrl = true) {
    if (savingApplication) return;
    requests = loadRequests();

    const request = requests.find(
        item => Number(item.id) === Number(requestId)
    );

    if (!request) {
        showToast("error", "Pengajuan tidak ditemukan.");
        return;
    }

    if (request.status === "Selesai") {
        showRequestDetail(request.id, updateUrl);
        return;
    }
    resetApplicationForm();
    editingRequestId = request.id;
    currentFiles = mandalaAttachments.normalizeAll(request.files);
    const isRevision = request.status !== "Draf" || Boolean(request.revisionBase);
    document.querySelector("#requestFormPage .page-intro h2").textContent =
        isRevision ? "Detail & Revisi Pengajuan" : "Detail Draf Pengajuan";
    document.getElementById("formIntro").textContent =
        "Status: " + request.status + ". Ubah data, simpan sebagai draf, atau kirim kembali ke Tim Analis.";
    document.getElementById("saveDraftBtn").textContent = "Simpan Draf";
    document.getElementById("submitRequestBtn").textContent = isRevision ? "Kirim Revisi" : "Kirim Permintaan";
    const note = document.getElementById("formRevisionNote");
    if (request.revisionNote) {
        note.textContent = "Catatan Analis: " + request.revisionNote;
        note.classList.remove("hidden");
    }

    document.getElementById("appName").value = request.name || "";
    renderUnitOptions(request.unit);
    renderUserOptions(request.users || "");
    document.getElementById("picName").value = request.pic || "";
    document.getElementById("picContact").value = request.contact || "";
    document.getElementById("appPurpose").value = request.purpose || "";

    // Mendukung draf lama (DD-MM-YYYY), data baru (YYYY-MM-DD), atau tanggal kosong.
    const deadline = String(request.deadline || "");
    document.getElementById("appDeadline").value = /^\d{4}-\d{2}-\d{2}$/.test(deadline)
        ? deadline
        : /^\d{2}-\d{2}-\d{4}$/.test(deadline) ? deadline.split("-").reverse().join("-") : "";

    document.getElementById("appDescription").value =
        request.description || "";

    for (const key of mandalaAttachments.keys) renderClientAttachments(key);

    showPage("form", updateUrl);

}


document.getElementById("backFromDetailBtn").addEventListener("click", () => showPage("requests"));
document.getElementById("closeDetailBtn").addEventListener("click", () => showPage("requests"));
document.getElementById("backFromFormBtn").addEventListener("click", () => document.getElementById("cancelFormBtn").click());

function openClientRoute() {
    const [page, id] = location.hash.slice(1).split("/");
    if (page === "edit" && id) {
        if (requests.some(item => Number(item.id) === Number(id))) openRevisionForm(id, false);
        else showPage("requests");
    } else if (page === "detail" && id) {
        if (requests.some(item => Number(item.id) === Number(id))) showRequestDetail(id, false);
        else showPage("requests");
    } else if (page === "form") {
        openNewRequestForm(false);
    } else {
        showPage(["notifications", "profile", "requests"].includes(page) ? page : "requests", false);
    }
}
window.addEventListener("popstate", openClientRoute);

function submissionSnapshot(item) {
    const { name, unit, pic, contact, purpose, users, deadline, description, files } = item;
    return { name, unit, pic, contact, purpose, users, deadline: formatDate(deadline), description, files: mandalaAttachments.normalizeAll(files) };
}

/* ==================================================
   15. SIMPAN DATA PENGAJUAN
================================================== */

function buildRequestData(data, status) {
    const existing = editingRequestId === null ? null : requests.find(item => Number(item.id) === Number(editingRequestId));
    if (editingRequestId !== null && (!existing || existing.status === "Selesai")) return null;
    const revisionBase = existing?.revisionBase || (existing && existing.status !== "Draf" ? submissionSnapshot(existing) : null);
    const request = {
        ...existing,
        ...data,
        deadline: data.deadline ? formatDate(data.deadline) : "",
        id: existing?.id ?? getNextRequestId(),
        applicationDate: status === "Menunggu Review" ? getTodayFormatted() : existing?.applicationDate || getTodayFormatted(),
        status,
        note: status === "Draf" ? "Disimpan sebagai draf" : "",
        revisionNote: status === "Draf" ? existing?.revisionNote || "" : "",
        revisionBase: status === "Draf" ? revisionBase : null
    };
    if (status === "Menunggu Review") {
        request.submittedAt = new Date().toISOString();
        request.submissionVersion = (existing?.submissionVersion || (revisionBase ? 1 : 0)) + 1;
        request.previousSubmission = revisionBase;
    }
    return request;
}

function notifyAnalystOfSubmission(request) {
    try {
        const key = "mandalaAnalystNotifications";
        const list = JSON.parse(localStorage.getItem(key) || "[]");
        const revision = Boolean(request.previousSubmission);
        list.unshift({
            id: "client-" + request.id + "-" + Date.now(),
            category: "pengajuan",
            title: revision ? "Client Mengirim Revisi" : "Pengajuan Baru Menunggu Review",
            description: request.name + (revision ? " telah diperbaiki dan dikirim kembali." : " telah dikirim untuk diperiksa."),
            date: getTodayFormatted(), unread: true, clientRequestId: request.id
        });
        localStorage.setItem(key, JSON.stringify(list));
    } catch (error) {
        console.warn("Pengiriman notifikasi analis dilewati:", error);
    }
}

async function saveApplication(status) {
    if (savingApplication) return;
    const data = getFormData();
    // Cek status terbaru supaya pengajuan Selesai tidak dapat diubah lewat form lama.
    if (editingRequestId !== null) {
        const latest = loadRequests().find(item => Number(item.id) === Number(editingRequestId));
        if (!latest || latest.status === "Selesai") {
            requests = loadRequests();
            showToast("error", "Pengajuan telah selesai atau tidak tersedia. Data tidak diubah.");
            if (latest) showRequestDetail(latest.id);
            else showPage("requests");
            return;
        }
    }
    const requestData = buildRequestData(data, status);
    if (!requestData) {
        showToast("error", "Data pengajuan tidak dapat diubah.");
        return;
    }
    const savingId = editingRequestId;
    savingApplication = true;
    const buttons = ["submitRequestBtn", "saveDraftBtn", "cancelFormBtn", "backFromFormBtn"].map(id => document.getElementById(id));
    buttons.forEach(button => button.disabled = true);
    try {
        if (pendingFiles.size) await mandalaAttachments.save(pendingFiles);
        // Gabungkan dengan data tersimpan terakhir agar perubahan pengajuan lain tetap aman.
        requests = loadRequests();
        const existing = requests.find(item => Number(item.id) === Number(requestData.id));
        if (savingId !== null && (!existing || existing.status === "Selesai")) {
            showToast("error", "Pengajuan sudah selesai atau tidak tersedia.");
            if (existing) showRequestDetail(existing.id);
            else showPage("requests");
            return;
        }
        if (savingId !== null) {
            requests = requests.map(request => Number(request.id) === Number(savingId) ? requestData : request);
        } else {
            requestData.id = getNextRequestId();
            requests.unshift(requestData);
        }
        if (!saveRequests()) {
            requests = loadRequests();
            return;
        }
        if (status === "Menunggu Review") notifyAnalystOfSubmission(requestData);
        resetApplicationForm();
        document.getElementById("requestSearch").value = "";
        document.getElementById("statusFilter").value = "all";
        showPage("requests");
        showToast("success", status === "Draf" ? "Pengajuan berhasil disimpan sebagai draf." : "Pengajuan berhasil dikirim ke Tim Analis.");
    } catch (error) {
        console.error(error);
        showToast("error", "Lampiran gagal disimpan. Coba lagi atau pilih file yang lebih kecil.");
    } finally {
        savingApplication = false;
        buttons.forEach(button => button.disabled = false);
    }
}

/* ==================================================
   16. KIRIM PERMINTAAN
================================================== */

applicationForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const data = getFormData();

    if (!validateApplicationForm(data)) {

        showToast(
            "error",
            "Periksa kembali data dan dokumen yang wajib diisi."
        );

        return;

    }

    showConfirmToast(
        "Anda yakin ingin mengirim permintaan aplikasi ini?",
        () => {

            saveApplication("Menunggu Review");

        }
    );

});


/* ==================================================
   17. SIMPAN SEBAGAI DRAF
================================================== */

document.getElementById("saveDraftBtn")
    .addEventListener("click", () => {

        const data = getFormData();

        if (!Object.values(data).some(value => {
            if (typeof value === "object") {
                return Object.values(value).some(files => Array.isArray(files) ? files.length > 0 : Boolean(files));
            }
            return Boolean(value);
        })) {

            showToast(
                "error",
                "Isi minimal satu informasi sebelum menyimpan draf."
            );

            return;

        }

        showConfirmToast(
            "Simpan pengajuan ini sebagai draf?",
            () => {
                saveApplication("Draf");
            }
        );

    });


/* ==================================================
   18. BATAL FORM
================================================== */

document.getElementById("cancelFormBtn")
    .addEventListener("click", () => {

        showConfirmToast(
            "Anda yakin ingin membatalkan pengisian pengajuan?",
            () => {

                resetApplicationForm();

                showPage("requests");

                showToast(
                    "success",
                    "Pengisian form berhasil dibatalkan."
                );

            }
        );

    });


/* ==================================================
   19. NOTIFIKASI
================================================== */

const clientNotificationPage = createMandalaNotificationPage({
    key: NOTIFICATION_STORAGE_KEY,
    defaults: mandalaInitialClientNotifications,
    requestId: item => item.requestId ?? (item.id === "revision" ? 2 : null),
    actionText: "Lihat pengajuan →",
    badgeId: "headerNotificationCount",
    onOpen: id => showRequestDetail(id),
    onBack: () => showPage("requests"),
    toast: showToast
});

/* ==================================================
   20. PROFIL CLIENT
================================================== */

function saveProfile() {

    localStorage.setItem(
        PROFILE_STORAGE_KEY,
        JSON.stringify(clientProfile)
    );

}


function renderProfile() {

    document.getElementById("profileFullName").textContent =
        clientProfile.fullName;

    document.getElementById("profileUsername").textContent =
        clientProfile.username;

    document.getElementById("profileEmail").textContent =
        clientProfile.email;

    document.getElementById("headerAvatar").textContent =
        clientProfile.fullName.charAt(0).toUpperCase();

    if (clientProfile.photo) {

        const avatar = document.getElementById("profileAvatar");

        avatar.innerHTML = `
            <img src="${clientProfile.photo}" alt="Foto profil Client">
        `;

        const headerAvatar = document.getElementById("headerAvatar");

        headerAvatar.innerHTML = `
            <img src="${clientProfile.photo}" alt="Foto profil">
        `;

    } else {

        const headerAvatar = document.getElementById("headerAvatar");

        headerAvatar.textContent =
            clientProfile.fullName.charAt(0).toUpperCase();

    }

}


// Ubah foto
document.getElementById("changeProfilePhotoBtn")
    .addEventListener("click", () => {

        document.getElementById("profilePhotoInput").click();

    });


document.getElementById("profilePhotoInput")
    .addEventListener("change", function() {

        const file = this.files[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            showToast("error", "File harus berupa gambar.");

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

            clientProfile.photo = event.target.result;

            saveProfile();

            renderProfile();

            showToast(
                "success",
                "Foto profil berhasil diubah."
            );

        };

        reader.onerror = () => {
            showToast("error", "Foto gagal dibaca.");
        };

        reader.readAsDataURL(file);

    });


// Buka form ubah profil
document.getElementById("editClientProfileBtn")
    .addEventListener("click", () => {

        document.getElementById("editClientName").value =
            clientProfile.fullName;

        document.getElementById("editClientUsername").value =
            clientProfile.username;

        document.getElementById("editClientEmail").value =
            clientProfile.email;

        openModal("editProfileModal");

    });


// Simpan profil
document.getElementById("editProfileForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const fullName = document.getElementById("editClientName")
            .value.trim();

        const username = document.getElementById("editClientUsername")
            .value.trim();

        const email = document.getElementById("editClientEmail")
            .value.trim();

        if (!fullName || !username || !email) {

            showToast("error", "Semua data profil wajib diisi.");

            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            showToast("error", "Format email tidak valid.");

            return;

        }

        clientProfile.fullName = fullName;
        clientProfile.username = username;
        clientProfile.email = email;

        saveProfile();
        renderProfile();

        closeModal("editProfileModal");

        showToast(
            "success",
            "Profil Client berhasil diperbarui."
        );

    });


/* ==================================================
   21. UBAH PASSWORD
================================================== */

document.getElementById("changeClientPasswordBtn")
    .addEventListener("click", () => {

        openModal("clientPasswordModal");

    });


document.getElementById("clientPasswordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const oldPassword =
            document.getElementById("clientOldPassword").value;

        const newPassword =
            document.getElementById("clientNewPassword").value;

        const confirmPassword =
            document.getElementById("clientConfirmPassword").value;


        if (oldPassword !== clientPassword) {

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

        clientPassword = newPassword;

        localStorage.setItem(
            "clientPassword",
            newPassword
        );

        this.reset();

        closeModal("clientPasswordModal");

        showToast(
            "success",
            "Password berhasil diperbarui pada simulasi lokal."
        );

    });


/* ==================================================
   22. LOGOUT
================================================== */

function logoutClient() {

    showConfirmToast(
        "Anda yakin ingin keluar?",
        () => {

            localStorage.removeItem("userRole");
            localStorage.removeItem("userEmail");
            localStorage.removeItem("clientPassword");

            window.location.href = "../../index.html";

        }
    );

}


document.getElementById("clientLogoutBtn")
    .addEventListener("click", logoutClient);

/* ==================================================
   23. INITIALIZATION
================================================== */

function initializeClientDashboard() {

    renderRequests();

    clientNotificationPage.render();

    renderProfile();

    updateSummary();


    if (!localStorage.getItem(REQUEST_STORAGE_KEY)) saveRequests();
    openClientRoute();

}

initializeClientDashboard();
