import { AnimatePresence, motion } from "framer-motion";
import { ChevronRight } from "lucide-react";

interface DropdownCardProps {
    title: React.ReactNode;
    isOpen: boolean;
    onToggle: () => void;
    children: React.ReactNode;
    delay?: number;
}

export default function DropdownCard({
    title,
    isOpen,
    onToggle,
    children,
    delay = 0,
}: DropdownCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay }}
        >
            <button
                onClick={onToggle}
                className="w-full flex items-center justify-between relative z-10 bg-[var(--card-bg)] text-[var(--text-main)] border border-[var(--card-border)] py-4 px-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300"
            >
                <span className="text-lg font-semibold">{title}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ChevronRight className="w-6 h-6 text-[var(--text-main)]" />
                </motion.div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration:0.3 }}
                        className="w-[95%] mx-auto bg-[var(--card-bg)] text-[var(--text-main)] border border-t-white border-[var(--card-border)] rounded-b-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden"
                    >
                        <div className="py-4 px-6 space-y-3">{children}</div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    )
}{}