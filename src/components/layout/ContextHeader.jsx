import React from 'react';

const styles = {
    container: {
        padding: 'var(--s-40) var(--s-64)', // Generous spacing
        borderBottom: '1px solid var(--c-border)',
        backgroundColor: 'var(--c-bg)',
    },
    headline: {
        fontFamily: 'var(--font-serif)',
        fontSize: '32px',
        fontWeight: 700,
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-8)',
    },
    subtext: {
        fontFamily: 'var(--font-sans)',
        fontSize: '16px',
        color: 'var(--c-text-primary)',
        opacity: 0.7,
        maxWidth: '720px',
    }
};

export default function ContextHeader({ title, description }) {
    return (
        <div style={styles.container}>
            <h1 style={styles.headline}>{title}</h1>
            <p style={styles.subtext}>{description}</p>
        </div>
    );
}
