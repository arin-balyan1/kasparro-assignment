"use client";

import { motion } from "framer-motion";
import { ArrowRight, Database, Cpu, BarChart3 } from "lucide-react";

export function Pipeline() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">How Kasparro Works</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        From raw data to actionable AI strategy in three steps.
                    </p>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-center gap-8 relative">

                    {/* Step 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex flex-col items-center text-center max-w-xs z-10"
                    >
                        <div className="w-20 h-20 rounded-2xl bg-background border flex items-center justify-center shadow-sm mb-6">
                            <Database className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="font-semibold text-xl mb-2">1. Data Ingestion</h3>
                        <p className="text-sm text-muted-foreground">
                            We crawl your site and ingest your search console data to build a complete context graph.
                        </p>
                    </motion.div>

                    {/* Arrow 1 */}
                    <ArrowRight className="hidden md:block w-8 h-8 text-muted-foreground/30" />

                    {/* Step 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="flex flex-col items-center text-center max-w-xs z-10"
                    >
                        <div className="w-20 h-20 rounded-2xl bg-background border flex items-center justify-center shadow-sm mb-6">
                            <Cpu className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="font-semibold text-xl mb-2">2. AI Analysis</h3>
                        <p className="text-sm text-muted-foreground">
                            Our models simulate LLM retrieval processes to identify gaps in authority and relevance.
                        </p>
                    </motion.div>

                    {/* Arrow 2 */}
                    <ArrowRight className="hidden md:block w-8 h-8 text-muted-foreground/30" />

                    {/* Step 3 */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4 }}
                        className="flex flex-col items-center text-center max-w-xs z-10"
                    >
                        <div className="w-20 h-20 rounded-2xl bg-background border flex items-center justify-center shadow-sm mb-6">
                            <BarChart3 className="w-10 h-10 text-primary" />
                        </div>
                        <h3 className="font-semibold text-xl mb-2">3. Strategic Output</h3>
                        <p className="text-sm text-muted-foreground">
                            Receive prioritized actions to improve your visibility in Generative Search results.
                        </p>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
