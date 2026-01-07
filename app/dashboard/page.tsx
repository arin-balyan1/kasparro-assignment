"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, BarChart3, Clock, Globe, ShieldCheck, ChevronDown, PlusCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function DashboardPage() {
    const [selectedBrand, setSelectedBrand] = useState("Acme Corp");

    return (
        <div className="min-h-screen bg-muted/30 p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header with Brand Selector */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="relative group">
                            <button className="flex items-center gap-2 text-2xl font-bold tracking-tight hover:opacity-80 transition-opacity">
                                {selectedBrand}
                                <ChevronDown className="w-5 h-5 text-muted-foreground" />
                            </button>
                            {/* Mocked Dropdown */}
                            <div className="absolute top-full left-0 mt-2 w-56 bg-card border rounded-lg shadow-lg p-1 hidden group-hover:block z-10">
                                <button
                                    onClick={() => setSelectedBrand("Acme Corp")}
                                    className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted"
                                >
                                    Acme Corp
                                </button>
                                <button
                                    onClick={() => setSelectedBrand("Stark Industries")}
                                    className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted"
                                >
                                    Stark Industries
                                </button>
                                <div className="h-px bg-border my-1" />
                                <button className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-muted text-primary flex items-center gap-2">
                                    <PlusCircle className="w-4 h-4" />
                                    Add Brand
                                </button>
                            </div>
                        </div>
                        <span className="text-muted-foreground hidden md:inline">|</span>
                        <h1 className="text-muted-foreground text-lg hidden md:block">Dashboard Overview</h1>
                    </div>

                    <div className="flex items-center gap-3">
                        <Link href="/audit">
                            <Button>
                                Run New Audit
                            </Button>
                        </Link>
                        <Link href="/">
                            <Button variant="outline" size="icon">
                                <ArrowLeft className="w-4 h-4" />
                            </Button>
                        </Link>
                    </div>
                </div>

                {/* Snapshot Cards */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {/* AI Visibility Score */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">AI Visibility Score</CardTitle>
                            <BarChart3 className="h-4 w-4 text-blue-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">84/100</div>
                            <p className="text-xs text-muted-foreground">
                                +12% from last month
                            </p>
                            <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-blue-500 w-[84%]" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Trust / EEAT Score */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Trust / E-E-A-T</CardTitle>
                            <ShieldCheck className="h-4 w-4 text-green-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">92/100</div>
                            <p className="text-xs text-muted-foreground">
                                High authority signal
                            </p>
                            <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-green-500 w-[92%]" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Non-Branded Coverage */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Non-Branded Coverage</CardTitle>
                            <Globe className="h-4 w-4 text-amber-500" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">45%</div>
                            <p className="text-xs text-muted-foreground">
                                Share of voice in LLMs
                            </p>
                            <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500 w-[45%]" />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Last Audit */}
                    <Card>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">Last Audit</CardTitle>
                            <Clock className="h-4 w-4 text-muted-foreground" />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">Just now</div>
                            <p className="text-xs text-muted-foreground">
                                Manually triggered
                            </p>
                            <Link href="/audit" className="text-xs text-primary underline mt-4 block">
                                View Full Report
                            </Link>
                        </CardContent>
                    </Card>
                </div>

                {/* Placeholder for Recent Activity or Graph */}
                <Card className="min-h-[300px] flex items-center justify-center border-dashed">
                    <div className="text-center text-muted-foreground">
                        <BarChart3 className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <h3 className="text-lg font-medium">Visibility Trend Graph</h3>
                        <p>Historical data visualization would go here.</p>
                    </div>
                </Card>
            </div>
        </div>
    );
}
