import ProblemDetailClient from "@/components/learning/dsa/ProblemDetailClient";

export async function generateStaticParams() {
    // Mock slugs for popular problems to pre-render
    return [
        { slug: "two-sum" },
        { slug: "reverse-linked-list" },
        { slug: "valid-parentheses" },
        { slug: "merge-intervals" },
        { slug: "climbing-stairs" },
        { slug: "trapping-rain-water" },
        { slug: "median-arrays" },
        { slug: "longest-substring" },
        { slug: "add-two-numbers" },
        { slug: "reverse-integer" }
    ];
}

interface PageProps {
    params: Promise<{
        slug: string;
    }>;
}

export default async function ProblemDetailPage({ params }: PageProps) {
    const { slug } = await params;
    return <ProblemDetailClient slug={slug} />;
}
