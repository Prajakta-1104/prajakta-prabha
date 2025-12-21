// Custom renderer to add lazy loading to images
const components = {
    img: ({ src, ...props }) => {
        // Handle base URL for absolute paths
        const finalSrc = src.startsWith('/')
            ? `${import.meta.env.BASE_URL}${src.slice(1)}`
            : src;

        return (
            <img
                src={finalSrc}
                {...props}
                loading="lazy"
                style={{ maxWidth: '100%', height: 'auto', borderRadius: 'var(--radius-md)' }}
            />
        );
    },
};

export default components;
