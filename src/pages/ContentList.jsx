import { Link, useNavigate } from 'react-router-dom';
import { useContent } from '../hooks/useContent';
import { useState } from 'react';

export default function ContentList({ category, title }) {
    const { data, loading, error } = useContent(category);
    const [visibleCount, setVisibleCount] = useState(10);
    const navigate = useNavigate();

    if (loading) return <div className="loading container">Loading...</div>;
    if (error) return <div className="error container">Error loading content</div>;

    const displayedContent = data.slice(0, visibleCount);
    const hasMore = data.length > visibleCount;

    // Type labels map
    const typeLabels = {
        poems: 'Poetry (काव्य-संग्रह)',
        articles: 'Articles (आठवणींचा ठेवा)',
        reviews: 'Reviews (परीक्षणे)'
    };

    const handleTagClick = (e, tag) => {
        e.preventDefault();
        e.stopPropagation();
        navigate(`/?tag=${encodeURIComponent(tag)}`);
    };

    return (
        <div className="content-list-page container">
            <h1 className="section-title">{title}</h1>

            <div className="content-grid">
                {displayedContent.map((item) => (
                    <Link key={item.slug} to={`/${category}/${item.slug}`} className="content-card">
                        <div className="card-content">
                            <span className="card-category-label">{typeLabels[category]}</span>
                            <h2 className="card-title">{item.title}</h2>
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
                {data.length === 0 && <p className="no-content">No content found.</p>}
            </div>

            {hasMore && (
                <div className="pagination-wrapper">
                    <button className="load-more-btn" onClick={() => setVisibleCount(p => p + 10)}>
                        View More
                    </button>
                </div>
            )}
        </div>
    );
}
