/* Popup profil kecil, di bawah tombol akun pada header. */
function createMandalaProfileMenu({triggerId, onSettings}) {
    const trigger = document.getElementById(triggerId);
    const menu = document.getElementById("profileMenu");
    const closeButton = document.getElementById("profileMenuClose");
    const settingsButton = document.getElementById("profileMenuSettings");
    const logoutButton = menu.querySelector(".mandala-profile-menu-logout");

    function close() {
        menu.classList.add("hidden");
        trigger.setAttribute("aria-expanded", "false");
    }

    trigger.addEventListener("click", () => {
        if (menu.classList.contains("hidden")) {
            menu.classList.remove("hidden");
            trigger.setAttribute("aria-expanded", "true");
        } else {
            close();
        }
    });
    closeButton.addEventListener("click", close);
    settingsButton.addEventListener("click", () => {
        close();
        onSettings();
    });
    // Menutup menu profil sebelum dialog bantuan asli dibuka.
    document.getElementById("mandalaHelpBtn")?.addEventListener("click", close);
    logoutButton.addEventListener("click", close);
    document.addEventListener("click", event => {
        if (!menu.contains(event.target) && !trigger.contains(event.target)) close();
    });
    document.addEventListener("keydown", event => {
        if (event.key === "Escape" && !menu.classList.contains("hidden")) {
            close();
            trigger.focus?.();
        }
    });
    return {close};
}
