import { motion } from "framer-motion"

interface ButtonProps {
  label: React.ReactNode
  onClick?: () => void
  type?: "button" | "submit" | "reset"
  variant?: "primary" | "secondary"
  fullWidth?: boolean
  disabled?: boolean
  loading?: boolean
  icon?: React.ReactNode
}

export default function Button({
  label,
  onClick,
  type = "button",
  variant = "primary",
  fullWidth = false,
  disabled = false,
  loading = false,
  icon,
}: ButtonProps) {
  const base =
    "font-bold py-3 px-6 rounded-lg transition-all duration-300 transform active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"

  const variants = {
    primary:
      "bg-[var(--button-imp)] hover:brightness-90 text-white",
    secondary:
      "bg-transparent border-2 border-[var(--button-imp)] text-[var(--button-imp)] hover:bg-[var(--button-imp)] hover:text-white",
  }

  return (
    <motion.button
      initial={{ opacity: 0, y: 0 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        ${base}
        ${variants[variant]}
        ${fullWidth ? "w-full" : "w-auto"}
      `}
    >
      {loading ? "Laster..." : (
        <>
          {icon}
          {label}
        </>       
      )}
    </motion.button>
  )
}