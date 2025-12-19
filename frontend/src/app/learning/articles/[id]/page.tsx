import ArticleClient from "./ArticleClient";

export async function generateStaticParams() {
    // For static export, we need to pre-render paths.
    // In a real scenario, fetch all IDs from API.
    // For now, return an empty array or a few known IDs if possible.
    // If fallback is needed, static export works best with known paths.
    // We will generate params for IDs 1-10 to allow basic navigation.
    return Array.from({ length: 10 }, (_, i) => ({ id: (i + 1).toString() }));
}

export default function ArticlePage({ params }: { params: { id: string } }) {
    return <ArticleClient id={params.id} />;
}
