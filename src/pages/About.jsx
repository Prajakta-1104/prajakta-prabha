import { Mail } from 'lucide-react';

export default function About() {
    return (
        <div className="about-page container">
            <div className="about-content" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
                <h1 className="section-title">About Me</h1>

                <div className="about-bio" style={{ marginBottom: '2rem', fontSize: '1.125rem', lineHeight: '1.8' }}>
                    <p>
                        नमस्कार,मी प्राजक्ता. .
                        माझ्या ‘प्राजक्तप्रभा’ ब्लॉगवर आपले स्वागत आहे. हा ब्लॉग म्हणजे माझे आणि माझ्या विचारांचे प्रतिबिंब आहे.
                        मी व्यवसायाने इंजिनियर आहे आणि मला कविता लिहिणे, बॉलीवूड गाण्यांवर नाचणे आणि गुणगुणणे आवडते. मी सोशल मीडियावर सक्रिय आहे आणि माझी ब्लॉगवर नमूद केलेली लेखन इन्स्टाग्राम आणि यूट्यूबवर पोस्ट करत राहते.
                        तुम्हाला पोस्ट केलेली सामग्री आवडत असल्यास, माझ्या सोशल मीडिया हँडलला अवश्य भेट द्या, Subscribe करा आणि शेअर करा.
                    </p>
                    <p>
                        Hello! I am Prajakta. Expressing emotions through words and finding joy through art is my passion.
                        On this blog, you will find my poems, experiences, and thoughts on various topics.
                        Dancing, writing, and humming tunes are the things that make my soul happy. Follow me on Instagram and YouTube
                        for a glimpse into my world. If you love self-expression and positivity,
                        you'll enjoy my content. Subscribe for more of what makes you happy!
                    </p>
                </div>

                <a
                    href="mailto:contact@prajaktaprabha.com"
                    className="contact-btn"
                    style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        backgroundColor: 'var(--color-primary)',
                        color: 'white',
                        padding: '0.75rem 2rem',
                        borderRadius: 'var(--radius-full)',
                        fontWeight: '600',
                        textDecoration: 'none',
                        fontSize: '1.125rem',
                        transition: 'all 0.2s'
                    }}
                >
                    <Mail size={20} /> Contact Me
                </a>
            </div>
        </div>
    );
}
