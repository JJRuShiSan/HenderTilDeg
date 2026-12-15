"use client"

import React from "react"
import Image from "next/image"
import DropdownCard from "@/components/ui/dropdown-card"
import Button from "@/components/ui/button"
import DropdownList from "@/components/ui/dropdown-list"
import { motion } from "framer-motion"

export default function Page() {
    const [dropdownSection, setDropdownSection] = React.useState<DropdownSection>(null);

    type DropdownSection = "addresses" | "phoneNumbers" | "paymentMethods" | "delete" | null;

    // MOCK DATA
    const [addresses, setAddresses] = React.useState(['Address 1', 'Address 2']);
    const [phoneNumbers, setNumbers] = React.useState(['Number 1', 'Number 2']);
    const [payments, setPayments] = React.useState(['Vipps Card ••••••••••••••••']);

    const removeItem = (type: "addresses" | "phoneNumbers" | "payments", index: number) => {
        if (type === "addresses") {
            setAddresses(addresses.filter((_, i) => i !== index));
        } else if (type === "phoneNumbers") {
            setNumbers(phoneNumbers.filter((_, i) => i !== index));
        } else if (type === "payments") {
            setPayments(payments.filter((_, i) => i !== index));
        }
    };

    const addItem = (type: "addresses" | "phoneNumbers" | "payments") => {
        if (type === "addresses") {
            setAddresses([...addresses, `Address ${addresses.length + 1}`]);
        } else if (type === "phoneNumbers") {
            setNumbers([...phoneNumbers, `Number ${phoneNumbers.length + 1}`]);
        } else if (type === "payments") {
            setPayments([...payments, "New Payment Method"]);
        }
    };
    // END OF MOCK DATA

    const toggleDropdownSection = (section: DropdownSection) => {
        setDropdownSection(dropdownSection === section ? null : section);
    }
        
    return (
        <section id="profile" className="bg-[var(--bg-main)] mb-10">
            <div className="pt-32 px-4 text-[var(--text-main)]">
                <div className="container mx-auto max-w-6xl px-4 max-h-6xl">
                    {/* User Profile Section */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="flex items-center gap-6 mb-12"
                    >
                        <Image
                            src="sample-pfp.svg"
                            alt="Hender til Deg logo"
                            width={44}
                            height={44}
                            className="relative md:ml-10 w-20 h-20 md:w-40 md:h-40"
                            priority
                        />
                        <div>
                            <span className="text-2xl font-bold">Brukernavn</span>
                            <p className="text-lg opacity-80">sampleemail@example.com</p>
                        </div>
                    </motion.div>

                    <div className="space-y-4">
                        <DropdownCard
                            title="My Saved Addresses"
                            isOpen={dropdownSection === "addresses"}
                            onToggle={() => toggleDropdownSection("addresses")}
                        >
                            <DropdownList
                                items={addresses}
                                onRemove={(i) => removeItem("addresses", i)}
                                onAdd={() => addItem("addresses")}
                            />
                        </DropdownCard>

                        <DropdownCard
                            title="My Saved Phone Numbers"
                            isOpen={dropdownSection === "phoneNumbers"}
                            onToggle={() => toggleDropdownSection("phoneNumbers")}
                        >
                            <DropdownList
                                items={phoneNumbers}
                                onRemove={(i) => removeItem("phoneNumbers", i)}
                                onAdd={() => addItem("phoneNumbers")}
                            />
                        </DropdownCard>

                        <DropdownCard
                            title="My Payment Methods"
                            isOpen={dropdownSection === "paymentMethods"}
                            onToggle={() => toggleDropdownSection("paymentMethods")}
                        >
                            <DropdownList
                                items={payments}
                                onRemove={(i) => removeItem("payments", i)}
                                onAdd={() => addItem("payments")}
                            />
                        </DropdownCard>

                        <DropdownCard
                            title="Delete My Account"
                            isOpen={dropdownSection === "delete"}
                            onToggle={() => toggleDropdownSection("delete")}
                        >
                            <p className="text-[var(--text-main)] mb-4">
                                Are you sure you want to delete your account? This action cannot be undone.
                            </p>
                            <Button label="Confirm Delete" variant="primary" fullWidth />
                        </DropdownCard>
                    </div>
                </div>
            </div>
        </section>
    )
}
