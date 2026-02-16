import React from 'react';

const styles = {
    base: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '0 var(--s-24)',
        height: '40px', // Standard height
        fontSize: '14px',
        fontWeight: 500,
        borderRadius: '4px', // Consistent radius
        transition: 'all 200ms ease-in-out', // Interaction rule
        cursor: 'pointer',
        border: '1px solid transparent',
        textDecoration: 'none',
    },
    primary: {
        backgroundColor: 'var(--c-accent)',
        color: '#fff',
        borderColor: 'var(--c-accent)',
    },
    secondary: {
        backgroundColor: 'transparent',
        color: 'var(--c-text-primary)',
        borderColor: 'var(--c-border)',
    },
    disabled: {
        opacity: 0.5,
        cursor: 'not-allowed',
        pointerEvents: 'none',
    }
};

export default function Button({ children, variant = 'primary', disabled, onClick, style, ...props }) {
    const variantStyle = styles[variant] || styles.primary;
    const disabledStyle = disabled ? styles.disabled : {};

    return (
        <button
            style={{ ...styles.base, ...variantStyle, ...disabledStyle, ...style }}
            disabled={disabled}
            onClick={onClick}
            {...props}
        >
            {children}
        </button>
    );
}
