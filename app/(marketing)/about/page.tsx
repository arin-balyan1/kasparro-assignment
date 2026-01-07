import { Badge } from "@/components/ui/badge";

export default function AboutPage() {
    return (
        <div className="pb-24 pt-32">
            {/* Mission */}
            <section className="container mx-auto px-4 mb-24">
                <div className="max-w-3xl mx-auto text-center">
                    <Badge variant="secondary" className="mb-6">The Mission</Badge>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        We are building the standard for <span className="text-primary">Generative Search Optimization.</span>
                    </h1>
                    <p className="text-xl text-muted-foreground">
                        The way humans access information is undergoing its biggest shift since 1998. Kasparro exists to help quality content survive and thrive in the age of AI answers.
                    </p>
                </div>
            </section>

            {/* Founder Story / Philosophy */}
            <section className="bg-muted/30 py-24">
                <div className="container mx-auto px-4">
                    <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">Product Philosophy</h2>
                            <div className="space-y-6 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    We believe that <strong className="text-foreground">content quality is the only moat.</strong> Tricks, hacks, and technical loopholes are disappearing.
                                </p>
                                <p>
                                    Kasparro is built by engineers who understand how LLMs work. We don't guess at "algorithms"—we analyze embedding distance, semantic density, and factual consistency.
                                </p>
                                <p>
                                    Our tools don't just tell you to "add more keywords." They tell you how to structure your knowledge so machines can understand it.
                                </p>
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent blur-3xl rounded-full" />
                            <div className="relative bg-background border rounded-2xl p-8 shadow-xl">
                                <h3 className="font-bold text-xl mb-4">The New Search Equation</h3>
                                <ul className="space-y-4">
                                    <li className="flex justify-between items-center pb-2 border-b">
                                        <span>Relevance</span>
                                        <span className="font-mono text-primary">Cosine Similarity</span>
                                    </li>
                                    <li className="flex justify-between items-center pb-2 border-b">
                                        <span>Authority</span>
                                        <span className="font-mono text-primary">Entity Consensus</span>
                                    </li>
                                    <li className="flex justify-between items-center pb-2 border-b">
                                        <span>Technical</span>
                                        <span className="font-mono text-primary">Context Window Efficiency</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Vision */}
            <section className="container mx-auto px-4 py-24 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold mb-6">Our Vision</h2>
                    <p className="text-lg text-muted-foreground mb-8">
                        We envision a web where the best answers win, not the best optimized ones. By aligning content creators with the mechanics of AI, we ensure a healthier information ecosystem for everyone.
                    </p>
                </div>
            </section>
        </div>
    );
}
