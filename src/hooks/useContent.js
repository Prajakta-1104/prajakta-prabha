import { useState, useEffect } from 'react';

// We need to define globs statically for Vite to analyze them
const poemsGlob = import.meta.glob('../content/poems/*.md', { query: '?raw', import: 'default' });
const articlesGlob = import.meta.glob('../content/articles/*.md', { query: '?raw', import: 'default' });
const reviewsGlob = import.meta.glob('../content/reviews/*.md', { query: '?raw', import: 'default' });

const globs = {
    poems: poemsGlob,
    articles: articlesGlob,
    reviews: reviewsGlob,
};

// Simple frontmatter parser to avoid 'gray-matter' browser polyfill issues
function parseFrontmatter(text) {
    const frontmatterRegex = /^---\s*([\s\S]*?)\s*---/;
    const match = text.match(frontmatterRegex);

    if (!match) {
        return { data: {}, content: text };
    }

    const frontmatterBlock = match[1];
    const content = text.replace(frontmatterRegex, '').trim();

    const data = {};
    frontmatterBlock.split('\n').forEach(line => {
        const colonIndex = line.indexOf(':');
        if (colonIndex !== -1) {
            const key = line.slice(0, colonIndex).trim();
            let value = line.slice(colonIndex + 1).trim();

            // Remove quotes if present
            if ((value.startsWith('"') && value.endsWith('"')) ||
                (value.startsWith("'") && value.endsWith("'"))) {
                value = value.slice(1, -1);
            }

            // Handle tags - naive array parsing
            if (key === 'tags') {
                // Remove brackets if [a, b] style
                if (value.startsWith('[') && value.endsWith(']')) {
                    value = value.slice(1, -1);
                }
                // Split by comma
                data[key] = value.split(',').map(t => t.trim()).filter(Boolean);
            } else {
                data[key] = value;
            }
        }
    });

    return { data, content };
}

export function useContent(category) {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        async function load() {
            setLoading(true);
            setError(null);
            try {
                const glob = globs[category];
                if (!glob) {
                    setData([]);
                    setLoading(false);
                    return;
                }

                const files = await Promise.all(
                    Object.entries(glob).map(async ([path, loader]) => {
                        try {
                            const raw = await loader();
                            const { data: frontmatter, content } = parseFrontmatter(raw);

                            const slug = path.split('/').pop().replace('.md', '');

                            return {
                                id: slug,
                                slug,
                                ...frontmatter,
                                content
                            };
                        } catch (err) {
                            console.error(`Error parsing ${path}:`, err);
                            return null;
                        }
                    })
                );

                const sorted = files
                    .filter(f => f !== null)
                    .sort((a, b) => {
                        if (a.date && b.date) return new Date(b.date) - new Date(a.date);
                        return 0;
                    });

                console.log(`Loaded ${category}:`, sorted); // Debug log
                setData(sorted);
            } catch (e) {
                console.error(e);
                setError(e);
            } finally {
                setLoading(false);
            }
        }
        load();
    }, [category]);

    return { data, loading, error };
}

export function useContentItem(category, slug) {
    const { data, loading, error } = useContent(category);
    const item = data.find(i => i.slug === slug);
    return { item, loading, error };
}
