import { Resend } from "resend"

// Field keys we expect from the form. Used both for typing and validation.
const REQUIRED_FIELDS = [
    "fullName",
    "phone",
    "email",
    "kommune",
    "service",
    "preferredDate",
    "payment",
] as const

const OPTIONAL_FIELDS = ["address", "notes", "preferredTime"] as const

type ContactPayload = Record<(typeof REQUIRED_FIELDS)[number] | (typeof OPTIONAL_FIELDS)[number], string>

function asString(value: unknown): string {
    return typeof value === "string" ? value.trim() : ""
}

export async function POST(request: Request) {
    let body: unknown
    try {
        body = await request.json()
    } catch {
        return Response.json(
            { ok: false, error: "Ugyldig JSON i forespørselen." },
            { status: 400 }
        )
    }

    if (!body || typeof body !== "object") {
        return Response.json(
            { ok: false, error: "Tom forespørsel." },
            { status: 400 }
        )
    }

    const data = body as Partial<ContactPayload>

    const missing = REQUIRED_FIELDS.filter((field) => !asString(data[field]))
    if (missing.length > 0) {
        return Response.json(
            {
                ok: false,
                error: "Mangler påkrevde felt.",
                missing,
            },
            { status: 400 }
        )
    }

    // Basic email format check — full RFC validation is intentionally not
    // done here; we just catch obvious typos before bothering the mail API.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email!)) {
        return Response.json(
            { ok: false, error: "Ugyldig e-postadresse." },
            { status: 400 }
        )
    }

    const apiKey = process.env.RESEND_API_KEY
    const recipient = process.env.CONTACT_EMAIL

    if (!apiKey || !recipient) {
        // Server misconfigured — fail loudly so the operator notices.
        console.error("RESEND_API_KEY or CONTACT_EMAIL is not set")
        return Response.json(
            { ok: false, error: "E-post er ikke konfigurert på serveren." },
            { status: 500 }
        )
    }

    // Sender must be a Resend-verified address. Override via env if you
    // have your own domain configured; otherwise Resend's onboarding
    // address works for testing.
    const fromAddress = process.env.CONTACT_FROM ?? "Hender til Deg <onboarding@resend.dev>"

    const subject = `Ny forespørsel fra ${data.fullName}`
    const bodyText = [
        `Navn: ${data.fullName}`,
        `Telefon: ${data.phone}`,
        `E-post: ${data.email}`,
        `Tjeneste: ${data.service}`,
        `Kommune: ${data.kommune}`,
        `Ønsket dato: ${data.preferredDate}`,
        `Ønsket tidspunkt: ${data.preferredTime || "—"}`,
        `Betalingsmåte: ${data.payment}`,
        `Adresse: ${data.address || "—"}`,
        "",
        "Notater:",
        data.notes || "(ingen)",
    ].join("\n")

    try {
        const resend = new Resend(apiKey)
        const { error } = await resend.emails.send({
            from: fromAddress,
            to: recipient,
            replyTo: data.email!,
            subject,
            text: bodyText,
        })

        if (error) {
            console.error("Resend error:", error)
            return Response.json(
                { ok: false, error: "Kunne ikke sende e-post." },
                { status: 500 }
            )
        }

        return Response.json({ ok: true })
    } catch (err) {
        console.error("Unexpected error sending email:", err)
        return Response.json(
            { ok: false, error: "Uventet feil ved sending." },
            { status: 500 }
        )
    }
}