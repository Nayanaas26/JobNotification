import React from 'react';

const styles = {
    header: {
        height: '64px', // Fixed height as per plan
        borderBottom: '1px solid var(--c-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 var(--s-24)',
        backgroundColor: 'var(--c-bg)',
        position: 'sticky',
        top: 0,
        zIndex: 100,
    },
    brand: {
        fontWeight: 600,
        fontSize: '14px',
        color: 'var(--c-text-primary)',
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--s-8)',
    },
    progress: {
        fontSize: '14px',
        color: 'var(--c-text-primary)',
        fontVariantNumeric: 'tabular-nums',
    },
    badge: {
        fontSize: '12px',
        padding: '4px 8px',
        borderRadius: '4px',
        backgroundColor: 'var(--c-border)', // Placeholder for status color
        color: 'var(--c-text-primary)',
        fontWeight: 500,
    }
};

export default function TopBar({ projectName = "KodNest", currentStep = 1, totalSteps = 5, status = "In Progress" }) {
    return (
        <header style={styles.header}>
            <div style={styles.brand}>
                <div style={{ width: 16, height: 16, background: 'var(--c-accent)', borderRadius: 2 }}></div>
                {projectName}
            </div>

            <div style={styles.progress}>
                Step {currentStep} / {totalSteps}
            </div>

            <div style={styles.badge}>
                {status}
            </div>
        </header>
    );
}
