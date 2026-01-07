"use client";

import { Pipeline } from "@/components/marketing/Pipeline";
import { Card, CardHeader, CardTitle, CardContent } from "../../../components/ui/card";
import { Check, Database, FileOutput, Server } from "lucide-react";

export default function PlatformPage() {
    return (
        <div className="pb-24">
            {/* Header */}
            <section className="pt-32 pb-16 bg-muted/20">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-bold mb-6">The AI-Optimization Engine</h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        A complete infrastructure to audit, analyze, and improve your brand's presence in Large Language Models.
                    </p>
                </div>
            </section>

            {/* Visual Pipeline */}
            <Pipeline />

            {/* Deep Dive: Inputs & Outputs */}
            <section className="py-24">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-start">

                        {/* Inputs */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-primary/10 rounded-lg">
                                    <Server className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold">Data Inputs</h2>
                            </div>
                            <p className="text-muted-foreground mb-8">
                                Kasparro consumes a multidimensional view of your digital footprint to simulate AI perception.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "Google Search Console & Bing Webmaster Data",
                                    "Full Site Crawl (HTML + Rendered JS)",
                                    "Structured Data (Schema.org) Validation",
                                    "Backlink Contextual Relevance Graph",
                                    "Competitor Content Vectors"
                                ].map(item => (
                                    <Card key={item} className="bg-muted/10 border-none shadow-sm">
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <Database className="w-4 h-4 text-muted-foreground" />
                                            <span className="font-medium">{item}</span>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                        {/* Outputs */}
                        <div>
                            <div className="flex items-center gap-3 mb-6">
                                <div className="p-3 bg-primary/10 rounded-lg">
                                    <FileOutput className="w-6 h-6 text-primary" />
                                </div>
                                <h2 className="text-2xl font-bold">Strategic Outputs</h2>
                            </div>
                            <p className="text-muted-foreground mb-8">
                                Actionable deliverables designed to improve probability of inclusion in AI-generated answers.
                            </p>

                            <div className="space-y-4">
                                {[
                                    "AI Visibility Score & Trust Metric",
                                    "Entity-Relationship Gap Analysis",
                                    "Content Reconstruction Blueprints",
                                    "Technical Blocking & Rendering Fixes",
                                    "Information Gain Opportunities"
                                ].map(item => (
                                    <Card key={item} className="bg-primary/5 border-primary/20 shadow-sm">
                                        <CardContent className="flex items-center gap-3 p-4">
                                            <Check className="w-4 h-4 text-primary" />
                                            <span className="font-medium">{item}</span>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            {/* Differentiator */}
            <section className="py-24 bg-foreground text-background">
                <div className="container mx-auto px-4 text-center">
                    <h2 className="text-3xl font-bold mb-8">Why typical SEO tools fail today</h2>
                    <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-left">
                        <div className="p-6 border border-background/20 rounded-xl">
                            <h3 className="font-bold text-xl mb-3 text-background">Keyword vs Context</h3>
                            <p className="text-background/70">Legacy tools count keywords. Kasparro analyzes semantic context and entity relationships just like a transformer model.</p>
                        </div>
                        <div className="p-6 border border-background/20 rounded-xl">
                            <h3 className="font-bold text-xl mb-3 text-background">Links vs Trust</h3>
                            <p className="text-background/70">Links can be bought. Trust must be earned. We measure E-E-A-T signals that LLMs prioritize for factual accuracy.</p>
                        </div>
                        <div className="p-6 border border-background/20 rounded-xl">
                            <h3 className="font-bold text-xl mb-3 text-background">Clicks vs Answers</h3>
                            <p className="text-background/70">Optimization used to be about getting the click. Now it's about being the answer. Kasparro optimizes for citation.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
