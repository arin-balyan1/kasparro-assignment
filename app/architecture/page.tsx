import { Navbar } from "@/components/marketing/Navbar";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { ArrowDown, ArrowRight, BrainCircuit, Database, FileText, Globe, Layers, Layout, LayoutDashboard, Search, Server, Settings2, Share2, Workflow } from "lucide-react";

export default function ArchitecturePage() {
    return (
        <div className="min-h-screen bg-background text-foreground">
            <Navbar />

            <main className="pt-24 pb-16 container mx-auto px-4">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">System Architecture</h1>
                    <p className="text-xl text-muted-foreground">
                        How Kasparro transforms raw digital signals into actionable AI-SEO intelligence.
                    </p>
                </div>

                {/* Pipeline Container */}
                <div className="grid lg:grid-cols-4 gap-8 relative">
                    {/* Connector Arrows for Desktop */}
                    <div className="hidden lg:block absolute top-12 left-[23%] w-[4%] h-[2px] bg-border z-0" />
                    <div className="hidden lg:block absolute top-12 left-[48%] w-[4%] h-[2px] bg-border z-0" />
                    <div className="hidden lg:block absolute top-12 left-[73%] w-[4%] h-[2px] bg-border z-0" />

                    {/* Stage 1: Input Assembler */}
                    <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-3 bg-muted/50 p-4 rounded-xl border border-border">
                            <div className="p-2 bg-blue-500/10 rounded-lg">
                                <Database className="w-6 h-6 text-blue-500" />
                            </div>
                            <h2 className="font-bold text-lg">Input Assembler</h2>
                        </div>

                        <div className="grid gap-4">
                            <ArchCard icon={Globe} title="Web Crawler" description="Headless chromium rendering for JS-heavy sites." />
                            <ArchCard icon={Search} title="Search APIs" description="GSC, Bing, and serp data ingestion." />
                            <ArchCard icon={Share2} title="Social Graph" description="Brand mentions & entity signals." />
                        </div>
                        <ArrowDown className="w-8 h-8 text-muted-foreground mx-auto lg:hidden" />
                    </div>

                    {/* Stage 2: Context Pack */}
                    <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-3 bg-muted/50 p-4 rounded-xl border border-border">
                            <div className="p-2 bg-purple-500/10 rounded-lg">
                                <Layers className="w-6 h-6 text-purple-500" />
                            </div>
                            <h2 className="font-bold text-lg">Context Pack</h2>
                        </div>

                        <div className="grid gap-4">
                            <ArchCard icon={Settings2} title="Normalizer" description="HTML stripping & text cleaning." />
                            <ArchCard icon={BrainCircuit} title="Vectorization" description="Embedding generation (e.g., text-embedding-3)." />
                            <ArchCard icon={Workflow} title="Entity Extraction" description="Identify named entities & relationships." />
                        </div>
                        <ArrowDown className="w-8 h-8 text-muted-foreground mx-auto lg:hidden" />
                    </div>

                    {/* Stage 3: Audit Core */}
                    <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-3 bg-muted/50 p-4 rounded-xl border border-border">
                            <div className="p-2 bg-amber-500/10 rounded-lg">
                                <Server className="w-6 h-6 text-amber-500" />
                            </div>
                            <h2 className="font-bold text-lg">Audit Core</h2>
                        </div>

                        <div className="p-6 bg-amber-500/5 border border-amber-500/20 rounded-xl space-y-4">
                            <h3 className="font-semibold text-sm text-amber-600 dark:text-amber-400 uppercase tracking-widest text-center mb-2">Analysis Modules</h3>
                            <div className="space-y-2">
                                {["Brand Graph", "Semantic Density", "E-E-A-T Signals", "Technical Crawl", "Sentiment", "Competitor Gap", "Info Gain"].map(module => (
                                    <div key={module} className="bg-background border px-3 py-2 rounded text-sm font-medium text-center shadow-sm">
                                        {module}
                                    </div>
                                ))}
                            </div>
                        </div>
                        <ArrowDown className="w-8 h-8 text-muted-foreground mx-auto lg:hidden" />
                    </div>

                    {/* Stage 4: Output Surfaces */}
                    <div className="space-y-6 relative z-10">
                        <div className="flex items-center gap-3 bg-muted/50 p-4 rounded-xl border border-border">
                            <div className="p-2 bg-green-500/10 rounded-lg">
                                <LayoutDashboard className="w-6 h-6 text-green-500" />
                            </div>
                            <h2 className="font-bold text-lg">Output Surfaces</h2>
                        </div>

                        <div className="grid gap-4">
                            <ArchCard icon={Layout} title="Dashboard" description="Interactive React UI for customers." />
                            <ArchCard icon={FileText} title="PDF Reports" description="Shareable executive summaries." />
                            <ArchCard icon={Workflow} title="API Gateway" description="Programmatic access to scores." />
                        </div>
                    </div>

                </div>
            </main>
        </div>
    );
}

function ArchCard({ icon: Icon, title, description }: { icon: any, title: string, description: string }) {
    return (
        <Card className="shadow-sm hover:shadow-md transition-shadow">
            <CardContent className="p-4">
                <div className="flex items-start gap-3">
                    <Icon className="w-5 h-5 text-muted-foreground mt-0.5" />
                    <div>
                        <h3 className="font-medium text-sm">{title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                            {description}
                        </p>
                    </div>
                </div>
            </CardContent>
        </Card>
    )
}
