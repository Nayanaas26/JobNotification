import React from 'react';

const styles = {
    badge: {
        display: 'inline-flex',
        alignItems: 'center',
        padding: '4px 8px',
        borderRadius: '4px',
        fontSize: '12px',
        fontWeight: 600,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
    },
    success: {
        backgroundColor: 'rgba(79, 111, 82, 0.1)',
        color: 'var(--c-success)',
        border: '1px solid var(--c-success)',
    },
    warning: {
        backgroundColor: 'rgba(180, 83, 9, 0.1)',
        color: 'var(--c-warning)',
        border: '1px solid var(--c-warning)',
    },
    neutral: {
        backgroundColor: 'rgba(0, 0, 0, 0.05)',
        color: 'var(--c-text-primary)',
        border: '1px solid var(--c-border)',
    }
};

export default function Badge({ label, status = 'neutral' }) {
    const statusStyle = styles[status] || styles.neutral;

    return (
        <span style={{ ...styles.badge, ...statusStyle }}>
            {label}
        </span>
    );
}
