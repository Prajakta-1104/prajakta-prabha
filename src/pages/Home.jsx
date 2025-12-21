import { Link, useSearchParams } from 'react-router-dom';
import { useContent } from '../hooks/useContent';
import { Instagram, Youtube, Facebook, X } from 'lucide-react';
import { useState } from 'react';

export default function Home() {
    const { data: poems } = useContent('poems');
    const { data: articles } = useContent('articles');
    const { data: reviews } = useContent('reviews');
    const [searchParams, setSearchParams] = useSearchParams();
    const [visibleCount, setVisibleCount] = useState(10);

    const activeTag = searchParams.get('tag');

    // Tag content with its type
    const poemsWithType = poems.map(p => ({ ...p, type: 'poems', typeLabel: 'Poetry (काव्य-संग्रह)' }));
    const articlesWithType = articles.map(a => ({ ...a, type: 'articles', typeLabel: 'Articles (आठवणींचा ठेवा)' }));
    const reviewsWithType = reviews.map(r => ({ ...r, type: 'reviews', typeLabel: 'Reviews (परीक्षणे)' }));

    let combinedContent = [...poemsWithType, ...articlesWithType, ...reviewsWithType]
        .sort((a, b) => new Date(b.date || 0) - new Date(a.date || 0));

    // Filter by tag if selected
    if (activeTag) {
        combinedContent = combinedContent.filter(item =>
            item.tags && item.tags.includes(activeTag)
        );
    }

    const displayedContent = combinedContent.slice(0, visibleCount);
    const hasMore = combinedContent.length > visibleCount;

    const clearTag = () => {
        setSearchParams({});
        setVisibleCount(10);
    };

    const handleTagClick = (e, tag) => {
        e.preventDefault();
        e.stopPropagation(); // Prevent card navigation
        setSearchParams({ tag });
        setVisibleCount(10);
    };

    return (
        <div className="home-page">
            <div className="hero-section">
                <div className="container">
                    <h1 className="hero-title">प्राजक्तप्रभा</h1>
                    <p className="hero-subtitle">
                        Welcome to my blog, where I share my poetry, passion for dance, and more.
                        Writing, dancing, and humming are my joys.
                    </p>

                    <div className="social-links-area">
                        <a href="#" className="social-link" aria-label="Instagram"><Instagram size={28} /></a>
                        <a href="#" className="social-link" aria-label="YouTube"><Youtube size={28} /></a>
                        <a href="#" className="social-link" aria-label="Facebook"><Facebook size={28} /></a>
                    </div>
                </div>
            </div>

            <div className="container">
                <div className="section-header-wrapper">
                    <h2 className="section-title">
                        {activeTag ? `Tag: ${activeTag}` : 'Latest Updates'}
                    </h2>
                    {activeTag && (
                        <button onClick={clearTag} className="clear-filter-btn">
                            Clear Filter <X size={16} />
                        </button>
                    )}
                </div>

                <div className="content-grid">
                    {displayedContent.map((item) => (
                        <Link key={`${item.type}-${item.slug}`} to={`/${item.type}/${item.slug}`} className="content-card">
                            <div className="card-content">
                                <span className="card-category-label">{item.typeLabel}</span>
                                <h3 className="card-title">{item.title}</h3>
                                <p className="card-date">{item.date}</p>
                                {item.excerpt && <p className="card-excerpt">{item.excerpt}</p>}
                                {item.tags && item.tags.length > 0 && (
                                    <div className="card-tags">
                                        {item.tags.map(tag => (
                                            <span
                                                key={tag}
                                                className="tag"
                                                onClick={(e) => handleTagClick(e, tag)}
                                            >
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

                {displayedContent.length === 0 && (
                    <p className="no-content">No content found{activeTag ? ` for tag "${activeTag}"` : ''}.</p>
                )}

                {hasMore && (
                    <div className="pagination-wrapper">
                        <button className="load-more-btn" onClick={() => setVisibleCount(p => p + 10)}>
                            View More
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}
