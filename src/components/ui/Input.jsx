import React, { useState } from 'react';

const styles = {
    wrapper: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-8)',
        marginBottom: 'var(--s-16)',
    },
    label: {
        fontSize: '14px',
        fontWeight: 500,
        color: 'var(--c-text-primary)',
    },
    input: {
        height: '40px',
        padding: '0 var(--s-16)',
        borderRadius: '4px',
        border: '1px solid var(--c-border)',
        fontSize: '14px',
        outline: 'none',
        transition: 'border-color 200ms ease-in-out',
        backgroundColor: '#fff',
        width: '100%',
    },
    focus: {
        borderColor: 'var(--c-text-primary)', // Clear focus state
    }
};

export default function Input({ label, placeholder, value, onChange, type = "text", ...props }) {
    const [isFocused, setIsFocused] = useState(false);

    return (
        <div style={styles.wrapper}>
            {label && <label style={styles.label}>{label}</label>}
            <input
                style={{ ...styles.input, ...(isFocused ? styles.focus : {}) }}
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                {...props}
            />
        </div>
    );
}
