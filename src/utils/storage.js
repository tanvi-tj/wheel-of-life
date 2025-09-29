export function loadState() {
    try {
        const raw = localStorage.getItem("wol_state_v1");
        return raw ? JSON.parse(raw) : null;
    } catch {
        return null;
    }
}

export function saveState(state) {
    try {
        localStorage.setItem("wol_state_v1", JSON.stringify(state));
    } catch {}
}