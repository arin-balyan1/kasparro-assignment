"use client";

import { CheckCircle2, XCircle } from "lucide-react";
import { motion } from "framer-motion";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

const comparisonData = [
    {
        title: "Traditional SEO",
        isPositive: false,
        points: [
            "Optimizes for 10 blue links",
            "Focuses on keywords density",
            "Backlink volume metrics",
            "Static strict schemas"
        ]
    },
    {
        title: "Kasparro AI-SEO",
        isPositive: true,
        points: [
            "Optimizes for direct answers",
            "Focuses on semantic authority",
            "Brand graph & E-E-A-T signals",
            "Fluid context modeling"
        ]
    }
];

export function Features() {
    return (
        <section className="py-24 bg-muted/30">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl font-bold tracking-tight mb-4">Old Rules Don't Apply</h2>
                    <p className="text-muted-foreground text-lg">
                        Search has shifted from retrieval to synthesis. Your optimization strategy needs to shift too.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                    {comparisonData.map((item, index) => (
                        <motion.div
                            key={item.title}
                            initial={{ opacity: 0, x: index === 0 ? -20 : 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                        >
                            <Card className={`h-full border-2 ${item.isPositive ? 'border-primary/20 bg-primary/5' : 'border-border'}`}>
                                <CardHeader>
                                    <CardTitle className="text-xl">{item.title}</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <ul className="space-y-4">
                                        {item.points.map((point) => (
                                            <li key={point} className="flex items-center gap-3">
                                                {item.isPositive ? (
                                                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0" />
                                                ) : (
                                                    <XCircle className="w-5 h-5 text-muted-foreground shrink-0" />
                                                )}
                                                <span className={item.isPositive ? 'text-foreground font-medium' : 'text-muted-foreground'}>
                                                    {point}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
