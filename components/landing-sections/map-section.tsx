"use client"

import { motion } from "framer-motion"

export default function Map() {
  return (
    <section id="map" className="py-16 px-4 bg-[var(--bg-main)]">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className="text-sm font-semibold text-[var(--text-main)] mb-6 uppercase tracking-wide opacity-60">
            Map
          </p>

          <div className="rounded-2xl overflow-hidden shadow-lg">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d61835.87056410872!2d10.9!3d60.5!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x464109c5c5c5c5c5%3A0x0!2sEidsvoll%2C%20Norway!5e0!3m2!1sen!2s!4v1234567890"
              className="w-full h-[500px] border-0"
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
              title="Service area map"
            />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
