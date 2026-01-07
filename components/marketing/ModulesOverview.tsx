"use client";

import { motion } from "framer-motion";
import {
    FileText,
    Activity,
    ShieldCheck,
    Code2,
    GitBranch,
    Smartphone,
    AlertTriangle
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const modules = [
    { id: "content-relevance", name: "Content Relevance", icon: FileText, desc: "Semantic alignment with LLM intent" },
    { id: "technical-health", name: "Technical Health", icon: Activity, desc: "Crawlability for AI bots" },
    { id: "eeat-signals", name: "E-E-A-T Signals", icon: ShieldCheck, desc: "Authority validation" },
    { id: "schema-markup", name: "Schema Markup", icon: Code2, desc: "Structured data integrity" },
    { id: "internal-linking", name: "Internal Linking", icon: GitBranch, desc: "Contextual graph depth" },
    { id: "user-experience", name: "User Experience", icon: Smartphone, desc: "Core Web Vitals & Usage" },
    { id: "keyword-cannibalization", name: "Keyword Conflicts", icon: AlertTriangle, desc: "Internal competition resolution" },
];

export function ModulesOverview() {
    return (
        <section className="py-24">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Comprehensive AI-SEO Audit</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Our 7-point inspection engine covers every dimension LLMs use to evaluate your brand's trustworthiness.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {modules.map((module, index) => (
                        <motion.div
                            key={module.id}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: index * 0.1 }}
                        >
                            <Card className="h-full hover:border-primary/50 transition-colors">
                                <CardHeader>
                                    <module.icon className="w-10 h-10 text-primary mb-4" />
                                    <CardTitle className="text-lg">{module.name}</CardTitle>
                                    <CardDescription>{module.desc}</CardDescription>
                                </CardHeader>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
