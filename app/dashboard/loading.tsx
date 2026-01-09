import { Card, CardHeader, CardContent } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <div className="min-h-screen bg-muted/30 p-8">
            <div className="max-w-6xl mx-auto space-y-8">
                {/* Header Skeleton */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <Skeleton className="h-8 w-48 rounded" />
                        <span className="text-muted-foreground hidden md:inline">|</span>
                        <Skeleton className="h-6 w-32 hidden md:block rounded" />
                    </div>
                    <div className="flex items-center gap-3">
                        <Skeleton className="h-10 w-32 rounded" />
                        <Skeleton className="h-10 w-10 rounded-full" />
                    </div>
                </div>

                {/* Snapshot Card Skeletons */}
                <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                    {[1, 2, 3, 4].map((i) => (
                        <Card key={i}>
                            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                                <Skeleton className="h-4 w-24" />
                                <Skeleton className="h-4 w-4 rounded-full" />
                            </CardHeader>
                            <CardContent>
                                <Skeleton className="h-8 w-16 mb-2" />
                                <Skeleton className="h-3 w-32" />
                                <div className="mt-4 h-2 w-full bg-muted rounded-full overflow-hidden">
                                    <Skeleton className="h-full w-full" />
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                {/* Graph Skeleton */}
                <Card className="min-h-[300px] p-6">
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-48 mx-auto" />
                        <Skeleton className="h-[200px] w-full rounded-md" />
                    </div>
                </Card>
            </div>
        </div>
    );
}
