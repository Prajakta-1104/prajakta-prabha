import { Outlet } from 'react-router-dom';
import Header from './Header';

export default function Layout() {
    return (
        <div className="app-layout">
            <Header />

            <div className="container main-wrapper">
                <main className="main-content">
                    <Outlet />
                </main>
            </div>

            <footer className="site-footer">
                <div className="container">
                    <p>© {new Date().getFullYear()} Prajakta-Prabha | Marathi Literature Blog</p>
                </div>
            </footer>
        </div>
    );
}
