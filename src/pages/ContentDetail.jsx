import { useParams, Link } from 'react-router-dom';
import Markdown from 'react-markdown';
import { useContentItem } from '../hooks/useContent';
import { ArrowLeft, Share2, Facebook, Twitter, MessageCircle } from 'lucide-react';
import components from '../components/MarkdownRenderer.jsx';

export default function ContentDetail({ category }) {
    const { slug } = useParams();
    const { item, loading, error } = useContentItem(category, slug);

    if (loading) return <div className="loading container">Loading...</div>;
    if (error) return <div className="error container">Error loading content</div>;
    if (!item) return <div className="error container">Content not found</div>;

    const shareUrl = window.location.href;
    const shareTitle = encodeURIComponent(item.title);

    const shareLinks = [
        {
            name: 'Facebook',
            icon: Facebook,
            url: `https://www.facebook.com/sharer/sharer.php?u=${shareUrl}`
        },
        {
            name: 'Twitter',
            icon: Twitter,
            url: `https://twitter.com/intent/tweet?url=${shareUrl}&text=${shareTitle}`
        },
        {
            name: 'WhatsApp',
            icon: MessageCircle,
            url: `https://api.whatsapp.com/send?text=${shareTitle}%20${shareUrl}`
        }
    ];

    return (
        <div className="content-detail-page container">
            <Link to={`/${category}`} className="back-link">
                <ArrowLeft size={16} /> Back to {category}
            </Link>

            <article className="content-article">
                <header className="article-header">
                    <h1 className="article-title heading-xl">{item.title}</h1>
                    <div className="article-meta">
                        {item.date && <time className="article-date">{item.date}</time>}
                        {item.tags && item.tags.length > 0 && (
                            <div className="article-tags">
                                {item.tags.map(tag => (
                                    <Link key={tag} to={`/?tag=${encodeURIComponent(tag)}`} className="tag">
                                        {tag}
                                    </Link>
                                ))}
                            </div>
                        )}
                    </div>
                </header>

                <div className="markdown-body">
                    <Markdown components={components}>{item.content}</Markdown>
                </div>

                <div className="article-footer">
                    <div className="share-section">
                        <span className="share-label"><Share2 size={16} /> Share this:</span>
                        <div className="share-icons">
                            {shareLinks.map(link => (
                                <a
                                    key={link.name}
                                    href={link.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="share-icon-link"
                                    aria-label={`Share on ${link.name}`}
                                >
                                    <link.icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
            </article>
        </div>
    );
}
