import React, { useState } from "react";
import { Plus, Trash2 } from "lucide-react";

export default function DomainsSection({
                                           domains,
                                           setDomains,
                                           scores,
                                           setScores,
                                           targets,
                                           setTargets,
                                           notes,
                                           setNotes,
                                       }) {
    const [newDomain, setNewDomain] = useState("");

    function addDomain() {
        const name = newDomain.trim();
        if (!name || domains.includes(name)) return;
        setDomains([...domains, name]);
        setScores({ ...scores, [name]: 5 });
        setTargets({ ...targets, [name]: 6 });
        setNotes({ ...notes, [name]: "" });
        setNewDomain("");
    }

    function removeDomain(name) {
        setDomains(domains.filter((d) => d !== name));
        const { [name]: _, ...restScores } = scores;
        const { [name]: __, ...restTargets } = targets;
        const { [name]: ___, ...restNotes } = notes;
        setScores(restScores);
        setTargets(restTargets);
        setNotes(restNotes);
    }

    return (
        <div className="Card">
            <div className="CardHeader">
                <div className="CardTitle">Domains</div>
                <p className="text-sm text-pink-600">
                    Add/remove domains to fit your life.
                </p>
            </div>
            <div className="CardContent">
                <div className="flex gap-2 mb-3">
                    <input
                        placeholder="Add domain (e.g., Spirituality)"
                        value={newDomain}
                        onChange={(e) => setNewDomain(e.target.value)}
                    />
                    <button onClick={addDomain}>
                        <Plus /> Add
                    </button>
                </div>
                <div className="flex flex-wrap gap-2">
                    {domains.map((d) => (
                        <span
                            key={d}
                            className="px-3 py-1 rounded-full bg-pink-100 border text-sm flex items-center gap-2"
                        >
              {d}
                            <button onClick={() => removeDomain(d)}>
                <Trash2 />
              </button>
            </span>
                    ))}
                </div>
            </div>
        </div>
    );
}
