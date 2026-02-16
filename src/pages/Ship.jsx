import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        paddingTop: 'var(--s-64)',
        textAlign: 'center'
    },
    lockedCard: {
        backgroundColor: '#FFF5F5',
        border: '1px solid #FC8181',
        borderRadius: '12px',
        padding: 'var(--s-40)',
        color: '#C53030'
    },
    unlockedCard: {
        backgroundColor: '#F0FFF4',
        border: '1px solid #68D391',
        borderRadius: '12px',
        padding: 'var(--s-40)',
        color: '#2F855A'
    },
    icon: {
        fontSize: '4rem',
        marginBottom: 'var(--s-24)',
        display: 'block'
    },
    title: {
        fontSize: '2rem',
        fontWeight: 'bold',
        marginBottom: 'var(--s-16)'
    },
    desc: {
        fontSize: '1.1rem',
        marginBottom: 'var(--s-32)'
    }
};

export default function Ship() {
    const [isLocked, setIsLocked] = useState(true);

    useEffect(() => {
        // Check local storage for checklist status
        const stored = localStorage.getItem('testChecklistStatus');
        if (stored) {
            const checks = JSON.parse(stored);
            // Assuming 10 items as per TestChecklist.jsx logic. 
            // Better to match the count dynamically or hardcode if specs are strict.
            // Prompt said "10 checklist items". 
            // We'll check if object has 10 true values.
            const count = Object.values(checks).filter(Boolean).length;
            if (count >= 10) {
                setIsLocked(false);
            }
        }
    }, []);

    if (isLocked) {
        return (
            <div style={styles.container}>
                <div style={styles.lockedCard}>
                    <span style={styles.icon}>🔒</span>
                    <h1 style={styles.title}>LOCKED</h1>
                    <p style={styles.desc}>
                        You cannot ship until all 10 pre-flight tests are passed.
                    </p>
                    <a href="/jt/07-test" style={{ textDecoration: 'none' }}>
                        <Button variant="secondary">Go to Checklist</Button>
                    </a>
                </div>
            </div>
        );
    }

    return (
        <div style={styles.container}>
            <div style={styles.unlockedCard}>
                <span style={styles.icon}>🚀</span>
                <h1 style={styles.title}>READY TO SHIP</h1>
                <p style={styles.desc}>
                    All systems go! The application is verified and ready for deployment.
                </p>
                <div style={{ marginTop: 'var(--s-24)' }}>
                    <Button variant="primary" size="large">Init Launch Sequence</Button>
                </div>
            </div>
        </div>
    );
}
