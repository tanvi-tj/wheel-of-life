import React, { useState, useRef, useEffect, useMemo } from "react";
import { Play, Pause, RefreshCcw, Copy } from "lucide-react";
import { toast } from "sonner";
import { clamp, copy } from "../utils/helpers";

export default function BrainstormSection({
                                              domains,
                                              scores,
                                              setScores,
                                              targets,
                                              setTargets,
                                              notes,
                                              setNotes,
                                              SUGGESTION_RULES,
                                          }) {
    const [activeTab, setActiveTab] = useState(domains[0] || "General");
    const [draftNotes, setDraftNotes] = useState(notes);

    const [seconds, setSeconds] = useState(60 * 60);
    const [running, setRunning] = useState(false);
    const timerRef = useRef(null);

    useEffect(() => {
        if (running) {
            timerRef.current = setInterval(
                () => setSeconds((s) => Math.max(0, s - 1)),
                1000
            );
        }
        return () => clearInterval(timerRef.current);
    }, [running]);

    const timeMMSS = useMemo(() => {
        const m = String(Math.floor(seconds / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        return `${m}:${s}`;
    }, [seconds]);

    function suggestionsFor(d) {
        return SUGGESTION_RULES[d] || ["Define one +1 step", "Remove friction"];
    }

    return (
        <div className="Card">
            <div className="CardHeader">
                <div className="CardTitle">Brainstorm Hour ⏱️</div>
                <p className="text-sm text-pink-600">Set 60 minutes to ideate goals.</p>
            </div>
            <div className="CardContent">
                <div className="flex gap-3 mb-3 items-center">
                    <div className="text-4xl font-semibold">{timeMMSS}</div>
                    <button onClick={() => setRunning((r) => !r)}>
                        {running ? <Pause /> : <Play />}
                    </button>
                    <button onClick={() => { setSeconds(60 * 60); setRunning(false); }}>
                        <RefreshCcw /> Reset
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex flex-wrap gap-2 mb-3">
                    {domains.map((d) => (
                        <button
                            key={d}
                            onClick={() => setActiveTab(d)}
                            className={`px-2 py-1 rounded text-xs ${
                                activeTab === d
                                    ? "bg-pink-500 text-white"
                                    : "bg-pink-100 text-pink-700"
                            }`}
                        >
                            {d}
                        </button>
                    ))}
                </div>

                {domains.map(
                    (d) =>
                        activeTab === d && (
                            <div key={d} className="space-y-3">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                    <div className="p-3 border rounded bg-white">
                                        <p>Current: {scores[d]}</p>
                                        <input
                                            type="range"
                                            min={0}
                                            max={10}
                                            value={scores[d]}
                                            onChange={(e) =>
                                                setScores((s) => ({ ...s, [d]: Number(e.target.value) }))
                                            }
                                        />
                                    </div>
                                    <div className="p-3 border rounded bg-white">
                                        <p>Target: {targets[d]}</p>
                                        <input
                                            type="range"
                                            min={0}
                                            max={10}
                                            value={targets[d]}
                                            onChange={(e) =>
                                                setTargets((t) => ({ ...t, [d]: clamp(Number(e.target.value)) }))
                                            }
                                        />
                                    </div>
                                    <div className="p-3 border rounded bg-white">
                                        <p>Quick +1</p>
                                        <ul>
                                            {suggestionsFor(d).map((s, i) => (
                                                <li key={i}>{s}</li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>

                                <textarea
                                    placeholder={`Brainstorm for ${d}`}
                                    value={draftNotes[d] || ""}
                                    onChange={(e) =>
                                        setDraftNotes((n) => ({ ...n, [d]: e.target.value }))
                                    }
                                    className="w-full border rounded p-2"
                                />
                                <div className="flex gap-2">
                                    <button
                                        onClick={() => {
                                            setNotes((n) => {
                                                const updated = { ...n, [d]: draftNotes[d] || "" };
                                                toast.success("Saved locally ✨");
                                                return updated;
                                            });
                                            setDraftNotes((n) => ({ ...n, [d]: "" }));
                                        }}
                                        className="px-3 py-1 bg-pink-500 text-white rounded"
                                    >
                                        Save
                                    </button>
                                    <button onClick={() => copy(notes[d] || "")}> <Copy /> Copy </button>
                                </div>
                            </div>
                        )
                )}
            </div>
        </div>
    );
}
