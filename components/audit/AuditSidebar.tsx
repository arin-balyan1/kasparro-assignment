import { AuditModule } from "@/lib/audit-data";
import { cn } from "@/lib/utils";
import { BarChart3, Share2, ShieldCheck, FileSearch, Heart, Swords, Lightbulb, LucideIcon, ChevronRight } from "lucide-react";

interface AuditSidebarProps {
    modules: AuditModule[];
    selectedModuleId: string;
    onSelect: (id: string) => void;
}

const iconMap: Record<string, LucideIcon> = {
    BarChart3,
    Share2,
    ShieldCheck,
    FileSearch,
    Heart,
    Swords,
    Lightbulb
};

export function AuditSidebar({ modules, selectedModuleId, onSelect }: AuditSidebarProps) {
    return (
        <div className="w-full md:w-80 flex-shrink-0 border-r bg-muted/10 h-[calc(100vh-4rem)] p-4 overflow-y-auto">
            <h3 className="font-semibold text-lg px-4 mb-4 text-muted-foreground">Audit Modules</h3>
            <nav className="space-y-1">
                {modules.map((module) => {
                    const Icon = iconMap[module.iconName] || FileSearch;
                    const isSelected = selectedModuleId === module.id;

                    return (
                        <button
                            key={module.id}
                            onClick={() => onSelect(module.id)}
                            className={cn(
                                "w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors group relative",
                                isSelected
                                    ? "bg-primary/10 text-primary"
                                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                            )}
                        >
                            <Icon className={cn("w-5 h-5", isSelected ? "text-primary" : "text-muted-foreground group-hover:text-foreground")} />
                            <div className="flex-1 text-left">
                                <span>{module.name}</span>
                            </div>

                            {/* Mini Score Badge */}
                            <div className={cn(
                                "px-2 py-0.5 rounded text-xs font-bold",
                                getScoreBadgeColor(module.score)
                            )}>
                                {module.score}
                            </div>

                            {isSelected && (
                                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary rounded-r-full" />
                            )}
                        </button>
                    );
                })}
            </nav>
        </div>
    );
}

function getScoreBadgeColor(score: number): string {
    if (score >= 90) return "bg-green-500/10 text-green-600";
    if (score >= 70) return "bg-blue-500/10 text-blue-600";
    if (score >= 50) return "bg-amber-500/10 text-amber-600";
    return "bg-red-500/10 text-red-600";
}
