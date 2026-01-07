import { LucideIcon, BarChart3, Share2, ShieldCheck, FileSearch, Heart, Swords, Lightbulb } from "lucide-react";

export interface AuditModule {
    id: string;
    name: string;
    iconName: "BarChart3" | "Share2" | "ShieldCheck" | "FileSearch" | "Heart" | "Swords" | "Lightbulb";
    score: number;
    maxScore: number;
    description: string;
    insights: string[];
    issues: { severity: "critical" | "warning" | "info"; message: string }[];
    recommendations: string[];
}

export const auditModules: AuditModule[] = [
    {
        id: "brand-entity-graph",
        name: "Brand Entity Graph",
        iconName: "Share2",
        score: 72,
        maxScore: 100,
        description: "Analyzes how strongly your brand is associated with core industry entities in the knowledge graph.",
        insights: [
            "Strong association with 'AI Marketing' topics.",
            "Weak connection to 'Enterprise Solutions' despite high content volume.",
            "Graph density is in the top 15% of peer group."
        ],
        issues: [
            { severity: "warning", message: "Missing 'SameAs' schema properties for social profiles." },
            { severity: "info", message: "Wikipedia entity presence is indirect." }
        ],
        recommendations: [
            "Implement Organization schema with complete social profile linkage.",
            "Publish 3 entity-bridging articles connecting 'Brand' to 'Enterprise Solutions'.",
            "Update About page to explicitly state relationships with partner entities."
        ]
    },
    {
        id: "semantic-density",
        name: "Semantic Density",
        iconName: "BarChart3",
        score: 65,
        maxScore: 100,
        description: "Measures the richness of diverse, semantically related terms within your content clusters.",
        insights: [
            "Core service pages have high lexical diversity.",
            "Blog posts rely too heavily on primary keywords, lacking contextual depth."
        ],
        issues: [
            { severity: "critical", message: "Homepage lacks semantic breadth for 'Generative Search'." },
            { severity: "warning", message: "Repeating identical phrases reduces vector uniqueness." }
        ],
        recommendations: [
            "Enrich content with LSI keywords and vector-adjacent terms.",
            "Rewrite 'Features' section to focus on problem-solution narratives rather than feature lists."
        ]
    },
    {
        id: "eeat-signals",
        name: "E-E-A-T Signals",
        iconName: "ShieldCheck",
        score: 88,
        maxScore: 100,
        description: "Evaluates Experience, Expertise, Authoritativeness, and Trustworthiness signals.",
        insights: [
            "Author bios are well-structured and authoritative.",
            "HTTPS and security headers are perfect."
        ],
        issues: [
            { severity: "info", message: "Review schema is implemented but lacks aggregate rating on some pages." }
        ],
        recommendations: [
            "Add 'Reviewed By' dates to technical articles.",
            "Showcase industry awards/certifications more prominently in the footer."
        ]
    },
    {
        id: "technical-crawlability",
        name: "Technical Crawlability",
        iconName: "FileSearch",
        score: 92,
        maxScore: 100,
        description: "Ensures bot accessibility for traditional crawlers and AI agents.",
        insights: [
            "Robots.txt allows all major AI user agents.",
            "Sitemap.xml is clean and up-to-date."
        ],
        issues: [
            { severity: "warning", message: "JS-heavy rendering on the pricing page might delay indexing." }
        ],
        recommendations: [
            "Implement server-side rendering or static generation for critical pricing data.",
            "Verify 'Noindex' tags on utility pages."
        ]
    },
    {
        id: "sentiment-analysis",
        name: "Sentiment Analysis",
        iconName: "Heart",
        score: 78,
        maxScore: 100,
        description: "Gauges the emotional tone of brand mentions across the web.",
        insights: [
            "Overwhelmingly positive sentiment in G2 reviews.",
            "Neutral sentiment in recent news coverage."
        ],
        issues: [
            { severity: "warning", message: "2 recent social media threads show confusion about pricing." }
        ],
        recommendations: [
            "Address pricing clarity in FAQ section.",
            "Engage with neutral news outlets to highlight success stories."
        ]
    },
    {
        id: "competitor-gap",
        name: "Competitor Gap",
        iconName: "Swords",
        score: 45,
        maxScore: 100,
        description: "Identifies topical areas where competitors overlap or outperform.",
        insights: [
            "Competitor X dominates 'AI Integration' tutorials.",
            "You lead in 'Data Privacy' discussions."
        ],
        issues: [
            { severity: "critical", message: "Missing content cluster for 'API Documentation' compared to top 3 rivals." }
        ],
        recommendations: [
            "Develop a comprehensive API documentation hub.",
            "Create comparison pages: 'Kasparro vs [Competitor]'."
        ]
    },
    {
        id: "information-gain",
        name: "Information Gain",
        iconName: "Lightbulb",
        score: 60,
        maxScore: 100,
        description: "Assesses the uniqueness and additive value of your content to the web.",
        insights: [
            "Case studies provide high unique value.",
            "General blog posts duplicate existing industry knowledge."
        ],
        issues: [
            { severity: "warning", message: "Low information gain score on 'What is SEO' guides." }
        ],
        recommendations: [
            "Archive or update generic '101' content with proprietary data insights.",
            "Focus on original research and data-backed reports."
        ]
    }
];
