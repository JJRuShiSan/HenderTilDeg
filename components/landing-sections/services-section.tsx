"use client"

import Button from "../ui/button"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Briefcase, X } from "lucide-react"
import { services, type Service } from "./services"

const FOCUS_RING =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--button-imp)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"

export default function ServicesSection() {
    const [expandedId, setExpandedId] = useState<number | null>(null)

    const handleCardToggle = (id: number) => {
        // Always open the clicked card. Re-clicking the already-open card
        // is a no-op (no collapse); clicking a different card switches.
        setExpandedId(id)
    }

    const handleClose = (
        event: React.MouseEvent<HTMLButtonElement>,
        id: number
    ) => {
        // Don't let the click bubble up to the outer card and re-open it.
        event.stopPropagation()
        if (expandedId === id) {
            setExpandedId(null)
        }
    }

    const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>, id: number) => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault()
            handleCardToggle(id)
        }
    }

    return (
        <section id="service" className="py-20 px-4 bg-[var(--bg-main)]">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                        <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-main)]">
                            Vi kommer til deg!
                        </h2>
                        <div className="bg-[var(--secondary)]/15 px-6 py-4 rounded-lg flex-1 md:flex-none">
                            <p className="text-[var(--text-main)] opacity-80">
                                Her er hva vi kan hjelpe deg med    
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* Services Grid
                    NOTE: With a 3-col grid and an expanded card spanning 2x2,
                    you will get an orphaned slot. Adjust grid layout or
                    restructure cards when wiring up real service data. */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {services.map((service: Service, index) => {
                        const isExpanded = expandedId === service.id
                        return (
                            <motion.div
                                key={service.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                viewport={{ once: true }}
                                role="button"
                                tabIndex={0}
                                aria-expanded={isExpanded}
                                aria-controls={`service-panel-${service.id}`}
                                onClick={() => handleCardToggle(service.id)}
                                onKeyDown={(e) => handleKeyDown(e, service.id)}
                                className={`cursor-pointer rounded-full ${FOCUS_RING}`}
                            >
                                <motion.div
                                    layout
                                    transition={{ duration: 0.3, ease: "easeInOut" }}
                                    className={`relative rounded-3xl p-8 h-full transition-all duration-300 overflow-hidden ${
                                        isExpanded
                                            ? "bg-white ring-2 ring-[var(--button-imp)] md:col-span-2 md:row-span-2 shadow-xl"
                                            : "bg-white shadow-lg hover:shadow-xl"
                                    }`}
                                >
                                    {/* Close button — only visible when expanded */}
                                    {isExpanded && (
                                        <motion.button
                                            type="button"
                                            onClick={(e) => handleClose(e, service.id)}
                                            aria-label="Lukk"
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            exit={{ opacity: 0, scale: 0.8 }}
                                            transition={{ duration: 0.2 }}
                                            className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center bg-[var(--secondary)]/15 hover:bg-[var(--button-imp)] hover:text-white text-[var(--text-main)] transition-colors ${FOCUS_RING}`}
                                        >
                                            <X className="w-5 h-5" />
                                        </motion.button>
                                    )}

                                    {/* Icon */}
                                    <motion.div
                                        initial={{ scale: 1 }}
                                        animate={{ scale: isExpanded ? 1 : 1 }}
                                        transition={{ duration: 0.3 }}
                                        className="mb-4"
                                    >
                                        <Briefcase className="w-8 h-8 text-[var(--bg-primary-main)]" />
                                    </motion.div>

                                    {/* Title */}
                                    <h3 className="text-2xl font-bold text-[var(--text-main)] mb-4">
                                        {service.title}
                                    </h3>

                                    {/* Description */}
                                    <AnimatePresence mode="wait">
                                        {isExpanded ? (
                                            <motion.div
                                                id={`service-panel-${service.id}`}
                                                key="expanded"
                                                initial={{ opacity: 0, height: 0 }}
                                                animate={{ opacity: 1, height: "auto" }}
                                                exit={{ opacity: 0, height: 0 }}
                                                transition={{ duration: 0.3 }}
                                            >
                                                <p className="text-[var(--text-main)] opacity-80 mb-6 leading-relaxed">
                                                    {service.fullDescription}
                                                </p>

                                                {/* CTA Button */}
                                                {/* <motion.button
                                                    initial={{ opacity: 0, y: 10 }}
                                                    animate={{ opacity: 1, y: 0 }}
                                                    transition={{ duration: 0.3, delay: 0.1 }}
                                                    className="w-full bg-[var(--button-imp)] hover:brightness-90 text-white font-bold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 active:scale-95"
                                                >
                                                    REQUEST THIS SERVICE
                                                </motion.button> */}
                                                <Button
                                                    label="REQUEST THIS SERVICE"
                                                    fullWidth
                                                    // onClick={() => scrollToForm(service.id)}
                                                />
                                            </motion.div>
                                        ) : (
                                            <motion.p
                                                key="collapsed"
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                exit={{ opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="text-[var(--text-main)] opacity-80 line-clamp-3"
                                            >
                                                {service.fullDescription}
                                            </motion.p>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            </motion.div>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
