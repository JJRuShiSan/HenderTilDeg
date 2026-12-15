"use client"

import React from "react"
import { motion } from "framer-motion"
import DropdownCard from "@/components/ui/dropdown-card"
import { Calendar, MapPin, CheckCircle, Clock, Phone } from 'lucide-react';
import Button from "@/components/ui/button";
import StageTracker, { ServiceStage } from "@/components/ui/progress-stage";

// MOCK DATA
interface Service {
    id: string;
    name: string;
    date: string;
    time: string;
    location: string;
    provider: string;
    status: 'active' | 'scheduled';
    stage?: ServiceStage; 
    progress?: number;
    description: string;
    contact: string;
}

export default function Page() {
    // MOCK DATA
    const [services] = React.useState<Service[]>([
        {
            id: '1',
            name: 'Service 1',
            date: '2026-07-26',
            time: '10:00 AM',
            location: 'Eidsvoll',
            provider: 'Provider Name',
            status: 'active',
            // progress: 65,
            stage: 3,
            description: 'Currently in progress. Provider is on the way.',
            contact: '+47 123 45 678',
        },
        {
            id: '2',
            name: 'Service 2',
            date: '2026-07-28',
            time: '2:00 PM',
            location: 'Ullensaker',
            provider: 'Provider Name',
            status: 'scheduled',
            description: 'Scheduled for this week. Confirmation pending.',
            contact: '+47 987 65 432',
        },
        {
            id: '3',
            name: 'Service 3',
            date: '2026-07-30',
            time: '11:00 AM',
            location: 'Hurdal',
            provider: 'Provider Name',
            status: 'scheduled',
            description: 'Scheduled for next week.',
            contact: '+47 555 55 555',
        },
        {
            id: '4',
            name: 'Service 1',
            date: '2026-07-26',
            time: '10:00 AM',
            location: 'Eidsvoll',
            provider: 'Provider Name',
            status: 'active',
            // progress: 65,
            stage: 2,
            description: 'Currently in progress. Provider is on the way.',
            contact: '+47 123 45 678',
        },
        {
            id: '5',
            name: 'Service 1',
            date: '2026-07-26',
            time: '10:00 AM',
            location: 'Eidsvoll',
            provider: 'Provider Name',
            status: 'active',
            // progress: 65,
            stage: 4,
            description: 'Currently in progress. Provider is on the way.',
            contact: '+47 123 45 678',
        },
    ]);
    // END OF MOCK DATA

    const activeServices = services.filter((s) => s.status === 'active');
    const scheduledServices = services.filter((s) => s.status === 'scheduled');

    const [openActiveIds, setOpenActiveIds] = React.useState<Set<string>>(new Set());
    const [openScheduledIds, setOpenScheduledIds] = React.useState<Set<string>>(new Set());

    const toggleItem = (id: string, isActive: boolean) => {
        const setter = isActive ? setOpenActiveIds : setOpenScheduledIds;
        setter((prev) => {
            const next = new Set(prev);
            if (next.has(id)) {
                next.delete(id);
            } else {
                next.add(id);
            }
            return next;
        });
    };

    const getStatusColor = (status: 'active' | 'scheduled') => {
        return status === 'active'
            ? 'bg-green-100 text-green-800'
            : 'bg-blue-100 text-blue-800';
    };

    const getStatusIcon = (status: 'active' | 'scheduled') => {
        return status === 'active'
            ? <CheckCircle className="w-4 h-4" />
            : <Clock className="w-4 h-4" />;
    };

    const renderServiceCard = (service: Service, index: number, isActive: boolean) => {
        const openIds = isActive ? openActiveIds : openScheduledIds;

        return (
            <DropdownCard
                key={service.id}
                isOpen={openIds.has(service.id)}
                onToggle={() => toggleItem(service.id, isActive)}
                delay={index * 0.1}
                title={
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
                        <div className="flex flex-col md:flex-row md:items-center gap-2">
                            <span className="font-semibold">{service.name}</span>
                            <span
                                className={`px-3 py-1 rounded-full text-sm font-semibold flex items-center gap-1 ${getStatusColor(
                                    service.status
                                )}`}
                            >
                                {getStatusIcon(service.status)}
                                {service.status === 'active' ? 'Active' : 'Scheduled'}
                            </span>
                        </div>
                    </div>
                }
            >
                <div className="space-y-2 text-[var(--text-main)]">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        <span>
                            {new Date(service.date).toLocaleDateString()} at {service.time}
                        </span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="w-4 h-4" />
                        <span>{service.location}</span>
                    </div>
                </div>

                {/* Progress bar for active services */}
                {/* {service.status === 'active' && service.progress !== undefined && (
                    <div className="mt-2">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-semibold text-[var(--text-main)]">Progress</span>
                            <span className="text-xs font-semibold text-[var(--bg-primary-main)]">{service.progress}%</span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${service.progress}%` }}
                                transition={{ duration: 0.8 }}
                                className="bg-[var(--button-imp)] h-2 rounded-full"
                            ></motion.div>
                        </div>
                    </div>
                )} */}

                <div className="pt-2">
                    <p className="text-sm font-semibold text-[var(--bg-primary-main)] mb-1">Description</p>
                    <p className="text-sm text-[var(--text-main)]">{service.description}</p>
                </div>

                <div>
                    <p className="text-sm font-semibold text-[var(--bg-primary-main)] mb-1">Provider</p>
                    <p className="text-sm text-[var(--text-main)]">{service.provider}</p>
                </div>

                {/*PROGRESS STAGES*/}
                <div>
                    <p className="text-sm font-semibold text-[var(--bg-primary-main)] mb-1">Progress</p>
                    {service.status === 'active' && service.stage !== undefined && (
                        <StageTracker stage={service.stage} />
                    )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-[var(--card-border)]">
                    <Phone className="w-4 h-4 text-[var(--bg-primary-main)]" />
                    <a href={`tel:${service.contact}`} className="text-[var(--button-imp)] hover:brightness-90">
                        {service.contact}
                    </a>
                </div>

                {service.status === 'active' && (
                    <div className="pt-2">
                        <Button label="Contact Provider" variant="primary" fullWidth />
                    </div>
                )}

                {service.status === 'scheduled' && (
                    <div className="flex gap-3 pt-2">
                        <Button label="Confirm" variant="primary" />
                        <Button label="Cancel" variant="secondary" />
                    </div>
                )}
            </DropdownCard>
        );
    };

    return (
        <section id="request-status" className="bg-[var(--bg-main)] mb-10">
            <div className="pt-32 px-4 text-[var(--text-main)]">
                <div className="container mx-auto max-w-6xl px-4 max-h-6xl">
                    {/* Active Services */}
                    {activeServices.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="mb-12"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                                <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-main)]">
                                    Aktive tjenester
                                </h2>
                            </div>
                            <div className="space-y-4">
                                {activeServices.map((service, index) => renderServiceCard(service, index, true))}
                            </div>
                        </motion.div>
                    )}

                    {/* Scheduled Services */}
                    {scheduledServices.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: activeServices.length > 0 ? 0.2 : 0 }}
                            className="mb-12"
                        >
                            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10">
                                <h2 className="text-4xl md:text-5xl font-bold text-[var(--text-main)]">
                                    Planlagte tjenester
                                </h2>
                            </div>
                            <div className="space-y-4">
                                {scheduledServices.map((service, index) => renderServiceCard(service, index, false))}
                            </div>
                        </motion.div>
                    )}

                    {/* Empty State */}
                    {activeServices.length === 0 && scheduledServices.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.6 }}
                            className="text-center py-12"
                        >
                            <p className="text-lg text-[var(--text-main)]">No active or scheduled services</p>
                            <p className="opacity-80">Your services will appear here once you request them</p>
                        </motion.div>
                    )}
                </div>
            </div>
        </section>
    )
}
