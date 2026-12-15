"use client"

import Button from "../ui/button"
import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { MapPin, Info, CheckCircle2, AlertCircle } from "lucide-react"

const FOCUS_RING =
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--button-imp)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-main)]"

type FormField = "fullName" | "phone" | "email" | "kommune" | "address" | "notes" | "service"

interface FormData {
    fullName: string
    phone: string
    email: string
    kommune: string
    address: string
    notes: string
    service: string 
}

const INITIAL_FORM: FormData = {
    fullName: "",
    phone: "",
    email: "",
    kommune: "",
    address: "",
    notes: "",
    service: "",  
}

const KOMMUNER = [
    { value: "eidsvoll", label: "Eidsvoll" },
    { value: "ullensaker", label: "Ullensaker" },
    { value: "hurdal", label: "Hurdal" },
] as const

type SubmitState = "idle" | "sending" | "success" | "error"

export default function FormSection() {
    const [formData, setFormData] = useState<FormData>(INITIAL_FORM)
    const [submitState, setSubmitState] = useState<SubmitState>("idle")
    const [feedbackMessage, setFeedbackMessage] = useState<string>("")

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
    ) => {
        const { name, value } = e.target as { name: FormField; value: string }
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }))
    }

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        // Pick up the uncontrolled fields the form collects but that aren't
        // kept in `formData` state.
        const formEl = e.currentTarget
        const uncontrolled = new FormData(formEl)
        const preferredDate = (uncontrolled.get("preferredDate") as string) ?? ""
        const preferredTime = (uncontrolled.get("preferredTime") as string) ?? ""
        const payment = (uncontrolled.get("payment") as string) ?? ""

        const payload = {
            ...formData,
            preferredDate,
            preferredTime,
            payment,
        }

        setSubmitState("sending")
        setFeedbackMessage("")

        try {
            const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload),
            })

            const data = (await res.json().catch(() => null)) as
                | { ok: boolean; error?: string; missing?: string[] }
                | null

            if (!res.ok || !data?.ok) {
                const message =
                    data?.missing && data.missing.length > 0
                        ? `Mangler påkrevde felt: ${data.missing.join(", ")}.`
                        : data?.error ?? "Noe gikk galt. Prøv igjen."
                setFeedbackMessage(message)
                setSubmitState("error")
                return
            }

            setFeedbackMessage("Takk! Vi tar kontakt innen 24 timer.")
            setSubmitState("success")
            setFormData(INITIAL_FORM)
            formEl.reset()
        } catch {
            setFeedbackMessage(
                "Kunne ikke nå serveren. Sjekk nettverkstilkoblingen og prøv igjen."
            )
            setSubmitState("error")
        }
    }

    const inputBase =
        "w-full bg-[var(--text-input-bg)] text-white placeholder:text-[var(--text-light)]/40 px-4 py-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--button-imp)]"

    return (
        <section id="form" className="py-20 px-4 bg-[var(--bg-main)]">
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
                            Send oss en forespørsel
                        </h2>
                    </div>
                </motion.div>
                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-8 md:p-12 shadow-lg max-w-3xl mx-auto"
                >
                    {/* Din Informasjon Section */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-[var(--accents)] uppercase tracking-wider mb-6">
                            Din Informasjon
                        </h3>

                        <div className="space-y-4">
                            {/* Full Name */}
                            <div>
                                <label
                                    htmlFor="fullName"
                                    className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                >
                                    Fullt navn <span className="text-[var(--button-imp)]">*</span>
                                </label>
                                <input
                                    id="fullName"
                                    type="text"
                                    name="fullName"
                                    value={formData.fullName}
                                    onChange={handleChange}
                                    placeholder="Ola Nordmann"
                                    className={inputBase}
                                    required
                                />
                            </div>

                            {/* Phone and Email */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="phone"
                                        className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                    >
                                        Telefon <span className="text-[var(--button-imp)]">*</span>
                                    </label>
                                    <input
                                        id="phone"
                                        type="tel"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        placeholder="+47 000 00 000"
                                        className={inputBase}
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                    >
                                        E-post <span className="text-[var(--button-imp)]">*</span>
                                    </label>
                                    <input
                                        id="email"
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        placeholder="ola@example.no"
                                        className={inputBase}
                                        required
                                    />
                                </div>
                            </div>

                            {/* Service Needed */}
                            <div>
                                <label
                                    htmlFor="service"
                                    className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                >
                                    Tjeneste <span className="text-[var(--button-imp)]">*</span>
                                </label>
                                <select
                                    id="service"
                                    name="service"
                                    value={formData.service}
                                    onChange={handleChange}
                                    className={inputBase}
                                    required
                                >
                                    <option value="" disabled>Velg en tjeneste</option>
                                    <option value="hjemmehjelp">Hjemmehjelp — 550 kr/time</option>
                                    <option value="rengjoring">Rengjøring — 550 kr/time</option>
                                    <option value="handling">Handling — 500 kr/time</option>
                                    <option value="folger-til-avtale">Følger til avtale — 600 kr/time</option>
                                </select>
                            </div>

                            {/* Kommune */}
                            <div>
                                <label
                                    htmlFor="kommune"
                                    className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                >
                                    Kommune <span className="text-[var(--button-imp)]">*</span>
                                </label>
                                <select
                                    id="kommune"
                                    name="kommune"
                                    value={formData.kommune}
                                    onChange={handleChange}
                                    className={inputBase}
                                    required
                                >
                                    <option value="" disabled>
                                        Velg din kommune
                                    </option>
                                    {KOMMUNER.map((k) => (
                                        <option key={k.value} value={k.value}>
                                            {k.label}
                                        </option>
                                    ))}
                                </select>
                            </div>
                            
                            {/* Preferred Date and Time */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label
                                        htmlFor="preferredDate"
                                        className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                    >
                                        Ønsket dato <span className="text-[var(--button-imp)]">*</span>
                                    </label>
                                    <input
                                        id="preferredDate"
                                        type="date"
                                        name="preferredDate"
                                        className={inputBase}
                                        required
                                    />
                                </div>
                                <div>
                                    <label
                                        htmlFor="preferredTime"
                                        className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                    >
                                        Ønsket tidspunkt
                                    </label>
                                    <select
                                        id="preferredTime"
                                        name="preferredTime"
                                        className={inputBase}
                                    >
                                        <option value="">Velg tidspunkt</option>
                                        <option value="morning">Morgen (08:00–12:00)</option>
                                        <option value="afternoon">Ettermiddag (12:00–16:00)</option>
                                        <option value="evening">Kveld (16:00–20:00)</option>
                                    </select>
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div>
                                <label
                                    htmlFor="payment"
                                    className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                                >
                                    Betalingsmåte <span className="text-[var(--button-imp)]">*</span>
                                </label>
                                <select
                                    id="payment"
                                    name="payment"
                                    className={inputBase}
                                    required
                                >
                                    <option value="">Velg betalingsmåte</option>
                                    <option value="cash">Kontant ved levering</option>
                                    <option value="invoice">Faktura (bankoverføring)</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Din Lokasjon Section */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-[var(--accents)] uppercase tracking-wider mb-6">
                            Din Lokasjon
                        </h3>

                        {/* TODO: wire this map pin block to a real map picker
                            (Google Maps / Mapbox) once available. For now it
                            is a visual placeholder. */}
                        <div className="border-2 border-dashed border-[var(--secondary)]/30 rounded-lg p-8 text-center bg-[var(--secondary)]/10">
                            <MapPin className="w-12 h-12 text-[var(--button-imp)] mx-auto mb-4" />
                            <p className="text-[var(--bg-primary-main)] font-semibold mb-2">
                                Legg til pin på kartet
                            </p>
                            <p className="text-sm text-[var(--text-main)] opacity-80">
                                Dra pinnen til riktig sted
                            </p>
                        </div>

                        <p className="text-xs text-[var(--accents)] mt-4 flex items-center gap-2">
                            <Info className="w-4 h-4" />
                            Vi bruker lokasjonen din kun til å levere tjenesten.
                        </p>
                    </div>

                    {/* Skriftlig Adresse */}
                    <div className="mb-8">
                        <label
                            htmlFor="address"
                            className="block text-sm font-semibold text-[var(--text-main)] mb-2"
                        >
                            Skriftlig adresse <span className="text-xs opacity-70">(fylles automatisk)</span>
                        </label>
                        <input
                            id="address"
                            type="text"
                            name="address"
                            value={formData.address}
                            onChange={handleChange}
                            placeholder="Eksempelgata 12, 2080 Eidsvoll"
                            className={inputBase}
                        />
                    </div>

                    {/* Tilleggsinformasjon Section */}
                    <div className="mb-8">
                        <h3 className="text-sm font-bold text-[var(--accents)] uppercase tracking-wider mb-6">
                            Tilleggsinformasjon
                        </h3>

                        <div>
                            <label
                                htmlFor="notes"
                                className="block text-sm font-semibold text-[var(--bg-primary-main)] mb-2"
                            >
                                Notater / detaljer{" "}
                                <span className="text-xs text-[var(--text-main)] opacity-60">
                                    valgfritt
                                </span>
                            </label>
                            <textarea
                                id="notes"
                                name="notes"
                                value={formData.notes}
                                onChange={handleChange}
                                placeholder="Fortell oss mer — f.eks. spesielle instruksjoner, tidspunkt du ønsker hjelp, eller annet vi bør vite..."
                                rows={5}
                                className={inputBase}
                            />
                        </div>

                        <p className="text-xs text-[var(--text-main)] opacity-70 mt-4">
                            Vi tar kontakt innen 24 timer på telefon eller e-post.
                        </p>
                    </div>

                    {/* Submit Button */}
                    {/* <motion.button
                        whileHover={submitState === "sending" ? undefined : { scale: 1.02 }}
                        whileTap={submitState === "sending" ? undefined : { scale: 0.98 }}
                        type="submit"
                        disabled={submitState === "sending"}
                        aria-busy={submitState === "sending"}
                        className="w-full bg-[var(--button-imp)] hover:brightness-90 disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 px-6 rounded-full transition-all duration-300"
                    >
                        {submitState === "sending" ? "Sender…" : "Send Forespørsel"}
                    </motion.button> */}
                    <Button
                        label="Send Forespørsel"
                        type="submit"
                        fullWidth
                        loading={submitState === "sending"}
                        disabled={submitState === "sending"}
                    />

                    {/* Feedback banner */}
                    <AnimatePresence>
                        {(submitState === "success" || submitState === "error") &&
                            feedbackMessage && (
                                <motion.div
                                    key={submitState}
                                    initial={{ opacity: 0, y: 8 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 8 }}
                                    transition={{ duration: 0.25 }}
                                    role={submitState === "error" ? "alert" : "status"}
                                    className={`mt-4 flex items-start gap-3 rounded-lg p-4 text-sm ${
                                        submitState === "success"
                                            ? "bg-green-50 text-green-800 border border-green-200"
                                            : "bg-red-50 text-red-800 border border-red-200"
                                    }`}
                                >
                                    {submitState === "success" ? (
                                        <CheckCircle2 className="w-5 h-5 mt-0.5 shrink-0" />
                                    ) : (
                                        <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                                    )}
                                    <span>{feedbackMessage}</span>
                                </motion.div>
                            )}
                    </AnimatePresence>
                </motion.form>
            </div>
        </section>
    )
}
