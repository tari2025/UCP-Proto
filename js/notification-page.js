/* Notifikasi halaman penuh, dipakai oleh Client dan Tim Analis. */
function createMandalaNotificationPage({key, defaults, requestId, actionText, badgeId, onOpen, onBack, toast}) {
    const list = document.getElementById("fullNotificationList");
    const count = document.getElementById("notificationUnreadCount");
    const badge = document.getElementById(badgeId);
    const markAll = document.getElementById("markAllNotificationsRead");
    let items = [];

    function load() {
        try {
            const saved = JSON.parse(localStorage.getItem(key) || "null");
            if (Array.isArray(saved)) {
                const valid = saved.filter(item => item && typeof item === "object" && item.id != null);
                const ids = new Set(valid.map(item => String(item.id)));
                const missing = defaults.filter(item => !ids.has(String(item.id)));
                return [...valid, ...JSON.parse(JSON.stringify(missing))];
            }
        } catch (error) { console.warn("Notifikasi tidak dapat dibaca", error); }
        return JSON.parse(JSON.stringify(defaults));
    }

    function persist() {
        try { localStorage.setItem(key, JSON.stringify(items)); return true; }
        catch (error) { toast("error", "Status notifikasi tidak dapat disimpan."); return false; }
    }

    function text(tag, value, className) {
        const el = document.createElement(tag);
        el.textContent = value == null ? "" : String(value);
        if (className) el.className = className;
        return el;
    }

    function markRead(itemId) {
        items = load();
        const item = items.find(entry => String(entry.id) === String(itemId));
        if (item && item.unread) {
            item.unread = false;
            persist();
        }
        render();
    }

    function makeAction(label, callback, className = "") {
        const button = text("button", label, "full-notification-text-action " + className);
        button.type = "button";
        button.addEventListener("click", callback);
        return button;
    }

    function render() {
        items = load();
        const cards = [];
        const unread = items.filter(item => item.unread).length;
        count.textContent = unread + " belum dibaca";
        badge.textContent = unread;
        badge.style.display = unread ? "flex" : "none";
        markAll.disabled = unread === 0;
        if (!items.length) {
            list.replaceChildren(text("p", "Belum ada notifikasi.", "full-notification-empty"));
            return;
        }
        for (const item of items) {
            const article = document.createElement("article");
            article.className = "full-notification-item " + (item.unread ? "unread" : "read");
            article.dataset.notificationId = item.id;
            const message = document.createElement("div");
            message.className = "full-notification-message";
            message.appendChild(text("p", item.title || "Notifikasi"));
            const description = item.description || item.message || "";
            if (description) message.appendChild(text("p", description, "full-notification-description"));
            const actions = document.createElement("div");
            actions.className = "full-notification-actions";
            const id = requestId(item);
            if (id != null) {
                actions.appendChild(makeAction(actionText, () => {
                    markRead(item.id);
                    onOpen(id);
                }));
            }
            if (item.unread) {
                actions.appendChild(makeAction("Tandai dibaca", () => markRead(item.id), "full-notification-mark"));
            }
            if (actions.children.length) message.appendChild(actions);
            article.append(message, text("span", item.date || "", "full-notification-time"));
            cards.push(article);
        }
        list.replaceChildren(...cards);
    }

    markAll.addEventListener("click", () => {
        items = load().map(item => ({...item, unread: false}));
        if (persist()) {
            render();
            toast("success", "Semua notifikasi berhasil ditandai dibaca.");
        }
    });
    document.getElementById("backFromNotifications").addEventListener("click", onBack);
    window.addEventListener("storage", event => {
        if (event.key === key || event.key === null) render();
    });
    items = load();
    try {
        if (localStorage.getItem(key) !== JSON.stringify(items)) {
            localStorage.setItem(key, JSON.stringify(items));
        }
    } catch (error) { console.warn("Notifikasi demo tidak dapat disimpan", error); }
    render();
    return {render, markRead};
}
