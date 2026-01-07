import { AuditShell } from "@/components/audit/AuditShell";
import { Navbar } from "@/components/marketing/Navbar";

export default function AuditPage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            {/* 
        Ideally, product screens might have a different layout than marketing.
        For now, reusing the Navbar for consistency, or we could omit it if the sidebar is sufficient.
        The audit shell has pt-16 which accounts for a fixed navbar.
        Let's include the Navbar for navigation continuity.
      */}
            <Navbar hideActions={true} />
            <AuditShell />
        </div>
    );
}
