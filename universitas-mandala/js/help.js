/* Bantuan kontekstual bersama. Tidak mengubah alur, data, atau navigasi utama. */
(() => {
    "use strict";
    const role = document.currentScript.dataset.role;
    const trigger = document.getElementById("mandalaHelpBtn");
    if (!trigger) return;

    const topics = {
        client: [
            {page:"requestsPage", q:"Bagaimana cara membuat pengajuan baru?", a:"Pada Permintaan Saya, klik tombol pengajuan baru. Isi informasi dan unggah surat permohonan resmi serta lampiran proses bisnis. Klik Kirim Permintaan untuk menyerahkannya kepada Tim Analis, atau simpan sebagai draf jika belum lengkap."},
            {page:"requestsPage", q:"Apa arti setiap status pengajuan?", a:"Draf: belum dikirim. Menunggu Review: dalam antrean pemeriksaan. Perlu Revisi: masih membutuhkan perbaikan. Siap Dikerjakan: telah lolos pemeriksaan. Selesai: pengajuan sudah selesai dan detailnya hanya dapat dilihat."},
            {page:"requestFormPage", q:"Bagaimana cara mengisi form pengajuan?", a:"Isi semua kolom bertanda * saat mengirim. Jelaskan tujuan, calon pengguna, fitur, dan alur kebutuhan aplikasi. PIC adalah orang yang dapat dihubungi. Pilih deadline kebutuhan; proses pengerjaan tetap mengikuti antrean."},
            {page:"requestFormPage", q:"Bagaimana cara menambahkan beberapa lampiran?", a:"Klik Tambah file pada kategori dokumen yang sesuai. Gunakan Ctrl + klik untuk memilih beberapa file di komputer, atau tambahkan file secara bertahap. Periksa daftar file sebelum mengirim."},
            {page:"requestFormPage", q:"Bagaimana cara merevisi atau melanjutkan draf?", a:"Klik Detail pada daftar permintaan yang belum berstatus Selesai. Jika ada catatan perbaikan, periksa catatan tersebut. Ubah data atau lampiran, kemudian klik Kirim Revisi atau Simpan sebagai Draf."},
            {page:"requestDetailPage", q:"Mengapa pengajuan Selesai tidak dapat diedit?", a:"Pengajuan berstatus Selesai merupakan hasil yang telah diproses. Informasi dan dokumennya dapat dilihat pada Detail, tetapi pengajuannya tidak dapat diubah lagi."},
            {page:"clientNotificationsPage", q:"Bagaimana cara melihat pemberitahuan?", a:"Klik ikon lonceng di header. Buka pengajuan dari notifikasi yang memiliki tombol tindak lanjut. Gunakan Tandai semua dibaca untuk menghapus indikator belum dibaca."},
            {page:"profilePage", q:"Bagaimana cara mengelola profil?", a:"Buka menu akun Client lalu Pengaturan. Gunakan tombol ubah profil, ubah foto, atau ubah password yang tersedia."}
        ],
        analisis: [
            {page:"dashboardPage", q:"Bagaimana cara memeriksa pengajuan?", a:"Buka Semua Pengajuan. Gunakan pencarian, filter status, atau kartu ringkasan, lalu klik Lihat pada pengajuan yang akan diperiksa. Pengajuan yang telah dikirim hasilnya dapat dibuka sebagai detail."},
            {page:"reviewPage", q:"Bagaimana cara menilai kesiapan pengajuan?", a:"Tinjau data dan dokumen Client. Centang tiga aspek yang sudah sesuai: kelengkapan dokumen, kejelasan kebutuhan, dan kejelasan proses bisnis. Data dari Client bersifat hanya lihat."},
            {page:"reviewPage", related:["comparisonPage"], q:"Kapan catatan perbaikan harus diisi?", a:"Catatan wajib hanya untuk keputusan Perlu Revisi. Jika semua aspek sesuai, keputusan Siap Dikerjakan langsung terpilih dan catatan boleh dikosongkan. Analis dapat mengubah pilihan keputusan secara manual. Pilih urgensi sebelum mengirim persetujuan."},
            {page:"reviewPage", related:["comparisonPage"], q:"Apa perbedaan rekomendasi urgensi dan keputusan analis?", a:"Urgensi menunjukkan prioritas kebutuhan aplikasi (high, medium, atau low). Keputusan analis menentukan apakah pengajuan perlu revisi atau siap dikerjakan setelah pemeriksaan."},
            {page:"comparisonPage", q:"Bagaimana cara memeriksa pengajuan revisi?", a:"Pada pengajuan dengan versi sebelumnya, bandingkan data lama dan terbaru pada tabel. Baris yang berubah ditandai. Periksa dokumen terbaru, lalu isi hasil analisis dan penilaian kesiapan."},
            {page:"reviewPage", related:["comparisonPage"], q:"Apa fungsi Mandala AI dan Auto-Isi Analisis AI?", a:"Fitur AI pada prototype ini memberikan contoh ringkasan atau saran analisis. Analis dapat meninjau dan mengubah isinya sebelum mengirim keputusan akhir."},
            {page:"reviewPage", related:["comparisonPage"], q:"Bagaimana cara menyimpan dan mengirim penilaian?", a:"Klik Simpan Draf untuk melanjutkan pemeriksaan nanti. Jika hasil sudah benar, klik Kirim Hasil Penilaian dan konfirmasi. Gunakan Batal untuk kembali tanpa menyimpan perubahan yang belum disimpan."},
            {page:"notificationsPage", q:"Bagaimana mengetahui pengajuan atau revisi baru?", a:"Klik ikon lonceng di header untuk melihat pemberitahuan. Buka pengajuan melalui notifikasi yang memiliki tindakan, atau tandai semua pemberitahuan dibaca."},
            {page:"profilePage", q:"Bagaimana cara mengatur profil?", a:"Buka menu akun Tim Analis, pilih Pengaturan, lalu gunakan tombol untuk mengubah profil, foto, atau password."}
        ],
        leader: [
            {page:"queuePage", q:"Bagaimana cara mengatur antrean aplikasi?", a:"Pada Antrean Aplikasi, pilih urgensi high, medium, atau low dan tentukan urutan prioritas. Urutan 1 merupakan prioritas pertama. Rekomendasi analis menjadi pertimbangan untuk pilihan Leader."},
            {page:"queuePage", q:"Bagaimana cara menugaskan programmer?", a:"Klik Assign pada aplikasi. Pilih minimal satu programmer sesuai beban kerja, lalu pilih satu coordinator dari anggota yang ditugaskan. Klik Assign untuk mengonfirmasi penugasan."},
            {page:"workloadPage", q:"Bagaimana cara membaca beban programmer?", a:"Lihat aplikasi aktif, progres, dan deadline masing-masing programmer. Bandingkan skor serta kategori ringan, sedang, atau berat sebelum menambahkan penugasan."},
            {page:"monitoringPage", q:"Bagaimana cara memantau aplikasi yang sedang dikerjakan?", a:"Buka Monitoring & Penugasan. Periksa persentase progres, status, urgensi, deadline, laporan progres, susunan tim, serta riwayat penugasan yang tersedia."},
            {page:"monitoringPage", q:"Bagaimana cara mengubah tim atau coordinator?", a:"Klik Ubah pada aplikasi di Monitoring & Penugasan. Pilih anggota tim, jadikan salah satu anggota sebagai coordinator, lalu simpan dengan tombol Ubah."},
            {page:"notificationPage", q:"Bagaimana cara melihat dan menandai notifikasi?", a:"Klik ikon lonceng pada header untuk melihat pemberitahuan. Pilih Tandai semua dibaca untuk menghilangkan indikator belum dibaca."},
            {page:"profilePage", q:"Bagaimana cara mengatur profil Leader?", a:"Klik profil Leader pada header, lalu pilih Pengaturan. Gunakan tombol yang tersedia untuk mengubah informasi akun, foto profil, atau password."}
        ]
    };
    const roleNames = {client:"Client",analisis:"Tim Analisis",leader:"Leader"};
    const pageNames = {
        requestsPage:"Permintaan Saya",requestFormPage:"Form Pengajuan",requestDetailPage:"Detail Pengajuan",
        dashboardPage:"Semua Pengajuan",reviewPage:"Review Pengajuan",comparisonPage:"Perbandingan Revisi",
        queuePage:"Antrean Aplikasi",workloadPage:"Beban Programmer",monitoringPage:"Monitoring & Penugasan",
        clientNotificationsPage:"Notifikasi",notificationsPage:"Notifikasi",notificationPage:"Notifikasi",profilePage:"Profil"
    };
    const roleTopics = topics[role] || [];

    // Dialog native: fokus terkunci di dialog, Escape dan tombol tutup tetap berfungsi.
    const dialog = document.createElement("dialog");
    dialog.id = "mandalaHelpDialog";
    dialog.className = "mandala-help-dialog";
    dialog.setAttribute("aria-labelledby", "mandalaHelpTitle");
    dialog.innerHTML = `
        <div class="mandala-help-heading">
            <div>
                <h2 id="mandalaHelpTitle">Pusat Bantuan</h2>
                <p id="mandalaHelpContext"></p>
            </div>
            <button type="button" class="mandala-help-close" aria-label="Tutup Pusat Bantuan">×</button>
        </div>
        <div class="mandala-help-content">
            <label for="mandalaHelpSearch">Cari panduan</label>
            <input type="search" id="mandalaHelpSearch" placeholder="Contoh: revisi, status, pengajuan" autocomplete="off" autofocus>
            <p id="mandalaHelpResult" class="mandala-help-result" aria-live="polite"></p>
            <div id="mandalaHelpTopics" class="mandala-help-topics"></div>
        </div>
    `;
    document.body.appendChild(dialog);
    const contextLabel = dialog.querySelector("#mandalaHelpContext");
    const search = dialog.querySelector("#mandalaHelpSearch");
    const list = dialog.querySelector("#mandalaHelpTopics");
    const count = dialog.querySelector("#mandalaHelpResult");
    const related = (topic, page) => topic.page === page || (topic.related || []).includes(page);
    let activePage = "";
    function renderTopics(openRelevant = false) {
        const query = search.value.toLocaleLowerCase("id-ID").trim();
        const matches = roleTopics.filter(t => (t.q+" "+t.a).toLocaleLowerCase("id-ID").includes(query));
        matches.sort((a,b) => Number(related(b,activePage)) - Number(related(a,activePage)));
        list.replaceChildren();
        count.textContent = query ? matches.length+" panduan ditemukan" : "";
        if (!matches.length) {
            const empty = document.createElement("p");
            empty.className = "mandala-help-empty";
            empty.textContent = "Tidak ada panduan yang cocok. Coba kata kunci lain.";
            list.appendChild(empty);
            return;
        }
        matches.forEach((topic,index) => {
            const details = document.createElement("details");
            const summary = document.createElement("summary");
            summary.textContent = topic.q;
            const answer = document.createElement("p");
            answer.textContent = topic.a;
            details.append(summary, answer);
            if (index === 0 && openRelevant && related(topic,activePage)) details.open = true;
            list.appendChild(details);
        });
    }
    trigger.addEventListener("click", () => {
        hideTip();
        if (dialog.open) return;
        const visiblePage = document.querySelector("main > section:not(.hidden)");
        activePage = visiblePage?.id || "";
        contextLabel.textContent = roleNames[role] + (pageNames[activePage] ? " · " + pageNames[activePage] : "");
        search.value = "";
        search.placeholder = role === "leader" ? "Contoh: assign, beban, urgensi" : "Contoh: revisi, status, pengajuan";
        renderTopics(true);
        dialog.showModal();
        trigger.setAttribute("aria-expanded","true");
    });
    search.addEventListener("input", () => renderTopics(false));
    dialog.querySelector(".mandala-help-close").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", event => {
        if (event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
    dialog.addEventListener("close", () => {
        trigger.setAttribute("aria-expanded","false");
        // Pemicu bantuan berada di menu profil yang sudah ditutup.
        const accountTrigger = document.getElementById(role === "client" ? "accountDropdownBtn" : "profileBtn");
        (accountTrigger || trigger).focus();
    });
    trigger.setAttribute("aria-expanded","false");

    // Tip yang dapat dibuka dengan klik, sentuh, Enter, atau Spasi.
    const popup = document.createElement("div");
    popup.id = "mandalaTipPopup";
    popup.className = "mandala-tip-popup";
    popup.setAttribute("role","status");
    popup.hidden = true;
    document.body.appendChild(popup);
    let activeTip = null;
    function hideTip() {
        if (activeTip) {
            activeTip.setAttribute("aria-expanded","false");
            activeTip = null;
        }
        popup.hidden = true;
    }
    function placeTip(button) {
        const rect = button.getBoundingClientRect();
        const gap = 8;
        const width = popup.offsetWidth;
        const height = popup.offsetHeight;
        const left = Math.max(12, Math.min(rect.left, window.innerWidth - width - 12));
        let top = rect.bottom + gap;
        if (top + height > window.innerHeight - 12) top = rect.top - height - gap;
        popup.style.left = left+"px";
        popup.style.top = Math.max(12,top)+"px";
    }
    document.querySelectorAll("[data-help-tip]").forEach(button => {
        button.setAttribute("aria-controls",popup.id);
        button.addEventListener("click", () => {
            const wasActive = activeTip === button;
            hideTip();
            if (wasActive) return;
            activeTip = button;
            popup.textContent = button.dataset.helpTip;
            popup.hidden = false;
            button.setAttribute("aria-expanded","true");
            placeTip(button);
        });
    });
    document.addEventListener("click", e => {
        if (activeTip && !activeTip.contains(e.target) && !popup.contains(e.target)) hideTip();
    });
    document.addEventListener("keydown", e => {
        if (e.key === "Escape" && activeTip) {
            const button = activeTip;
            hideTip();
            button.focus();
        }
    });
    window.addEventListener("resize", hideTip);
    window.addEventListener("scroll", hideTip, true);
})();
