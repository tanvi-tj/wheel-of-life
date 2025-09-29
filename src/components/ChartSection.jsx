import React from "react";
import { Download, Copy, RefreshCcw } from "lucide-react";
import {
    RadarChart,
    Radar,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from "recharts";
import { exportJSON, copy } from "../utils/helpers";

export default function ChartSection({
                                         chartData,
                                         showTargets,
                                         setShowTargets,
                                         domains,
                                         scores,
                                         targets,
                                         notes,
                                     }) {
    return (
        <div className="Card">
            <div className="CardHeader">
                <div className="CardTitle">Wheel of Life 💖</div>
                <p className="text-sm text-pink-600">
                    Rate each domain 0–10. Then set a target (+1) and brainstorm tiny
                    actions.
                </p>
            </div>
            <div className="CardContent">
                <div className="h-80 w-full">
                    <ResponsiveContainer>
                        <RadarChart data={chartData} cx="50%" cy="50%" outerRadius="75%">
                            <PolarGrid />
                            <PolarAngleAxis dataKey="domain" tick={{ fontSize: 12 }} />
                            <PolarRadiusAxis angle={30} domain={[0, 10]} tick={{ fontSize: 10 }} />
                            <Radar name="Score" dataKey="score" fillOpacity={0.3} />
                            {showTargets && (
                                <Radar name="Target" dataKey="target" fillOpacity={0.15} />
                            )}
                        </RadarChart>
                    </ResponsiveContainer>
                </div>
                <div className="flex gap-2 mt-3 items-center flex-wrap">
                    <input
                        type="checkbox"
                        checked={showTargets}
                        onChange={(e) => setShowTargets(e.target.checked)}
                    />
                    <label className="text-sm">Show targets</label>
                    <button
                        className="px-3 py-2 bg-pink-500 text-white rounded"
                        onClick={() =>
                            exportJSON({ domains, scores, targets, notes, date: new Date().toISOString() })
                        }
                    >
                        <Download className="w-4 h-4 mr-2 inline" /> Export JSON
                    </button>
                    <button
                        className="px-3 py-2 bg-pink-500 text-white rounded"
                        onClick={() =>
                            copy(
                                domains.map((d) => `${d}: ${scores[d] ?? 0} → ${targets[d] ?? 0}`).join("\n")
                            )
                        }
                    >
                        <Copy className="w-4 h-4 mr-2 inline" /> Copy Summary
                    </button>
                    <button
                        className="px-3 py-2 bg-pink-500 text-white rounded"
                        onClick={() => window.location.reload()}
                    >
                        <RefreshCcw className="w-4 h-4 mr-2 inline" /> Reset
                    </button>
                </div>
            </div>
        </div>
    );
}
