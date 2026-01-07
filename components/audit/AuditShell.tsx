"use client";

import { useState } from "react";
import { auditModules } from "@/lib/audit-data";
import { AuditSidebar } from "./AuditSidebar";
import { AuditModuleView } from "./AuditModuleView";

export function AuditShell() {
    const [selectedModuleId, setSelectedModuleId] = useState(auditModules[0].id);

    const activeModule = auditModules.find((m) => m.id === selectedModuleId) || auditModules[0];

    return (
        <div className="flex flex-col md:flex-row min-h-[calc(100vh-4rem)] pt-16">
            <AuditSidebar
                modules={auditModules}
                selectedModuleId={selectedModuleId}
                onSelect={setSelectedModuleId}
            />

            <main className="flex-1 p-8 overflow-y-auto h-[calc(100vh-4rem)]">
                <div className="max-w-4xl mx-auto">
                    <AuditModuleView module={activeModule} />
                </div>
            </main>
        </div>
    );
}
