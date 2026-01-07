import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Sparkles } from "lucide-react";
import { ModeToggle } from "@/components/mode-toggle";

interface NavbarProps {
    hideActions?: boolean;
}

export function Navbar({ hideActions }: NavbarProps) {
    return (
        <header className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-md border-b">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-xl">
                    <div className="bg-primary text-primary-foreground p-1 rounded-lg">
                        <Sparkles className="w-5 h-5" />
                    </div>
                    <span>Kasparro</span>
                </Link>

                <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
                    <Link href="/platform" className="hover:text-primary transition-colors">
                        Platform
                    </Link>
                    <Link href="/about" className="hover:text-primary transition-colors">
                        About
                    </Link>
                    <Link href="/resources" className="hover:text-primary transition-colors">
                        Resources
                    </Link>
                </nav>

                <div className="flex items-center gap-4">
                    {!hideActions && (
                        <>
                            <Link href="/dashboard" className="text-sm font-medium hover:text-primary hidden sm:block">
                                Sign In
                            </Link>
                            <Link href="/dashboard">
                                <Button size="sm" className="font-semibold">
                                    Run Audit
                                </Button>
                            </Link>
                        </>
                    )}
                    <ModeToggle />
                </div>
            </div>
        </header>
    );
}
