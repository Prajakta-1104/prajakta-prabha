import { useState, useEffect } from 'react';
import { Search, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../hooks/useContent';

export default function SearchOverlay({ isOpen, onClose }) {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);

    // Load all content for searching
    const { data: poems } = useContent('poems');
    const { data: articles } = useContent('articles');
    const { data: reviews } = useContent('reviews');

    useEffect(() => {
        if (!query.trim()) {
            setResults([]);
            return;
        }

        const allContent = [
            ...poems.map(p => ({ ...p, type: 'poems', label: 'Poem' })),
            ...articles.map(a => ({ ...a, type: 'articles', label: 'Article' })),
            ...reviews.map(r => ({ ...r, type: 'reviews', label: 'Review' }))
        ];

        const lowerQuery = query.toLowerCase();
        const filtered = allContent.filter(item => {
            const titleMatch = item.title?.toLowerCase().includes(lowerQuery);
            const contentMatch = item.content?.toLowerCase().includes(lowerQuery);
            return titleMatch || contentMatch;
        });

        setResults(filtered.slice(0, 5)); // Limit to 5 results
    }, [query, poems, articles, reviews]);

    if (!isOpen) return null;

    return (
        <div className="search-overlay">
            <div className="search-container">
                <div className="search-header">
                    <Search className="search-icon" size={24} />
                    <input
                        type="text"
                        placeholder="Search poems, articles..."
                        className="search-input"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        autoFocus
                    />
                    <button onClick={onClose} className="close-search-btn">
                        <X size={24} />
                    </button>
                </div>

                <div className="search-results">
                    {results.map(item => (
                        <Link
                            key={item.slug}
                            to={`/${item.type}/${item.slug}`}
                            className="search-result-item"
                            onClick={onClose}
                        >
                            <span className="result-type">{item.label}</span>
                            <h4 className="result-title">{item.title}</h4>
                        </Link>
                    ))}
                    {query && results.length === 0 && (
                        <p className="no-results">No results found.</p>
                    )}
                </div>
            </div>
        </div>
    );
}
