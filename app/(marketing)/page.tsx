import { Hero } from "@/components/marketing/Hero";
import { Features } from "@/components/marketing/Features";
import { ModulesOverview } from "@/components/marketing/ModulesOverview";
import { Pipeline } from "@/components/marketing/Pipeline";

export default function Home() {
    return (
        <>
            <Hero />
            <Features />
            <ModulesOverview />
            <Pipeline />
        </>
    );
}
