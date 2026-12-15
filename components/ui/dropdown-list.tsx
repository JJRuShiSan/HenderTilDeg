import Button from "@/components/ui/button"
import { motion } from "framer-motion"
import { X, Plus } from "lucide-react"

interface DropdownListProps {
    items: string[],
    onRemove: (index: number) => void
    onAdd: () => void
    // children: React.ReactNode
}

export default function DropdownList({
    items,
    onRemove,
    onAdd,
}: DropdownListProps) {
    return (    
        <>
            {items.map((item, index) => (
                <div
                    key={index}
                    // initial={{ opacity: 0, x: 0 }}
                    // animate={{ opacity: 1, x: 0 }}
                    // transition={{ duration: 0.3, delay: index * 0.1 }}
                    className="flex items-center justify-between bg-[var(--bg-main)] rounded-lg px-4 py-3"
                >
                    <span className="font-semibold text-[var(--text-main)]">{item}</span>
                    <button
                        onClick={() => onRemove(index)}
                        className="text-[var(--text-main)]"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>
            ))}
        
            <Button
                label={
                    <div className="flex items-center justify-center gap-2">
                        <Plus className="w-5 h-5" />
                        <span className="ml-2">LEGG TIL</span>
                    </div>
                }
                onClick={onAdd}
                // variant="primary"
                // 30%
            />
        </>
    )
}