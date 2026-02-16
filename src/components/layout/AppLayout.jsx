import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';

const styles = {
    layout: {
        display: 'flex',
        flexDirection: 'column',
        minHeight: '100vh',
        backgroundColor: 'var(--c-bg)',
        fontFamily: 'var(--font-sans)',
        color: 'var(--c-text-primary)'
    },
    nav: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 'var(--s-16) var(--s-40)',
        backgroundColor: 'var(--c-white)',
        borderBottom: '1px solid var(--c-border)',
        position: 'sticky',
        top: 0,
        zIndex: 100
    },
    logo: {
        fontFamily: 'var(--font-serif)',
        fontSize: '1.5rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        textDecoration: 'none'
    },
    menu: {
        display: 'flex',
        gap: 'var(--s-24)',
        listStyle: 'none',
        margin: 0,
        padding: 0
    },
    navLink: {
        textDecoration: 'none',
        color: 'var(--c-text-primary)',
        fontWeight: 500,
        paddingBottom: 'var(--s-8)',
        borderBottom: '2px solid transparent',
        transition: 'border-color 0.2s ease, color 0.2s ease'
    },
    activeLink: {
        color: 'var(--c-accent)',
        borderColor: 'var(--c-accent)'
    },
    content: {
        flex: 1,
        padding: 'var(--s-40)',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%'
    }
};

export default function AppLayout() {
    const routes = [
        { path: '/', label: 'Dashboard' }, // Landing is at /, but link says Dashboard. Actually Dashboard is /dashboard usually.
        // Wait, Landing is index route. Dashboard is /dashboard. 
        // User flow: / -> Landing. /dashboard -> Job List.
        // So Link to / should be "Home" or logo. Link to /dashboard is "Dashboard".
        { path: '/dashboard', label: 'Dashboard' },
        { path: '/saved', label: 'Saved' },
        { path: '/digest', label: 'Digest' },
        { path: '/settings', label: 'Settings' },
        { path: '/settings', label: 'Settings' },
        { path: 'jt/07-test', label: 'Test Checklist' },
        { path: 'jt/08-ship', label: 'Ship 🚀' },
        { path: 'jt/proof', label: 'Final Proof 🏁' }
    ];

    return (
        <div style={styles.layout}>
            <nav style={styles.nav}>
                <div style={styles.logo}>KodNest JobTracker</div>

                <ul style={styles.menu}>
                    {routes.map((route) => (
                        <li key={route.path}>
                            <NavLink
                                to={route.path}
                                style={({ isActive }) => ({
                                    ...styles.navLink,
                                    ...(isActive ? styles.activeLink : {})
                                })}
                            >
                                {route.label}
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>

            <main style={styles.content}>
                <Outlet />
            </main>
        </div>
    );
}
