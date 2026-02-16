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
        textAlign: 'center'
    },
    section: {
        marginBottom: 'var(--s-32)',
        padding: 'var(--s-24)',
        backgroundColor: 'var(--c-white)',
        borderRadius: '8px',
        border: '1px solid var(--c-border)'
    },
    sectionTitle: {
        fontSize: '1.25rem',
        fontWeight: 'bold',
        marginBottom: 'var(--s-16)',
        borderBottom: '1px solid #eee',
        paddingBottom: 'var(--s-8)'
    },
    stepList: {
        listStyle: 'none',
        padding: 0,
        margin: 0
    },
    stepItem: {
        display: 'flex',
        justifyContent: 'space-between',
        padding: 'var(--s-8) 0',
        borderBottom: '1px solid #f0f0f0'
    },
    inputGroup: {
        marginBottom: 'var(--s-16)'
    },
    label: {
        display: 'block',
        fontWeight: 600,
        marginBottom: 'var(--s-8)'
    },
    input: {
        width: '100%',
        padding: 'var(--s-8)',
        borderRadius: '4px',
        border: '1px solid var(--c-border)',
        fontSize: '1rem'
    },
    statusBadge: {
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '0.85rem',
        fontWeight: 'bold',
        display: 'inline-block'
    },
    shippedMessage: {
        marginTop: 'var(--s-24)',
        padding: 'var(--s-16)',
        backgroundColor: '#F0FFF4',
        border: '1px solid #68D391',
        borderRadius: '8px',
        color: '#2F855A',
        textAlign: 'center',
        fontWeight: 'bold'
    }
};

export default function Proof() {
    // State for inputs
    const [links, setLinks] = useState({
        lovable: '',
        github: '',
        deploy: ''
    });

    // State for validation
    const [checklistPassed, setChecklistPassed] = useState(false);
    const [isShipped, setIsShipped] = useState(false);

    // Load data
    useEffect(() => {
        const storedLinks = localStorage.getItem('proofLinks');
        if (storedLinks) setLinks(JSON.parse(storedLinks));

        const storedChecklist = localStorage.getItem('testChecklistStatus');
        if (storedChecklist) {
            const checks = JSON.parse(storedChecklist);
            // Verify 10 items passed
            if (Object.values(checks).filter(Boolean).length >= 10) {
                setChecklistPassed(true);
            }
        }
    }, []);

    // Effect to determine Shipped status
    useEffect(() => {
        const allLinksPresent = links.lovable && links.github && links.deploy;
        // Simple regex for URL validation (optional but good)
        const isValidUrl = (str) => {
            try { new URL(str); return true; } catch { return false; }
        };
        const allLinksValid = isValidUrl(links.lovable) && isValidUrl(links.github) && isValidUrl(links.deploy);

        if (allLinksPresent && allLinksValid && checklistPassed) {
            setIsShipped(true);
        } else {
            setIsShipped(false);
        }
    }, [links, checklistPassed]);


    const handleLinkChange = (key, value) => {
        const newLinks = { ...links, [key]: value };
        setLinks(newLinks);
        localStorage.setItem('proofLinks', JSON.stringify(newLinks));
    };

    const handleCopySubmission = () => {
        const text = `
------------------------------------------
Job Notification Tracker — Final Submission

Lovable Project:
${links.lovable}

GitHub Repository:
${links.github}

Live Deployment:
${links.deploy}

Core Features:
- Intelligent match scoring
- Daily digest simulation
- Status tracking
- Test checklist enforced
------------------------------------------
`;
        navigator.clipboard.writeText(text.trim());
        alert('Submission copied to clipboard!');
    };

    const steps = [
        { label: "Project Setup", status: "Completed" },
        { label: "Design System Implementation", status: "Completed" },
        { label: "Dashboard Logic", status: "Completed" },
        { label: "Match Scoring Engine", status: "Completed" },
        { label: "Daily Digest System", status: "Completed" },
        { label: "Status Tracking", status: "Completed" },
        { label: "Test Checklist Verification", status: checklistPassed ? "Completed" : "Pending" },
        { label: "Final Deployment", status: isShipped ? "Completed" : "Pending" }
    ];

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Project Proof & Submission</h1>

            {/* Status Badge */}
            <div style={{ textAlign: 'center', marginBottom: 'var(--s-32)' }}>
                <span style={{
                    ...styles.statusBadge,
                    backgroundColor: isShipped ? '#C6F6D5' : '#FEFCBF',
                    color: isShipped ? '#22543D' : '#744210'
                }}>
                    Status: {isShipped ? 'Shipped 🚀' : 'In Progress'}
                </span>
            </div>

            {/* Step Summary */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Step Completion Summary</h2>
                <ul style={styles.stepList}>
                    {steps.map((step, idx) => (
                        <li key={idx} style={styles.stepItem}>
                            <span>{step.label}</span>
                            <Badge status={step.status === 'Completed' ? 'success' : 'warning'} label={step.status} />
                        </li>
                    ))}
                </ul>
            </div>

            {/* Artifact Collection */}
            <div style={styles.section}>
                <h2 style={styles.sectionTitle}>Artifact Collection</h2>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Lovable Project Link</label>
                    <input
                        type="url"
                        placeholder="https://lovable.dev/..."
                        style={styles.input}
                        value={links.lovable}
                        onChange={(e) => handleLinkChange('lovable', e.target.value)}
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>GitHub Repository Link</label>
                    <input
                        type="url"
                        placeholder="https://github.com/..."
                        style={styles.input}
                        value={links.github}
                        onChange={(e) => handleLinkChange('github', e.target.value)}
                    />
                </div>
                <div style={styles.inputGroup}>
                    <label style={styles.label}>Deployed URL</label>
                    <input
                        type="url"
                        placeholder="https://vercel.app/..."
                        style={styles.input}
                        value={links.deploy}
                        onChange={(e) => handleLinkChange('deploy', e.target.value)}
                    />
                </div>
            </div>

            {/* Submission Action */}
            <div style={{ textAlign: 'center' }}>
                <Button
                    variant="primary"
                    size="large"
                    onClick={handleCopySubmission}
                    disabled={!isShipped}
                >
                    Copy Final Submission
                </Button>
                {!isShipped && (
                    <p style={{ marginTop: 'var(--s-16)', color: '#e53e3e', fontSize: '0.9rem' }}>
                        Complete all steps and fill all valid links to enable submission.
                    </p>
                )}
            </div>

            {/* Success Message */}
            {isShipped && (
                <div style={styles.shippedMessage}>
                    Project 1 Shipped Successfully.
                </div>
            )}
        </div>
    );
}
