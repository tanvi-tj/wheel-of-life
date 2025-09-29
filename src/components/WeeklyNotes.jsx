import React from "react";

export default function WeeklyNotes({ notes, completedMap, setCompletedMap }) {
    function completeTask(domain, idx) {
        setCompletedMap((prev) => {
            const next = { ...prev, [domain]: { ...(prev[domain] || {}) } };
            next[domain][idx] = true;
            return next;
        });
    }

    return (
        <div className="Card">
            <div className="CardHeader">
                <div className="CardTitle">Weekly Notes</div>
            </div>
            <div className="CardContent">
                <div className="p-3 border rounded bg-white">
                    <p className="font-medium mb-2">To Do List</p>
                    <ul className="ml-2 space-y-2">
                        {Object.entries(notes).map(([domain, text]) =>
                                text.trim()
                                    ? text.split("\n").map((line, idx) => {
                                        if (!line.trim() || completedMap[domain]?.[idx]) return null;
                                        return (
                                            <li key={`${domain}-${idx}`} className="flex gap-2">
                                                <input
                                                    type="checkbox"
                                                    onChange={() => completeTask(domain, idx)}
                                                />
                                                <span>
                          <span className="font-semibold">{domain}:</span>{" "}
                                                    {line.trim()}
                        </span>
                                            </li>
                                        );
                                    })
                                    : null
                        )}
                    </ul>

                    <p className="font-medium mt-4 mb-2">Task Done ✅</p>
                    <ul className="ml-2 space-y-2">
                        {Object.entries(notes).map(([domain, text]) =>
                                text.trim()
                                    ? text.split("\n").map((line, idx) => {
                                        if (!completedMap[domain]?.[idx]) return null;
                                        return (
                                            <li key={`done-${domain}-${idx}`} className="flex gap-2">
                                                <span>✅</span>
                                                <span>
                          <span className="font-semibold">{domain}:</span>{" "}
                                                    {line.trim()}
                        </span>
                                            </li>
                                        );
                                    })
                                    : null
                        )}
                    </ul>
                </div>
            </div>
        </div>
    );
}
