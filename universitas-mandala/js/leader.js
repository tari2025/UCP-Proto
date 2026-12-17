
/* ==================================================
   DASHBOARD LEADER
   FRONTEND SIMULATION - TANPA BACKEND
================================================== */

const userRole = localStorage.getItem("userRole");

if (userRole && userRole !== "leader") {
    window.location.href = "../../index.html";
}


/* ==================================================
   DATA PROGRAMMER DAN PENUGASAN
================================================== */

// Data penugasan saat ini
const assignedProgrammers = {
    "Inventaris Lab": {
        members: ["Budi", "Sari"],
        coordinator: "Budi"
    },
    "Siakad": {
        members: ["Budi"],
        coordinator: "Budi"
    }
};

// Riwayat penugasan awal
const assignmentHistory = {
    "Inventaris Lab": [
        {
            name: "Budi",
            startDate: "2025-4-4",
            endDate: null,
            coordinator: true
        },
        {
            name: "Sari",
            startDate: "2025-4-4",
            endDate: "2026-1-1",
            coordinator: false
        }
    ],

    "Siakad": [
        {
            name: "Budi",
            startDate: "2025-4-4",
            endDate: null,
            coordinator: true
        },
        {
            name: "Sari",
            startDate: "2025-4-4",
            endDate: "2026-1-1",
            coordinator: false
        }
    ]
};

// Penugasan yang dipindahkan dari antrean disimpan khusus untuk Leader.
const transferredAppsKey = "mandalaLeaderTransferredAppsV1";
let transferredApps = {};

try {
    const saved = JSON.parse(localStorage.getItem(transferredAppsKey) || "{}");
    if (saved && typeof saved === "object" && !Array.isArray(saved)) {
        transferredApps = saved;
    }
} catch (error) {
    console.warn("Data penugasan Leader tidak dapat dibaca.", error);
}

let activeApplication = "";
let currentMainPage = "queue";


/* ==================================================
   ELEMENT
================================================== */

const queueBody = document.getElementById("queueTableBody");
const toastContainer = document.getElementById("toastContainer");

const pages = {
    queue: document.getElementById("queuePage"),
    workload: document.getElementById("workloadPage"),
    monitoring: document.getElementById("monitoringPage"),
    notification: document.getElementById("notificationPage"),
    profile: document.getElementById("profilePage")
};

const navigation = document.getElementById("mainNavigation");
const navLinks = document.querySelectorAll(".nav-link");


/* ==================================================
   HELPER
================================================== */

function normalizeName(name) {
    return name.trim().toLowerCase();
}

function getTodayDate() {
    const today = new Date();

    return `${today.getFullYear()}-${today.getMonth() + 1}-${today.getDate()}`;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}


/* ==================================================
   POPUP VALIDASI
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


// Konfirmasi aksi dengan popup merah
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
        showToast("error", "Aksi dibatalkan.");
    });
}


/* ==================================================
   NAVIGASI
================================================== */

function showPage(pageName) {

    Object.values(pages).forEach(page => {
        page.classList.add("hidden");
    });

    pages[pageName].classList.remove("hidden");

    const mainPages = ["queue", "workload", "monitoring"];

    if (mainPages.includes(pageName)) {

        currentMainPage = pageName;
        navigation.classList.remove("hidden");

        navLinks.forEach(link => {
            link.classList.toggle(
                "active",
                link.dataset.page === pageName
            );
        });

    } else {

        navigation.classList.add("hidden");

    }
}

navLinks.forEach(link => {

    link.addEventListener("click", () => {
        showPage(link.dataset.page);
    });

});

document.getElementById("notificationBtn").addEventListener("click", () => {
    showPage("notification");
});

createMandalaProfileMenu({
    triggerId: "profileBtn",
    onSettings: () => showPage("profile")
});

document.querySelectorAll("[data-back]").forEach(button => {

    button.addEventListener("click", () => {
        showPage(currentMainPage);
    });

});


/* ==================================================
   MODAL
================================================== */

function openModal(id) {
    document.getElementById(id).classList.remove("hidden");
}

function closeModal(id) {
    document.getElementById(id).classList.add("hidden");
}

document.querySelectorAll("[data-close-modal]").forEach(button => {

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
   PESAN DATA KOSONG
================================================== */

function getOrCreateEmptyMessage(id, parent, message) {

    let element = document.getElementById(id);

    if (!element) {
        element = document.createElement("p");
        element.id = id;
        element.className = "empty-message";
        parent.appendChild(element);
    }

    element.textContent = message;

    return element;
}

const queueEmpty = getOrCreateEmptyMessage(
    "queueEmpty",
    document.querySelector("#queuePage .table-container"),
    "Data tidak ditemukan."
);

const workloadEmpty = getOrCreateEmptyMessage(
    "workloadEmpty",
    document.querySelector("#workloadPage .table-container"),
    "Data tidak ditemukan."
);

const monitoringEmpty = getOrCreateEmptyMessage(
    "monitoringEmpty",
    document.getElementById("monitoringList"),
    "Data tidak ditemukan."
);


/* ==================================================
   1. ANTREAN APLIKASI
================================================== */

// Pencarian antrean
function filterQueue() {

    const keyword = document.getElementById("queueSearch")
        .value.toLowerCase().trim();

    const rows = [...queueBody.querySelectorAll("tr")];

    let visible = 0;

    rows.forEach(row => {

        const match = row.textContent.toLowerCase().includes(keyword);

        row.style.display = match ? "" : "none";

        if (match) visible++;

    });

    queueEmpty.style.display = visible === 0 ? "block" : "none";

}

document.getElementById("queueSearch")
    .addEventListener("input", filterQueue);


// Mengatur ulang nomor dan pilihan urutan
function refreshQueueOrder() {

    const rows = [...queueBody.querySelectorAll("tr")];
    const total = rows.length;

    rows.forEach((row, index) => {

        row.querySelector(".row-number").textContent = index + 1;

        const select = row.querySelector(".order-select");

        select.innerHTML = "";

        for (let i = 1; i <= total; i++) {

            const option = document.createElement("option");

            option.value = i;
            option.textContent = i;

            select.appendChild(option);

        }

        select.value = index + 1;

    });

    filterQueue();
}


// Perubahan urutan otomatis
queueBody.addEventListener("change", function(event) {

    if (!event.target.classList.contains("order-select")) return;

    const selectedRow = event.target.closest("tr");

    const application = selectedRow.querySelector(".app-name")
        .textContent.trim();

    const requestedOrder = Number(event.target.value);

    const rows = [...queueBody.querySelectorAll("tr")];

    const oldIndex = rows.indexOf(selectedRow);
    const newIndex = requestedOrder - 1;

    if (
        !Number.isInteger(newIndex) ||
        newIndex < 0 ||
        newIndex >= rows.length
    ) {
        refreshQueueOrder();
        showToast("error", "Urutan antrean tidak valid.");
        return;
    }

    rows.splice(oldIndex, 1);
    rows.splice(newIndex, 0, selectedRow);

    rows.forEach(row => queueBody.appendChild(row));

    refreshQueueOrder();

    showToast(
        "success",
        `Urutan aplikasi ${application} berhasil diubah menjadi ${newIndex + 1}.`
    );

});


// Perubahan urgensi
queueBody.addEventListener("change", function(event) {

    if (!event.target.classList.contains("urgency-select")) return;

    const application = event.target.closest("tr")
        .querySelector(".app-name").textContent.trim();

    showToast(
        "success",
        `Urgensi aplikasi ${application} berhasil diubah menjadi ${event.target.value}.`
    );

});


/* ==================================================
   HUBUNGAN CHECKBOX DAN RADIO COORDINATOR
================================================== */

function syncCoordinatorCheckboxes(modalId) {

    const modal = document.getElementById(modalId);

    const radioName = modalId === "assignModal"
        ? "assignCoordinator"
        : "editCoordinator";

    modal.querySelectorAll(".programmer-row").forEach(row => {

        const checkbox = row.querySelector(
            'input[type="checkbox"]'
        );

        const radio = row.querySelector(
            `input[name="${radioName}"]`
        );

        const label = row.querySelector(".coordinator-choice");

        // Radio hanya aktif jika checkbox dicentang
        radio.disabled = !checkbox.checked;

        // Hapus pilihan coordinator jika checkbox dilepas
        if (!checkbox.checked) {
            radio.checked = false;
        }

        label.classList.toggle(
            "is-disabled",
            !checkbox.checked
        );

    });

}


// Pantau checkbox pada kedua modal
["assignModal", "editAssignmentModal"].forEach(modalId => {

    const modal = document.getElementById(modalId);

    modal.addEventListener("change", event => {

        if (
            event.target.matches(
                '.programmer-choice input[type="checkbox"]'
            )
        ) {
            syncCoordinatorCheckboxes(modalId);
        }

    });

});


/* ==================================================
   2. ASSIGN PROGRAMMER
================================================== */

// Buka modal Assign
queueBody.addEventListener("click", function(event) {

    const button = event.target.closest(".assign-btn");

    if (!button) return;

    const row = button.closest("tr");

    activeApplication = row.querySelector(".app-name")
        .textContent.trim();

    const modal = document.getElementById("assignModal");

    // Pilihan awal sesuai wireframe
    modal.querySelectorAll('input[type="checkbox"]')
        .forEach(checkbox => {

            checkbox.checked =
                checkbox.value === "Budi" ||
                checkbox.value === "Sari";

        });

    modal.querySelectorAll('input[type="radio"]')
        .forEach(radio => {

            radio.checked = radio.value === "Budi";

        });

    document.getElementById("assignSearch").value = "";

    modal.querySelectorAll(".programmer-row").forEach(row => {
        row.style.display = "";
    });

    syncCoordinatorCheckboxes("assignModal");

    openModal("assignModal");

});


// Search programmer saat Assign
document.getElementById("assignSearch")
    .addEventListener("input", function() {

        const keyword = this.value.toLowerCase().trim();

        document.querySelectorAll(
            "#assignProgrammerList .programmer-row"
        ).forEach(row => {

            row.style.display = row.dataset.programmer
                .toLowerCase()
                .includes(keyword) ? "" : "none";

        });

    });


// Ambil pilihan programmer
function getSelectedProgrammers(modalId, radioName) {

    const modal = document.getElementById(modalId);

    const members = [
        ...modal.querySelectorAll(
            'input[type="checkbox"]:checked'
        )
    ].map(input => input.value);

    const coordinator = modal.querySelector(
        `input[name="${radioName}"]:checked`
    );

    if (members.length === 0) {
        showToast("error", "Pilih minimal satu programmer.");
        return null;
    }

    if (!coordinator || coordinator.disabled) {
        showToast(
            "error",
            "Pilih coordinator dari programmer yang dicentang."
        );
        return null;
    }

    if (!members.includes(coordinator.value)) {
        showToast(
            "error",
            "Coordinator harus termasuk programmer yang dipilih."
        );
        return null;
    }

    return {
        members,
        coordinator: coordinator.value
    };

}


/* ==================================================
   3. RIWAYAT PENUGASAN
================================================== */

// Memperbarui catatan tim dan riwayat
function updateAssignmentHistory(application, newAssignment) {

    if (!assignmentHistory[application]) {
        assignmentHistory[application] = [];
    }

    const history = assignmentHistory[application];
    const today = getTodayDate();

    // Menutup riwayat programmer yang dikeluarkan dari tim
    history.forEach(record => {

        if (
            !record.endDate &&
            !newAssignment.members.includes(record.name)
        ) {
            record.endDate = today;
            record.endLabel = "hari ini";
        }

    });

    // Memeriksa programmer yang masih aktif dan yang baru
    newAssignment.members.forEach(name => {

        const activeRecord = history.find(record =>
            record.name === name &&
            !record.endDate
        );

        if (activeRecord) {

            activeRecord.coordinator =
                name === newAssignment.coordinator;

        } else {

            history.push({
                name,
                startDate: today,
                endDate: null,
                endLabel: null,
                coordinator: name === newAssignment.coordinator
            });

        }

    });

}


// Menampilkan nama tim yang aktif
function renderMonitoringTeam(application, card, assignment) {

    const teamText = assignment.members.map(name => {

        return name === assignment.coordinator
            ? `${name} (coordinator)`
            : name;

    }).join(", ");

    const teamElement = card.querySelector(
        ".monitoring-status span:nth-child(2)"
    );

    if (teamElement) {
        teamElement.textContent = `Tim : ${teamText}`;
    }

}


// Menampilkan riwayat tanpa menghapus programmer sebelumnya
function renderAssignmentHistory(application, card) {

    const history = assignmentHistory[application] || [];

    const historyText = history.map(record => {

        const coordinator = record.coordinator
            ? " (coordinator)"
            : "";

        const endDate = record.endLabel ||
            record.endDate ||
            "sekarang";

        return `${record.name}${coordinator} ${record.startDate} - ${endDate}`;

    });

    const historyElement = card.querySelector(
        ".assignment-history p"
    );

    if (historyElement) {
        historyElement.textContent = historyText.join(", ");
    }

}


// Membuat atau memperbarui kartu Monitoring
function moveAssignedAppToMonitoring(application, queueRow, assignment) {

    const monitoringList = document.getElementById("monitoringList");

    const appKey = normalizeName(application);

    let card = [...monitoringList.querySelectorAll(".monitoring-item")]
        .find(item => normalizeName(item.dataset.app) === appKey);

    if (!card) {

        card = document.createElement("article");

        card.className = "monitoring-item";
        card.dataset.app = appKey;

        card.innerHTML = `
            <div class="monitoring-top">

                <div class="monitoring-project">
                    <strong></strong>
                    <span>Progres 0%</span>
                </div>

                <div class="monitoring-status">
                    <span>Sedang Dikerjakan</span>
                    <span></span>
                </div>

                <div class="monitoring-priority">
                    <span></span>
                    <span></span>
                </div>

                <div class="monitoring-deadline"></div>

            </div>

            <div class="report-area">
                <strong>Laporan Progres</strong>

                <div class="report-table">
                    <span>Tanggal</span>
                    <span>Laporan</span>
                    <span>Progres</span>
                    <span>Oleh</span>

                    <span>-</span>
                    <span>-</span>
                    <span>-</span>
                    <span>-</span>
                </div>
            </div>

            <div class="assignment-history">
                <strong>Riwayat Penugasan</strong>
                <p></p>
            </div>

            <div class="monitoring-action">
                <button class="outline-button edit-assignment-btn"
                        data-app="">
                    Ubah
                </button>
            </div>
        `;

        monitoringList.appendChild(card);

    }

    card.querySelector(".monitoring-project strong")
        .textContent = application;

    // Kartu yang sebelumnya selesai (misalnya Siakad) belum memiliki tombol Ubah.
    let action = card.querySelector(".monitoring-action");
    if (!action) {
        action = document.createElement("div");
        action.className = "monitoring-action";
        card.appendChild(action);
    }

    let editButton = action.querySelector(".edit-assignment-btn");
    if (!editButton) {
        editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "outline-button edit-assignment-btn";
        editButton.textContent = "Ubah";
        action.appendChild(editButton);
    }
    editButton.dataset.app = application;

    if (queueRow) {

        const urgency = queueRow.querySelector(".urgency-select").value;
        const deadline = queueRow.cells[3].textContent.trim();

        const status = card.querySelector(".monitoring-status span:first-child");
        if (status.textContent.trim() === "Selesai") {
            card.querySelector(".monitoring-project span").textContent = "Progres 0%";
        }
        status.textContent = "Sedang Dikerjakan";

        card.querySelector(".monitoring-priority span:first-child")
            .textContent = urgency;

        card.querySelector(".monitoring-priority span:last-child")
            .textContent = `Deadline ${deadline}`;

    }

    assignedProgrammers[application] = {
        members: [...assignment.members],
        coordinator: assignment.coordinator
    };

    updateAssignmentHistory(application, assignment);

    renderMonitoringTeam(application, card, assignment);
    renderAssignmentHistory(application, card);

    monitoringEmpty.style.display = "none";

    return card;

}


// Simpan data penugasan yang sudah dipindah agar tidak kembali ke antrean
// saat halaman Leader dimuat ulang.
function saveTransferredAssignment(application, card) {
    const key = normalizeName(application);
    const previousValue = transferredApps[key];

    const record = {
        urgency: card.querySelector(".monitoring-priority span:first-child").textContent.trim(),
        assignment: {
            members: [...assignedProgrammers[application].members],
            coordinator: assignedProgrammers[application].coordinator
        },
        history: (assignmentHistory[application] || []).map(item => ({ ...item }))
    };

    transferredApps[key] = record;

    try {
        localStorage.setItem(transferredAppsKey, JSON.stringify(transferredApps));

        // Verifikasi bahwa data benar-benar dapat dibaca kembali.
        const verification = JSON.parse(localStorage.getItem(transferredAppsKey) || "{}");
        if (!verification[key] ||
            !verification[key].assignment ||
            !Array.isArray(verification[key].assignment.members)) {
            throw new Error("Verifikasi penyimpanan penugasan gagal.");
        }

        return true;
    } catch (error) {
        // Kembalikan data memori sebelumnya agar tidak dianggap tersimpan.
        if (previousValue) {
            transferredApps[key] = previousValue;
        } else {
            delete transferredApps[key];
        }

        console.warn("Data penugasan Leader tidak dapat disimpan.", error);
        return false;
    }
}

function restoreTransferredAssignments() {
    [...queueBody.querySelectorAll("tr")].forEach(row => {
        const application = row.querySelector(".app-name").textContent.trim();
        const saved = transferredApps[normalizeName(application)];

        if (!saved || !saved.assignment ||
            !Array.isArray(saved.assignment.members) ||
            !saved.assignment.members.includes(saved.assignment.coordinator)) return;

        row.querySelector(".urgency-select").value = saved.urgency;
        const card = moveAssignedAppToMonitoring(application, row, saved.assignment);

        if (Array.isArray(saved.history)) {
            assignmentHistory[application] = saved.history;
            renderAssignmentHistory(application, card);
        }

        row.remove();
    });
}

// Konfirmasi Assign
document.getElementById("confirmAssignBtn")
    .addEventListener("click", () => {

        const assignment = getSelectedProgrammers(
            "assignModal",
            "assignCoordinator"
        );

        if (!assignment) return;

        const application = activeApplication;
        const queueRow = [...queueBody.querySelectorAll("tr")]
            .find(row => {

                const appName = row.querySelector(".app-name")
                    .textContent.trim();

                return normalizeName(appName) ===
                    normalizeName(application);

            });

        if (!queueRow) {
            showToast("error", "Data antrean tidak ditemukan.");
            return;
        }

        showConfirmToast(
            `Anda yakin ingin assign programmer untuk ${application}?`,
            () => {

                // Cegah konfirmasi ganda memindahkan aplikasi yang sudah ditugaskan.
                if (!queueBody.contains(queueRow)) return;

                // Buat kartu Monitoring terlebih dahulu, lalu pastikan penugasan
                // benar-benar tersimpan sebelum antrean dihapus.
                const existingCard = [...document.querySelectorAll(
                    "#monitoringList .monitoring-item"
                )].find(item =>
                    normalizeName(item.dataset.app || "") ===
                    normalizeName(application)
                );

                const card = moveAssignedAppToMonitoring(
                    application,
                    queueRow,
                    assignment
                );

                const saved = saveTransferredAssignment(application, card);

                // Jika penyimpanan gagal, jangan hilangkan aplikasi dari antrean.
                if (!saved) {
                    if (!existingCard) card.remove();

                    showToast(
                        "error",
                        "Penugasan gagal disimpan. Aplikasi tetap berada di Antrean Aplikasi. Periksa penyimpanan browser lalu coba lagi."
                    );
                    return;
                }

                // Hanya setelah penyimpanan berhasil, pindahkan aplikasi dari antrean.
                queueRow.remove();
                refreshQueueOrder();

                closeModal("assignModal");

                // Kosongkan pencarian agar aplikasi baru langsung terlihat.
                const monitoringSearch = document.getElementById("monitoringSearch");
                monitoringSearch.value = "";
                monitoringSearch.dispatchEvent(new Event("input"));
                showPage("monitoring");

                showToast(
                    "success",
                    `Assign berhasil. ${application} dihapus dari Antrean Aplikasi dan dipindahkan ke Monitoring & Penugasan.`
                );

            }
        );

    });


/* ==================================================
   4. BEBAN PROGRAMMER
================================================== */

document.getElementById("workloadSearch")
    .addEventListener("input", function() {

        const keyword = this.value.toLowerCase().trim();

        const rows = document.querySelectorAll(
            "#workloadTableBody tr"
        );

        let visible = 0;

        rows.forEach(row => {

            const match = row.textContent
                .toLowerCase()
                .includes(keyword);

            row.style.display = match ? "" : "none";

            if (match) visible++;

        });

        workloadEmpty.style.display =
            visible === 0 ? "block" : "none";

    });


/* ==================================================
   5. MONITORING & PENUGASAN
================================================== */

// Data awal aplikasi yang sudah ada di Monitoring
function initializeMonitoringAssignments() {

    document.querySelectorAll(".monitoring-item").forEach(card => {

        const application = card.querySelector(
            ".monitoring-project strong"
        ).textContent.trim();

        const assignment = assignedProgrammers[application];

        if (assignment) {

            renderMonitoringTeam(application, card, assignment);
            renderAssignmentHistory(application, card);

        }

    });

}


// Search Monitoring
document.getElementById("monitoringSearch")
    .addEventListener("input", function() {

        const keyword = this.value.toLowerCase().trim();

        const items = document.querySelectorAll(".monitoring-item");

        let visible = 0;

        items.forEach(item => {

            const match = item.textContent.toLowerCase()
                .includes(keyword);

            item.style.display = match ? "" : "none";

            if (match) visible++;

        });

        monitoringEmpty.style.display =
            visible === 0 ? "block" : "none";

    });


// Buka modal Ubah Programmer
function openEditAssignment(application) {

    activeApplication = application;

    const assignment = assignedProgrammers[application] || {
        members: [],
        coordinator: ""
    };

    const modal = document.getElementById("editAssignmentModal");

    modal.querySelectorAll(".programmer-row").forEach(row => {

        const name = row.dataset.programmer;

        const checkbox = row.querySelector(
            'input[type="checkbox"]'
        );

        const radio = row.querySelector(
            'input[type="radio"]'
        );

        checkbox.checked = assignment.members.includes(name);
        radio.checked = assignment.coordinator === name;

        row.style.display = "";

    });

    document.getElementById("editProgrammerSearch").value = "";

    syncCoordinatorCheckboxes("editAssignmentModal");

    openModal("editAssignmentModal");

}


// Event delegation untuk tombol Ubah
document.getElementById("monitoringList")
    .addEventListener("click", function(event) {

        const button = event.target.closest(".edit-assignment-btn");

        if (!button) return;

        openEditAssignment(button.dataset.app);

    });


// Search pada modal Ubah
document.getElementById("editProgrammerSearch")
    .addEventListener("input", function() {

        const keyword = this.value.toLowerCase().trim();

        document.querySelectorAll(
            "#editProgrammerList .programmer-row"
        ).forEach(row => {

            row.style.display =
                row.dataset.programmer.toLowerCase().includes(keyword)
                    ? ""
                    : "none";

        });

    });


// Simpan perubahan Ubah Programmer
document.getElementById("confirmEditAssignmentBtn")
    .addEventListener("click", () => {

        const assignment = getSelectedProgrammers(
            "editAssignmentModal",
            "editCoordinator"
        );

        if (!assignment) return;

        const card = [...document.querySelectorAll(".monitoring-item")]
            .find(item => {

                const appName = item.querySelector(
                    ".monitoring-project strong"
                ).textContent.trim();

                return normalizeName(appName) ===
                    normalizeName(activeApplication);

            });

        if (!card) {
            showToast("error", "Data monitoring tidak ditemukan.");
            return;
        }

        showConfirmToast(
            `Anda yakin ingin mengubah programmer ${activeApplication}?`,
            () => {

                const updatedCard = moveAssignedAppToMonitoring(
                    activeApplication,
                    null,
                    assignment
                );

                if (transferredApps[normalizeName(activeApplication)] &&
                    !saveTransferredAssignment(activeApplication, updatedCard)) {
                    showToast("error", "Perubahan penugasan tidak dapat disimpan di browser.");
                }

                closeModal("editAssignmentModal");

                showToast(
                    "success",
                    `Programmer ${activeApplication} berhasil diperbarui. Riwayat penugasan tetap tersimpan.`
                );

            }
        );

    });


/* ==================================================
   6. NOTIFIKASI
================================================== */

function updateUnreadCount() {

    const unread = document.querySelectorAll(
        ".notification-item.unread"
    ).length;

    document.getElementById("unreadCount").textContent =
        `${unread} belum dibaca`;

    document.getElementById("notificationDot")
        .classList.toggle("hidden", unread === 0);

}


// Tandai semua dibaca
document.getElementById("markAllReadBtn")
    .addEventListener("click", () => {

        const unread = document.querySelectorAll(
            ".notification-item.unread"
        );

        if (unread.length === 0) {
            showToast("error", "Semua notifikasi sudah dibaca.");
            return;
        }

        unread.forEach(item => {
            item.classList.remove("unread");
            item.classList.add("read");
        });

        updateUnreadCount();

        showToast(
            "success",
            "Semua notifikasi berhasil ditandai dibaca."
        );

    });


// Review pengajuan
document.querySelectorAll("[data-review]").forEach(button => {

    button.addEventListener("click", () => {

        showPage("queue");

        showToast(
            "success",
            "Silakan review pengajuan melalui menu Antrean Aplikasi."
        );

    });

});


/* ==================================================
   7. PROFIL
================================================== */

// Ubah foto
const photoInput = document.getElementById("photoInput");

document.getElementById("changePhotoBtn")
    .addEventListener("click", () => {
        photoInput.click();
    });

photoInput.addEventListener("change", function() {

    const file = this.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showToast("error", "File harus berupa gambar.");
        this.value = "";
        return;
    }

    const reader = new FileReader();

    reader.onload = function(event) {

        const avatar = document.getElementById("profileAvatar");

        avatar.innerHTML = "";

        const image = document.createElement("img");

        image.src = event.target.result;
        image.alt = "Foto profil Leader";

        avatar.appendChild(image);

        document.getElementById("headerAvatar").replaceChildren(image.cloneNode(true));

        showToast("success", "Foto profil berhasil diubah.");

    };

    reader.onerror = function() {
        showToast("error", "Foto gagal dibaca.");
    };

    reader.readAsDataURL(file);

});


// Helper informasi profil
function getProfileValue(index) {

    const info = document.querySelectorAll(
        ".account-information p"
    );

    return info[index].lastChild.textContent.trim();

}

function setProfileValue(index, value) {

    const info = document.querySelectorAll(
        ".account-information p"
    );

    info[index].lastChild.textContent = ` ${value}`;

}


// Buka modal edit profil
document.getElementById("editProfileBtn")
    .addEventListener("click", () => {

        document.getElementById("fullNameInput").value =
            getProfileValue(0);

        document.getElementById("usernameInput").value =
            getProfileValue(2);

        document.getElementById("profileEmailInput").value =
            getProfileValue(3);

        openModal("profileModal");

    });


// Simpan profil
document.getElementById("profileForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("fullNameInput")
            .value.trim();

        const username = document.getElementById("usernameInput")
            .value.trim();

        const email = document.getElementById("profileEmailInput")
            .value.trim();

        if (!name || !username || !email) {
            showToast("error", "Semua informasi wajib diisi.");
            return;
        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            showToast("error", "Format email tidak valid.");
            return;
        }

        setProfileValue(0, name);
        setProfileValue(2, username);
        setProfileValue(3, email);

        closeModal("profileModal");

        showToast(
            "success",
            "Informasi profil berhasil diperbarui."
        );

    });


/* ==================================================
   8. UBAH PASSWORD
================================================== */

let profilePassword =
    localStorage.getItem("leaderPassword") || "leader123";

document.getElementById("changePasswordBtn")
    .addEventListener("click", () => {
        openModal("passwordModal");
    });

document.getElementById("passwordForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();

        const oldPassword = document.getElementById("oldPassword").value;
        const newPassword = document.getElementById("newPassword").value;
        const confirmPassword = document.getElementById("confirmPassword").value;

        if (oldPassword !== profilePassword) {
            showToast("error", "Password lama tidak sesuai.");
            return;
        }

        if (newPassword.length < 6) {
            showToast("error", "Password baru minimal 6 karakter.");
            return;
        }

        if (newPassword !== confirmPassword) {
            showToast("error", "Konfirmasi password tidak cocok.");
            return;
        }

        profilePassword = newPassword;

        localStorage.setItem("leaderPassword", newPassword);

        this.reset();

        closeModal("passwordModal");

        showToast(
            "success",
            "Password berhasil diperbarui pada simulasi lokal."
        );

    });


/* ==================================================
   9. LOGOUT
================================================== */

document.getElementById("logoutBtn")
    .addEventListener("click", () => {

        showConfirmToast(
            "Anda yakin ingin keluar?",
            () => {

                localStorage.removeItem("userRole");
                localStorage.removeItem("userEmail");
                localStorage.removeItem("userName");
                localStorage.removeItem("mandalaSession");
                sessionStorage.removeItem("mandalaSession");
                localStorage.removeItem("leaderPassword");

                window.location.href = "../../index.html";

            }
        );

    });


/* ==================================================
   INITIALIZATION
================================================== */

function initializeDashboard() {

    initializeMonitoringAssignments();

    restoreTransferredAssignments();

    refreshQueueOrder();

    updateUnreadCount();

    syncCoordinatorCheckboxes("assignModal");
    syncCoordinatorCheckboxes("editAssignmentModal");

    showPage("queue");

}

initializeDashboard();
