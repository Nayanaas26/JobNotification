import React, { useState } from 'react';

const styles = {
    footer: {
        position: 'sticky',
        bottom: 0,
        borderTop: '1px solid var(--c-border)',
        backgroundColor: 'var(--c-bg)',
        padding: 'var(--s-16) var(--s-24)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        zIndex: 100,
    },
    checklist: {
        display: 'flex',
        gap: 'var(--s-24)',
    },
    item: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--s-8)',
        fontSize: '14px',
        cursor: 'pointer',
        userSelect: 'none',
    },
    checkbox: (checked) => ({
        width: '16px',
        height: '16px',
        border: `1.5px solid ${checked ? 'var(--c-success)' : 'var(--c-border)'}`,
        backgroundColor: checked ? 'var(--c-success)' : 'transparent',
        borderRadius: '2px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'all 0.2s ease',
    }),
    checkIcon: {
        color: '#fff',
        fontSize: '10px',
    },
    status: {
        fontSize: '13px',
        color: 'var(--c-text-primary)',
        opacity: 0.6,
    }
};

const CheckItem = ({ label }) => {
    const [checked, setChecked] = useState(false);
    return (
        <div style={styles.item} onClick={() => setChecked(!checked)}>
            <div style={styles.checkbox(checked)}>
                {checked && <span style={styles.checkIcon}>✓</span>}
            </div>
            <span>{label}</span>
        </div>
    );
};

export default function ProofFooter() {
    return (
        <footer style={styles.footer}>
            <div style={styles.checklist}>
                <CheckItem label="UI Built" />
                <CheckItem label="Logic Working" />
                <CheckItem label="Test Passed" />
                <CheckItem label="Deployed" />
            </div>
            <div style={styles.status}>
                Awaiting Verification
            </div>
        </footer>
    );
}
