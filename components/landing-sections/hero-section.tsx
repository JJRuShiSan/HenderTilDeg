"use client"

import Image from "next/image"
import Link from "next/link"
import { motion } from "framer-motion"
import { ChevronRight } from "lucide-react"

export default function Hero() {
  const steps = [
    'Velg en tjeneste',
    'Fyll ut skjemaet',
    'Vi kommer til deg!',
  ];

  return (
    <section id="hero" className="bg-[var(--bg-main)]">
      <div className="pt-32 px-4 bg-[var(--bg-main)]">
        <div className="container mx-auto max-w-6xl px-4 max-h-6xl">
            <nav aria-label="Admin" className="hidden md:flex gap-8">
                <Link href="/admin" className={`flex items-center gap-2`}>
                    <span className="text-sm font-medium text-white">Admin</span>
                </Link>
            </nav>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Left side - Logo */}
            <Image
                src="htd-logo.svg"
                alt="Hender til Deg logo"
                width={64}
                height={64}
                className="relative ml-10 md:ml-20 w-64 h-64 md:w-80 md:h-80"
                priority
            />

            {/* Right side - Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
            >
              <h1 className="text-4xl md:text-5xl font-bold text-[var(--text-main)] mb-6 leading-tight">
                Trenger du hjelp i{" "}
                <span className="text-[var(--button-imp)]">hverdagen?</span>
              </h1>

              <div className="w-full h-1 bg-[var(--bg-primary-main)] mb-6"></div>

              <p className="text-lg text-[var(--text-main)] leading-relaxed mb-8 opacity-80">
                Hender til Deg tilbyr praktisk hjelp og omsorgstjenester til personer som ønsker støtte i hverdagen. Målet er å bidra til at kundene kan bo hjemme lengre og ha en enklere, tryggere hverdag.
              </p>

              <div className="text-center md:text-left">
                <p className="text-2xl font-bold text-[var(--button-imp)]">HENDER TIL DEG</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      <div className="bg-[var(--bg-main)]">
        <div className="container mx-auto max-w-6xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12"
          >
            {steps.map((step, index) => (
              <div key={index} className="flex items-center gap-6 md:gap-12 py-20">
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center md:text-left"
                >
                  <p className="text-lg md:text-xl font-semibold text-[#2d2d2d]">
                    {step}
                  </p>
                </motion.div>

                {index < steps.length - 1 && (
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 + 0.1 }}
                    viewport={{ once: true }}
                    className="hidden md:flex"
                  >
                    <ChevronRight className="w-12 h-12 text-[var(--button-imp)]" strokeWidth={3} />
                  </motion.div>
                )}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Service areas strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-[var(--bg-primary-main)] text-[var(--bg-main)] py-4 px-6 flex flex-wrap justify-center items-center gap-4 md:gap-8"
        >
          <span className="font-semibold">EIDSVOLL</span>
          <span className="htd-green-dot"></span>
          <span className="font-semibold">ULLENSAKER</span>
          <span className="htd-green-dot"></span>
          <span className="font-semibold">HURDAL</span>
        </motion.div>
      </div>
    </section>
  )
}