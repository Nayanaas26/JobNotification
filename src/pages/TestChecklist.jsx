import React, { useState, useEffect } from 'react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Badge from '../components/ui/Badge';

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        paddingBottom: 'var(--s-64)'
    },
    header: {
        fontFamily: 'var(--font-serif)',
        fontSize: '2.5rem',
        marginBottom: 'var(--s-24)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    progressCard: {
        marginBottom: 'var(--s-32)',
        padding: 'var(--s-24)',
        backgroundColor: 'var(--c-white)',
        borderRadius: '8px',
        border: '1px solid var(--c-border)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    progressBarContainer: {
        flex: 1,
        height: '10px',
        backgroundColor: '#eee',
        borderRadius: '5px',
        margin: '0 var(--s-24)',
        overflow: 'hidden'
    },
    progressBarFill: (percent) => ({
        width: `${percent}%`,
        height: '100%',
        backgroundColor: percent === 100 ? 'var(--c-success)' : 'var(--c-accent)',
        transition: 'width 0.3s ease'
    }),
    list: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-16)'
    },
    item: {
        display: 'flex',
        alignItems: 'flex-start',
        gap: 'var(--s-16)',
        padding: 'var(--s-16)',
        border: '1px solid var(--c-border)',
        borderRadius: '8px',
        backgroundColor: 'var(--c-white)',
        transition: 'all 0.2s ease'
    },
    itemChecked: {
        borderColor: 'var(--c-success)',
        backgroundColor: 'rgba(79, 111, 82, 0.05)'
    },
    checkbox: {
        width: '24px',
        height: '24px',
        cursor: 'pointer',
        accentColor: 'var(--c-success)',
        marginTop: '2px'
    },
    itemContent: {
        flex: 1
    },
    itemLabel: {
        fontSize: '1.1rem',
        fontWeight: 600,
        marginBottom: '4px',
        display: 'block'
    },
    itemDesc: {
        fontSize: '0.9rem',
        color: '#666'
    }
};

const TEST_ITEMS = [
    { id: 1, label: "Preferences persist after refresh", desc: "Change settings, refresh page, verify they are still saved." },
    { id: 2, label: "Match score calculates correctly", desc: "Verify job cards show a % match based on your settings." },
    { id: 3, label: "\"Show only matches\" toggle works", desc: "Toggle filter on Dashboard, verify low failing jobs hide." },
    { id: 4, label: "Save job persists after refresh", desc: "Star a job, refresh, verify star remains." },
    { id: 5, label: "Apply opens in new tab", desc: "Click Apply, verify it opens new tab, doesn't close app." },
    { id: 6, label: "Status update persists after refresh", desc: "Change status to 'Applied', refresh, verify it sticks." },
    { id: 7, label: "Status filter works correctly", desc: "Filter by 'Applied', verify only applied jobs show." },
    { id: 8, label: "Digest generates top 10 by score", desc: "Run digest gen, verify 10 items sorted by match score." },
    { id: 9, label: "Digest persists for the day", desc: "Refresh page, go back to Digest, verify same jobs show." },
    { id: 10, label: "No console errors on main pages", desc: "Open DevTools (F12), click through nav, ensure no red errors." }
];

export default function TestChecklist() {
    const [checkedItems, setCheckedItems] = useState({});

    useEffect(() => {
        const stored = localStorage.getItem('testChecklistStatus');
        if (stored) setCheckedItems(JSON.parse(stored));
    }, []);

    const toggleItem = (id) => {
        const newChecked = { ...checkedItems, [id]: !checkedItems[id] };
        setCheckedItems(newChecked);
        localStorage.setItem('testChecklistStatus', JSON.stringify(newChecked));
    };

    const handleReset = () => {
        if (window.confirm('Reset all test status?')) {
            setCheckedItems({});
            localStorage.removeItem('testChecklistStatus');
        }
    };

    const checkedCount = Object.values(checkedItems).filter(Boolean).length;
    const progress = (checkedCount / TEST_ITEMS.length) * 100;
    const isComplete = checkedCount === TEST_ITEMS.length;

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1>Pre-Flight Checklist</h1>
                <Button variant="secondary" onClick={handleReset} size="small">
                    Reset Test Status
                </Button>
            </div>

            <div style={styles.progressCard}>
                <div>
                    <h2 style={{ margin: 0, fontSize: '1.5rem', color: isComplete ? 'var(--c-success)' : 'var(--c-text-primary)' }}>
                        {isComplete ? 'All Tests Passed! 🚀' : `Tests Passed: ${checkedCount} / ${TEST_ITEMS.length}`}
                    </h2>
                    {!isComplete && (
                        <p style={{ margin: '4px 0 0 0', color: 'var(--c-warning)', fontWeight: 600 }}>
                            Resolve all issues before shipping.
                        </p>
                    )}
                </div>
                <div style={styles.progressBarContainer}>
                    <div style={styles.progressBarFill(progress)} />
                </div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>
                    {Math.round(progress)}%
                </div>
            </div>

            <div style={styles.list}>
                {TEST_ITEMS.map(item => (
                    <div
                        key={item.id}
                        style={{
                            ...styles.item,
                            ...(checkedItems[item.id] ? styles.itemChecked : {})
                        }}
                    >
                        <input
                            type="checkbox"
                            checked={!!checkedItems[item.id]}
                            onChange={() => toggleItem(item.id)}
                            style={styles.checkbox}
                        />
                        <div style={styles.itemContent}>
                            <label
                                style={{
                                    ...styles.itemLabel,
                                    textDecoration: checkedItems[item.id] ? 'line-through' : 'none',
                                    color: checkedItems[item.id] ? '#888' : 'inherit'
                                }}
                                onClick={() => toggleItem(item.id)}
                            >
                                {item.label}
                            </label>
                            <div style={styles.itemDesc}>{item.desc}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
