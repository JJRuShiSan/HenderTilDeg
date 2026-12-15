"use client"

import Link from "next/link"
import Logo from "../ui/logo"
import Image from "@/public/sample-pfp.svg"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"

const NAVBAR = {
    avatarSrc: Image,
    tabs: [
        { id: "dashboard", label: "Dashboard", href: "/" },
        { id: "service-requests", label: "Service Requests", href: "/service-requests" },
        { id: "request-status", label: "Forespørselsstatus", href: "/request-status" },
        // { id: "form", label: "Form", href: "/form" },
    ],
}

const FOCUS_RING =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#ff6b35] focus-visible:ring-offset-2 focus-visible:ring-offset-[#1e3a5f]"

export default function Navbar() {
    const pathname = usePathname()

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed top-0 left-0 right-0 z-50 bg-[var(--bg-primary-main)] text-white shadow-lg"
        >
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                <Link
                    href="/"
                    className={`flex items-center gap-2 flex-shrink-0 rounded-full ${FOCUS_RING}`}
                >
                    {/* <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                        <img src="/htd-logo.svg" alt="HTD Logo" className="w-10 h-10" />
                    </div>
                    <span className="text-xl font-bold text-white">HTD</span> */}
                    <Logo />
                </Link>

                <nav aria-label="Primary" className="hidden md:flex gap-8">
                    {NAVBAR.tabs.map((tab) => {
                        const isActive = pathname === tab.href
                        return (
                            <Link
                                key={tab.id}
                                href={tab.href}
                                id={tab.id}
                                aria-current={isActive ? "page" : undefined}
                                className={`relative font-medium transition-colors duration-300 ${FOCUS_RING} ${
                                    isActive
                                        ? "text-[var(--button-imp)]"
                                        : "text-white hover:text-[var(--button-imp)]"
                                }`}
                            >
                                {tab.label}
                                {isActive && (
                                    <span
                                        aria-hidden="true"
                                        className="absolute left-1/2 -translate-x-1/2 -bottom-1 h-0.5 w-6 rounded-full bg-[var(--button-imp)]"
                                    />
                                )}
                            </Link>
                        )
                    })}
                </nav>

                <Link href="/profile">
                    <div className="flex-shrink-0">
                        <img
                            src="sample-pfp.svg"
                            alt="Profile"
                            width={36}
                            height={36}
                            loading="lazy"
                            decoding="async"
                            className="w-9 h-9 object-cover rounded-full border-2 border-white bg-gray-200"
                        />
                    </div>
                </Link>
            </div>
        </motion.header>
    )
}
