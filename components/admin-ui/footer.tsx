"use client"

import Logo from "../ui/logo"
import { motion } from "framer-motion"
// import { Linkedin, Facebook, Instagram } from "lucide-react"

interface SocialLink {
    label: string
    // icon: typeof Linkedin
}

const SOCIALS: SocialLink[] = [
    // { label: "LinkedIn", icon: Linkedin },
    // { label: "Facebook", icon: Facebook },
    // { label: "Instagram", icon: Instagram },
]

const FOCUS_RING =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--button-imp)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary-main)]"

export default function Footer() {
    return (
        <footer className="bg-[var(--bg-primary-main)] text-white py-12 px-4">
            <div className="container mx-auto max-w-6xl">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                >
                    {/* Logo and Description */}
                    <div className="mb-8">
                        <div className="flex items-center gap-2 mb-4">
                            {/* <div
                                className="w-10 h-10 rounded-full bg-white flex items-center justify-center"
                                aria-hidden="true"
                            >
                                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center">
                                    <img src="/htd-logo.svg" alt="HTD Logo" className="w-10 h-10" />
                                </div>
                            </div>
                            <span className="text-xl font-bold">HTD</span> */}
                            <Logo />
                        </div>

                        <p className="text-[var(--text-light)] opacity-80 leading-relaxed max-w-2xl">
                            Hender til Deg tilbyr praktisk hjelp og omsorgstjenester til personer som ønsker støtte i hverdagen. Målet er å bidra til at kundene kan bo hjemme lengre og ha en enklere, tryggere hverdag.
                        </p>
                    </div>

                    {/* Social Media Links */}
                    {/* <div className="flex gap-6 pt-8 border-t border-white/20">
                        {SOCIALS.map(({ label, icon: Icon }) => (
                            <motion.a
                                key={label}
                                href="#"
                                onClick={(e) => e.preventDefault()}
                                aria-label={label}
                                whileHover={{ scale: 1.2 }}
                                whileTap={{ scale: 0.95 }}
                                className={`text-white hover:text-[var(--button-imp)] transition-colors duration-300 rounded-full ${FOCUS_RING}`}
                            >
                                <Icon className="w-6 h-6" />
                            </motion.a>
                        ))}
                    </div> */}

                    {/* Copyright */}
                    <div className="mt-8 pt-8 border-t border-white/20 text-center text-sm text-[var(--text-light)] opacity-60">
                        <p>&copy; {new Date().getFullYear()} Hender til Deg. All rights reserved.</p>
                    </div>
                </motion.div>
            </div>
        </footer>
    )
}
