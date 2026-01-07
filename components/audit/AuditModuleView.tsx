import { AuditModule } from "@/lib/audit-data";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { AlertCircle, CheckCircle2, Info, Lightbulb } from "lucide-react";

interface AuditModuleViewProps {
    module: AuditModule;
}

export function AuditModuleView({ module }: AuditModuleViewProps) {
    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">{module.name}</h2>
                    <p className="text-muted-foreground mt-1">{module.description}</p>
                </div>
                <div className="flex flex-col items-end">
                    <span className="text-sm text-muted-foreground font-medium uppercase tracking-wider">Score</span>
                    <div className={`text-4xl font-bold ${getScoreColor(module.score)}`}>
                        {module.score} <span className="text-xl text-muted-foreground font-normal">/ {module.maxScore}</span>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
                {/* Insights */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <Info className="w-5 h-5 text-blue-500" />
                            Key Insights
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-2">
                            {module.insights.map((insight, idx) => (
                                <li key={idx} className="flex gap-2 items-start text-sm">
                                    <span className="block w-1.5 h-1.5 mt-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                                    {insight}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>

                {/* Issues */}
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-amber-500" />
                            Issues & Flags
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <ul className="space-y-3">
                            {module.issues.map((issue, idx) => (
                                <li key={idx} className="flex gap-2 items-start text-sm">
                                    {issue.severity === 'critical' ? (
                                        <AlertCircle className="w-4 h-4 text-red-500 mt-0.5 flex-shrink-0" />
                                    ) : issue.severity === 'warning' ? (
                                        <AlertCircle className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                                    ) : (
                                        <Info className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
                                    )}
                                    <span className={issue.severity === 'critical' ? 'font-medium text-red-600 dark:text-red-400' : ''}>
                                        {issue.message}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

            {/* Recommendations */}
            <Card className="border-green-500/20 bg-green-500/5">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lightbulb className="w-5 h-5 text-green-600 dark:text-green-400" />
                        Recommendations
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <ul className="space-y-3">
                        {module.recommendations.map((rec, idx) => (
                            <li key={idx} className="flex gap-3 items-start">
                                <CheckCircle2 className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                                <span className="text-foreground">{rec}</span>
                            </li>
                        ))}
                    </ul>
                </CardContent>
            </Card>
        </div>
    );
}

function getScoreColor(score: number): string {
    if (score >= 90) return "text-green-500";
    if (score >= 70) return "text-blue-500";
    if (score >= 50) return "text-amber-500";
    return "text-red-500";
}
