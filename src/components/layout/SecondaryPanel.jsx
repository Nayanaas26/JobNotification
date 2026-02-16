import React from 'react';

const styles = {
    panel: {
        width: '30%',
        minWidth: '320px',
        borderLeft: '1px solid var(--c-border)',
        padding: 'var(--s-24)',
        backgroundColor: 'var(--c-bg)',
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-24)',
    },
    stepTitle: {
        fontFamily: 'var(--font-serif)',
        fontSize: '18px',
        fontWeight: 600,
        marginBottom: 'var(--s-8)',
    },
    stepDesc: {
        fontSize: '14px',
        opacity: 0.8,
        lineHeight: 1.5,
    },
    promptBox: {
        backgroundColor: '#fff',
        border: '1px solid var(--c-border)',
        borderRadius: '4px',
        padding: 'var(--s-16)',
        fontFamily: 'monospace',
        fontSize: '13px',
        color: 'var(--c-text-primary)',
        whiteSpace: 'pre-wrap',
        overflowX: 'auto',
    },
    buttonGroup: {
        display: 'flex',
        gap: 'var(--s-8)',
        flexWrap: 'wrap',
    },
    button: { // Placeholder for button styles, should use Button component later
        padding: '8px 12px',
        fontSize: '13px',
        border: '1px solid var(--c-border)',
        background: 'transparent',
        borderRadius: '4px',
        cursor: 'pointer',
    }
};

export default function SecondaryPanel({ stepTitle, stepDescription, prompt }) {
    return (
        <aside style={styles.panel}>
            <div>
                <h3 style={styles.stepTitle}>{stepTitle}</h3>
                <p style={styles.stepDesc}>{stepDescription}</p>
            </div>

            {prompt && (
                <div style={styles.promptBox}>
                    {prompt}
                </div>
            )}

            <div style={styles.buttonGroup}>
                <button style={styles.button}>Copy</button>
                <button style={styles.button}>Build in Lovable</button>
            </div>
        </aside>
    );
}
