/* Lampiran lokal: metadata di LocalStorage, isi file di IndexedDB. */
const mandalaAttachments = (() => {
    const keys = ["officialLetter", "businessProcess", "supportingDocument"];
    const labels = {
        officialLetter: "Surat Permohonan Resmi",
        businessProcess: "Lampiran Proses Bisnis",
        supportingDocument: "Lampiran Pendukung"
    };
    function normalize(value) {
        if (!value) return [];
        return (Array.isArray(value) ? value : [value]).flatMap(item => {
            if (typeof item === "string") return item ? [{name: item}] : [];
            if (item && typeof item.name === "string" && item.name) return [{...item}];
            return [];
        });
    }
    function normalizeAll(files = {}) {
        return Object.fromEntries(keys.map(key => [key, normalize(files?.[key])]));
    }
    function names(value) { return normalize(value).map(file => file.name).join(", "); }
    function create(file) {
        const id = globalThis.crypto?.randomUUID?.() || `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        return {id, name:file.name, size:file.size, type:file.type, lastModified:file.lastModified};
    }
    let databasePromise;
    function database() {
        if (!databasePromise) databasePromise = new Promise((resolve, reject) => {
            if (!globalThis.indexedDB) { reject(new Error("IndexedDB tidak tersedia.")); return; }
            const request = indexedDB.open("mandalaAttachments", 1);
            request.onupgradeneeded = () => {
                if (!request.result.objectStoreNames.contains("files")) request.result.createObjectStore("files");
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error || new Error("Penyimpanan dokumen tidak tersedia."));
            request.onblocked = () => reject(new Error("Penyimpanan dokumen sedang digunakan."));
        }).catch(error => { databasePromise = null; throw error; });
        return databasePromise;
    }
    async function save(pending) {
        if (!pending.size) return;
        const db = await database();
        await new Promise((resolve, reject) => {
            const tx = db.transaction("files", "readwrite");
            tx.oncomplete = () => resolve();
            tx.onerror = tx.onabort = () => reject(tx.error || new Error("Gagal menyimpan dokumen."));
            const store = tx.objectStore("files");
            for (const [id, file] of pending) store.put(file, id);
        });
    }
    async function read(id) {
        if (!id) return null;
        const db = await database();
        return new Promise((resolve, reject) => {
            const request = db.transaction("files", "readonly").objectStore("files").get(id);
            request.onsuccess = () => resolve(request.result || null);
            request.onerror = () => reject(request.error);
        });
    }
    function previewType(name) {
        const ext = String(name).toLowerCase().split(".").pop();
        return ({pdf:"application/pdf", png:"image/png", jpg:"image/jpeg", jpeg:"image/jpeg"})[ext] || "";
    }
    async function access(entry, preview = false, pending) {
        const type = previewType(entry.name);
        let tab = null;
        if (preview && type) {
            tab = window.open("about:blank", "_blank");
            if (!tab) throw new Error("Izinkan tab baru untuk melihat dokumen.");
            tab.opener = null;
        }
        try {
            const file = pending || await read(entry.id);
            if (!file) throw new Error("Isi dokumen contoh belum tersedia. Unggah dokumen asli untuk melihat atau mengunduhnya.");
            // Preview hanya PDF/gambar. Format lain selalu diunduh.
            const blob = preview && type ? file.slice(0, file.size, type) : file;
            const url = URL.createObjectURL(blob);
            if (tab) tab.location.href = url;
            else {
                const link = document.createElement("a");
                link.href = url;
                link.download = entry.name;
                document.body.appendChild(link);
                link.click();
                link.remove();
            }
            setTimeout(() => URL.revokeObjectURL(url), tab ? 120000 : 1500);
        } catch (error) {
            if (tab) tab.close();
            throw error;
        }
    }
    return {keys, labels, normalize, normalizeAll, names, create, save, read, access, previewType};
})();
