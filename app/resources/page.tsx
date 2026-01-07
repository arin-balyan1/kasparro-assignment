import { Button } from "@/components/ui/button";
import { FileText, PlayCircle, BookOpen } from "lucide-react";
import Link from "next/link";

export default function ResourcesPage() {
    return (
        <div className="min-h-screen pt-24 pb-12">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h1 className="text-4xl font-bold tracking-tight mb-4">Resources</h1>
                    <p className="text-xl text-muted-foreground">
                        Guides, documentation, and insights to help you master AI-SEO.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {/* Documentation */}
                    <div className="border rounded-xl p-6 bg-card hover:shadow-lg transition-shadow">
                        <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                            <BookOpen className="w-6 h-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Documentation</h3>
                        <p className="text-muted-foreground mb-4">
                            Detailed technical guides on how Kasparro analyzes and optimizes your content.
                        </p>
                        <Button variant="outline" className="w-full">Read Docs</Button>
                    </div>

                    {/* Case Studies */}
                    <div className="border rounded-xl p-6 bg-card hover:shadow-lg transition-shadow">
                        <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center mb-4">
                            <FileText className="w-6 h-6 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Case Studies</h3>
                        <p className="text-muted-foreground mb-4">
                            See how other companies increased their visibility in ChatGPT and Gemini.
                        </p>
                        <Button variant="outline" className="w-full">View Case Studies</Button>
                    </div>

                    {/* Video Tutorials */}
                    <div className="border rounded-xl p-6 bg-card hover:shadow-lg transition-shadow">
                        <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center mb-4">
                            <PlayCircle className="w-6 h-6 text-purple-500" />
                        </div>
                        <h3 className="text-xl font-bold mb-2">Video Tutorials</h3>
                        <p className="text-muted-foreground mb-4">
                            Step-by-step walkthroughs of the Kasparro platform and features.
                        </p>
                        <Button variant="outline" className="w-full">Watch Videos</Button>
                    </div>
                </div>

                <div className="mt-20 text-center">
                    <h2 className="text-2xl font-bold mb-4">Ready to start optimizing?</h2>
                    <Link href="/dashboard">
                        <Button size="lg">Run Free Audit</Button>
                    </Link>
                </div>
            </div>
        </div>
    );
}
