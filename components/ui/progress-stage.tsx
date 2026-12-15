"use client"

import { motion } from "framer-motion"

export type ServiceStage = 1 | 2 | 3 | 4 | 5

interface ProgressStageProps {
    stage: ServiceStage
}

const STAGES: { id: ServiceStage; label: string }[] = [
    { id: 1, label: "Innledende forespørsel" },
    { id: 2, label: "Forespørsel mottatt" },
    { id: 3, label: "Tjenesteleverandør tildelt" },
    { id: 4, label: "Tjeneste pågår" },
    { id: 5, label: "Tjeneste fullført" },
]

// Horizontal offset, in container-width fractions, from each end of the row
// to the center of the first / last node card. Matches the row's `px-4`.
// Computed as (1rem / fullWidth) — but since we don't know fullWidth at
// runtime, we use the same `style={{ left, right }}` pair as the background
// bar so the filled bar is guaranteed to span only between node centers.
const NODE_INSET = "1rem"

export default function ProgressStage({ stage }: ProgressStageProps) {
    // Fraction of the gap between first and last node centers that should be filled.
    // gap = 1 (since the number of gaps = STAGES.length - 1).
    const fillFraction = (stage - 1) / (STAGES.length - 1)

    return (
        <div className="mt-4">
            <div className="flex items-start justify-between relative px-4">
                {/* Background connecting line (spans between first and last node centers) */}
                <div
                    className="absolute top-3 h-0.5 bg-gray-200"
                    style={{ left: NODE_INSET, right: NODE_INSET }}
                />

                {/* Animated filled connecting line — clipped to the same span as the background,
                    so the colored portion never extends past the first or last node. */}
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `calc((100% - 2 * ${NODE_INSET}) * ${fillFraction})` }}
                    transition={{ duration: 0.8 }}
                    className="absolute top-3 h-0.5 bg-[var(--button-imp)]"
                    style={{ left: NODE_INSET }}
                />

                {STAGES.map((s) => {
                    const isCompleted = stage > s.id
                    const isCurrent = stage === s.id

                    return (
                        <div
                            key={s.id}
                            className="flex flex-col items-center gap-2 relative z-10 flex-1"
                        >
                            <motion.div
                                initial={false}
                                animate={{
                                    scale: isCurrent ? 1.15 : 1,
                                    backgroundColor:
                                        isCompleted || isCurrent
                                            ? "var(--button-imp)"
                                            : "var(--card-border)",
                                }}
                                transition={{ duration: 0.3 }}
                                className="w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold"
                            >
                                {isCompleted ? "✓" : s.id}
                            </motion.div>
                            <span
                                className={`text-[10px] md:text-xs text-center max-w-[80px] leading-tight ${
                                    isCurrent
                                        ? "font-semibold text-[var(--bg-primary-main)]"
                                        : "text-[var(--text-main)] opacity-70"
                                }`}
                            >
                                {s.label}
                            </span>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
