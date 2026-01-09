"use client";

import { useState, useEffect } from "react";
import { type AuditModule } from "@/lib/audit-data";
import { AuditSidebar } from "./AuditSidebar";
import { AuditModuleView } from "./AuditModuleView";

export function AuditShell() {
    const [selectedModuleId, setSelectedModuleId] = useState<string>("");
    const [modules, setModules] = useState<AuditModule[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        async function fetchData() {
            try {
                const res = await fetch('/api/audit');
                if (!res.ok) {
                    throw new Error('Failed to fetch audit data');
                }
                const data = await res.json();
                setModules(data);
                if (data.length > 0) {
                    setSelectedModuleId(data[0].id);
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : 'An error occurred');
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    if (loading) {
        return (
            <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] pt-16">
                {/* Sidebar Skeleton */}
                <div className="w-full md:w-64 border-r bg-muted/10 p-4 space-y-4">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <div key={i} className="flex items-center gap-3 p-3">
                            <div className="h-8 w-8 bg-muted rounded animate-pulse" />
                            <div className="h-4 w-24 bg-muted rounded animate-pulse" />
                        </div>
                    ))}
                </div>
                {/* Main Content Skeleton */}
                <div className="flex-1 p-8">
                    <div className="max-w-4xl mx-auto space-y-6">
                        <div className="h-8 w-1/3 bg-muted rounded animate-pulse" />
                        <div className="h-32 w-full bg-muted rounded animate-pulse" />
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-24 w-full bg-muted rounded animate-pulse" />
                            <div className="h-24 w-full bg-muted rounded animate-pulse" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex items-center justify-center min-h-[50vh]">
                <div className="text-red-500">Error: {error}</div>
            </div>
        );
    }

    const activeModule = modules.find((m) => m.id === selectedModuleId) || modules[0];

    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] pt-16">
            <AuditSidebar
                modules={modules}
                selectedModuleId={selectedModuleId}
                onSelect={setSelectedModuleId}
            />

            <main className="flex-1 p-8 overflow-y-auto h-[calc(100vh-4rem)]">
                <div className="max-w-4xl mx-auto">
                    {activeModule && <AuditModuleView module={activeModule} />}
                </div>
            </main>
        </div>
    );
}
