import React, { useState, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { loadState, saveState } from "../utils/storage";
import { clamp, generateSummary } from "../utils/helpers";
import { DEFAULT_DOMAINS, SUGGESTION_RULES } from "../constants";

import ChartSection from "./ChartSection";
import BrainstormSection from "./BrainstormSection";
import DomainsSection from "./DomainsSection";
import WeeklyNotes from "./WeeklyNotes";

export default function WheelOfLifeApp() {
    const loaded = loadState();

    const [domains, setDomains] = useState(loaded?.domains || DEFAULT_DOMAINS);
    const [scores, setScores] = useState(
        loaded?.scores || Object.fromEntries(domains.map((d) => [d, 5]))
    );
    const [targets, setTargets] = useState(
        loaded?.targets ||
        Object.fromEntries(domains.map((d) => [d, clamp((scores[d] ?? 5) + 1)]))
    );
    const [notes, setNotes] = useState(loaded?.notes || {});
    const [completedMap, setCompletedMap] = useState(loaded?.completedMap || {});
    const [showTargets, setShowTargets] = useState(loaded?.showTargets ?? true);

    useEffect(() => {
        saveState({
            domains,
            scores,
            targets,
            notes,
            completedMap,
            showTargets,
        });
    }, [domains, scores, targets, notes, completedMap, showTargets]);

    const chartData = useMemo(() => {
        return domains.map((d) => ({
            domain: d,
            score: scores[d] ?? 0,
            target: targets[d] ?? clamp((scores[d] ?? 0) + 1),
        }));
    }, [domains, scores, targets]);

    return (
        <div className="min-h-screen bg-pink-50 text-pink-900 p-4 md:p-8">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6">
                <ChartSection
                    chartData={chartData}
                    showTargets={showTargets}
                    setShowTargets={setShowTargets}
                    domains={domains}
                    scores={scores}
                    targets={targets}
                    notes={notes}
                />

                <BrainstormSection
                    domains={domains}
                    scores={scores}
                    setScores={setScores}
                    targets={targets}
                    setTargets={setTargets}
                    notes={notes}
                    setNotes={setNotes}
                    SUGGESTION_RULES={SUGGESTION_RULES}
                />

                <DomainsSection
                    domains={domains}
                    setDomains={setDomains}
                    scores={scores}
                    setScores={setScores}
                    targets={targets}
                    setTargets={setTargets}
                    notes={notes}
                    setNotes={setNotes}
                />

                <WeeklyNotes
                    notes={notes}
                    completedMap={completedMap}
                    setCompletedMap={setCompletedMap}
                />
            </div>
        </div>
    );
}
