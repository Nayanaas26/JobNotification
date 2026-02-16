import React from 'react';

const styles = {
    container: {
        padding: 'var(--s-40) 0',
        textAlign: 'left'
    },
    heading: {
        fontFamily: 'var(--font-serif)',
        fontSize: '3rem',
        fontWeight: 'bold',
        color: 'var(--c-tex-primary)',
        marginBottom: 'var(--s-16)'
    },
    subtext: {
        fontFamily: 'var(--font-sans)',
        fontSize: '1rem',
        color: '#666666', // Muted text
        fontStyle: 'italic'
    }
};

export default function PlaceholderPage({ title }) {
    return (
        <div style={styles.container}>
            <h1 style={styles.heading}>{title}</h1>
            <p style={styles.subtext}>This section will be built in the next step.</p>
        </div>
    );
}
