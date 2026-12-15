"use client"

import React from "react"
import DropdownCard from "@/components/ui/dropdown-card"
import { motion } from "framer-motion"
import { Calendar, MapPin, CheckCircle, XCircle } from 'lucide-react';

// MOCK DATA
interface HistoryItem {
    id: string;
    service: string;
    date: string;
    time: string;
    location: string;
    status: 'Fullført' | 'Avbestilt' | 'Venter';
    description: string;
}

export default function Page() {
    // MOCK DATA
    const [historyItems] = React.useState<HistoryItem[]>([
        {
            id: '1',
            service: 'This is a service/Dette er en tjeneste',
            date: '2026-07-20',
            time: '10:00 AM',
            location: 'This is the location of the user/Dette er hvor brukeren befinner seg',
            status: 'Fullført',
            description: 'Status of the service, is it pending, cancelled, or completed?/Dette er statusen til tjenesten — venter den, er den avbestilt, eller er den fullført?',
        },
        {
            id: '2',
            service: 'Hjemmehjelp - 750 kr/time',
            date: '2026-07-15',
            time: '2:30 PM',
            location: 'Ullensaker',
            status: 'Fullført',
            description: 'Tjenesten ble fullført uten problemer',
        },
        {
            id: '3',
            service: 'Rengjøring - 750 kr/time',
            date: '2026-07-10',
            time: '9:00 AM',
            location: 'Hurdal',
            status: 'Avbestilt',
            description: 'Tjenesten ble kansellert av brukeren',
        },
        {
            id: '4',
            service: 'Rengjøring - 750 kr/time',
            date: '2026-07-05',
            time: '3:00 PM',
            location: 'Eidsvoll',
            status: 'Fullført',
            description: 'Tjenesten ble fullført uten problemer',
        },
        {
            id: '5',
            service: 'Følger til avtale - 800 kr/time',
            date: '2026-06-28',
            time: '11:00 AM',
            location: 'Ullensaker',
            status: 'Venter',
            description: 'Tjenesten venter',
        },
    ]);
    // END OF MOCK DATA

    const [openItems, setOpenItems] = React.useState<Set<string>>(new Set());

    const toggleItem = (id: string) => {
        setOpenItems((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
            next.delete(id);
        } else {
            next.add(id);
        }
        return next;
        });
    };

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Fullført':
                return 'bg-green-100 text-green-800';
            case 'Avbestilt':
                return 'bg-red-100 text-red-800';
            case 'Venter':
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const getStatusIcon = (status: string) => {
        switch (status) {
            case 'Fullført':
                return <CheckCircle className="w-5 h-5" />;
            case 'Avbestilt':
                return <XCircle className="w-5 h-5" />;
            default:
                return null;
        }
    };

    return (
        <section id="history" className="bg-[var(--bg-main)] mb-10">
            <div className="pt-32 px-4 text-[var(--text-main)]">
                <div className="container mx-auto max-w-6xl px-4 max-h-6xl">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                        className="mb-12"
                    >
                        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                            <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-main)]">
                                Servicehistorikk
                            </h2>
                            <p className="text-lg">Her ser du tjenestene du har bestilt hos oss.</p>
                        </div>
                    </motion.div>
                    
                    <div className="space-y-4">
                        {historyItems.map((item, index) => (
                            <DropdownCard
                                key={item.id}
                                isOpen={openItems.has(item.id)}
                                onToggle={() => toggleItem(item.id)}
                                delay={index * 0.1}
                                title={
                                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                                        <div className="flex flex-col md:flex-row md:items-center gap-2">
                                            <span className="font-semibold">{item.service}</span>
                                            <span
                                                className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${getStatusColor(
                                                    item.status
                                                )}`}
                                            >
                                                {getStatusIcon(item.status)}
                                                {item.status.charAt(0).toUpperCase() + item.status.slice(1)}
                                            </span>
                                        </div>
                                    </div>
                                }
                            >
                                <div className="space-y-2 text-[var(--text-main)]">
                                <div className="flex items-center gap-2">
                                    <Calendar className="w-4 h-4" />
                                    <span>
                                    {new Date(item.date).toLocaleDateString()} at {item.time}
                                    </span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-4 h-4" />
                                    <span>{item.location}</span>
                                </div>
                                </div>
                                <p className="text-sm text-[var(--text-main)]">{item.description}</p>
                            </DropdownCard>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
