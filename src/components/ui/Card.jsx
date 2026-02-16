import React from 'react';

const styles = {
    card: {
        backgroundColor: '#fff',
        border: '1px solid var(--c-border)', // Subtle border
        borderRadius: '8px', // Slightly larger radius for containers
        padding: 'var(--s-24)', // Balanced padding
        marginBottom: 'var(--s-24)',
        boxShadow: 'none', // No drop shadows
    },
    title: {
        fontFamily: 'var(--font-serif)',
        fontSize: '18px',
        fontWeight: 600,
        marginBottom: 'var(--s-16)',
        marginTop: 0,
    }
};

export default function Card({ title, children, style }) {
    return (
        <div style={{ ...styles.card, ...style }}>
            {title && <h3 style={styles.title}>{title}</h3>}
            {children}
        </div>
    );
}
