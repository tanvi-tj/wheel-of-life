import { toast } from "sonner";

export function clamp(n, min = 0, max = 10) {
    return Math.max(min, Math.min(max, n));
}

export function exportJSON(state) {
    const blob = new Blob([JSON.stringify(state, null, 2)], {
        type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `wheel-of-life-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
}

export function copy(text) {
    navigator.clipboard
        .writeText(text)
        .then(() => toast.success("Copied!"))
        .catch(() => toast.error("Copy failed ❌"));
}

export function generateSummary({ domains, scores, targets }) {
    const lines = [
        `Wheel of Life — ${new Date().toISOString().slice(0, 10)}`,
        `Average: ${
            domains.length
                ? (
                    domains.map((d) => scores[d] ?? 0).reduce((a, b) => a + b, 0) /
                    domains.length
                ).toFixed(1)
                : "0"
        }`,
        ...domains.map((d) => `${d}: ${scores[d] ?? 0} → ${targets[d] ?? 0}`),
    ];
    return lines.join("\n");
}