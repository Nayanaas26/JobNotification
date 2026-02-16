import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
    container: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '80vh',
        textAlign: 'center',
        padding: 'var(--s-40)'
    },
    headline: {
        fontFamily: 'var(--font-serif)',
        fontSize: '4rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-16)',
        lineHeight: 1.1
    },
    subtext: {
        fontFamily: 'var(--font-sans)',
        fontSize: '1.25rem',
        color: '#666666',
        marginBottom: 'var(--s-40)',
        maxWidth: '600px'
    },
    ctaButton: {
        display: 'inline-block',
        backgroundColor: 'var(--c-accent)',
        color: 'var(--c-white)',
        padding: 'var(--s-16) var(--s-40)',
        borderRadius: '4px',
        textDecoration: 'none',
        fontFamily: 'var(--font-sans)',
        fontSize: '1.1rem',
        fontWeight: 600,
        transition: 'opacity 0.2s ease'
    }
};

export default function Landing() {
    return (
        <div style={styles.container}>
            <h1 style={styles.headline}>Stop Missing The Right Jobs.</h1>
            <p style={styles.subtext}>Precision-matched job discovery delivered daily at 9AM.</p>
            <Link to="/settings" style={styles.ctaButton}>
                Start Tracking
            </Link>
        </div>
    );
}
