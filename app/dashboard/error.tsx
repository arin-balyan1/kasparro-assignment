'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        // Log the error to an error reporting service
        console.error(error);
    }, [error]);

    return (
        <div className="flex items-center justify-center min-h-[50vh] p-4">
            <Card className="max-w-md w-full border-red-200 bg-red-50 dark:bg-red-950/20">
                <CardContent className="pt-6 text-center space-y-4">
                    <div className="flex justify-center">
                        <AlertCircle className="h-12 w-12 text-red-500" />
                    </div>
                    <h2 className="text-lg font-semibold text-red-900 dark:text-red-200">
                        Something went wrong!
                    </h2>
                    <p className="text-sm text-muted-foreground">
                        We encountered an unexpected error while loading the dashboard.
                    </p>
                    <Button
                        onClick={
                            // Attempt to recover by trying to re-render the segment
                            () => reset()
                        }
                        variant="outline"
                        className="border-red-200 hover:bg-red-100 hover:text-red-900 dark:border-red-800 dark:hover:bg-red-900/50"
                    >
                        Try again
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
