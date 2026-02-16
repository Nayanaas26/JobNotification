import React, { useState, useEffect } from 'react';
import { jobs as mockJobs } from '../data/mockJobs';
import { calculateMatchScore } from '../utils/scoring';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        paddingBottom: 'var(--s-64)'
    },
    header: {
        textAlign: 'center',
        marginBottom: 'var(--s-40)'
    },
    title: {
        fontFamily: 'var(--font-serif)',
        fontSize: '2.5rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)'
    },
    subtitle: {
        color: '#666',
        marginTop: 'var(--s-8)'
    },
    generateSection: {
        textAlign: 'center',
        marginBottom: 'var(--s-40)'
    },
    digestContainer: {
        backgroundColor: '#F9F9F9', // Email background
        padding: 'var(--s-40)',
        borderRadius: '8px',
        border: '1px solid var(--c-border)'
    },
    emailCard: {
        backgroundColor: 'var(--c-white)',
        padding: 'var(--s-32)',
        borderRadius: '4px', // Standard email look
        boxShadow: '0 2px 8px rgba(0,0,0,0.05)'
    },
    emailHeader: {
        borderBottom: '2px solid var(--c-accent)',
        paddingBottom: 'var(--s-16)',
        marginBottom: 'var(--s-24)'
    },
    emailTitle: {
        fontFamily: 'var(--font-serif)',
        fontSize: '1.5rem',
        color: 'var(--c-text-primary)',
        margin: 0
    },
    emailDate: {
        fontSize: '0.9rem',
        color: '#888',
        marginTop: 'var(--s-4)'
    },
    jobItem: {
        borderBottom: '1px solid #eee',
        padding: 'var(--s-16) 0',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start'
    },
    jobInfo: {
        flex: 1
    },
    jobTitle: {
        fontSize: '1.1rem',
        fontWeight: 600,
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-4)',
        display: 'block',
        textDecoration: 'none'
    },
    jobMeta: {
        fontSize: '0.9rem',
        color: '#555'
    },
    scoreBadge: {
        display: 'inline-block',
        backgroundColor: 'var(--c-success)',
        color: 'white',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        padding: '2px 8px',
        borderRadius: '12px',
        marginLeft: 'var(--s-8)'
    },
    jobAction: {
        marginLeft: 'var(--s-16)'
    },
    footer: {
        marginTop: 'var(--s-24)',
        textAlign: 'center',
        fontSize: '0.85rem',
        color: '#999',
        borderTop: '1px solid #eee',
        paddingTop: 'var(--s-16)'
    },
    actionsRow: {
        display: 'flex',
        justifyContent: 'center',
        gap: 'var(--s-16)',
        marginTop: 'var(--s-24)'
    },
    emptyState: {
        textAlign: 'center',
        padding: 'var(--s-64)',
        backgroundColor: 'var(--c-white)',
        border: '1px solid var(--c-border)',
        borderRadius: '8px'
    }
};

export default function Digest() {
    const [digest, setDigest] = useState(null);
    const [preferences, setPreferences] = useState(null);
    const [loading, setLoading] = useState(false);
    const [copyStatus, setCopyStatus] = useState('');

    const today = new Date().toISOString().split('T')[0];
    const digestKey = `jobTrackerDigest_${today}`;

    useEffect(() => {
        try {
            // Load prefs
            const savedPrefs = localStorage.getItem('jobTrackerPreferences');
            if (savedPrefs) {
                setPreferences(JSON.parse(savedPrefs));
            }

            // Load existing digest
            const existingDigest = localStorage.getItem(digestKey);
            if (existingDigest) {
                setDigest(JSON.parse(existingDigest));
            }
        } catch (e) {
            console.error("Failed to load digest data", e);
            // Optionally clear bad data
            // localStorage.removeItem('jobTrackerPreferences');
        }
    }, [digestKey]);

    const generateDigest = () => {
        if (!preferences) return;

        setLoading(true);
        // Simulate processing time
        setTimeout(() => {
            // 1. Score all jobs
            const scoredJobs = mockJobs.map(job => ({
                ...job,
                matchScore: calculateMatchScore(job, preferences)
            }));

            // 2. Filter only relevant matches (> 40 or so, let's keep it top 10 regardless of score but sort them)
            // Ideally we want at least some relevance.

            // 3. Sort: Match Score (Desc) then Posted Date (Asc - freshest)
            scoredJobs.sort((a, b) => {
                if (b.matchScore !== a.matchScore) {
                    return b.matchScore - a.matchScore;
                }
                return a.postedDaysAgo - b.postedDaysAgo;
            });

            // 4. Take Top 10
            const top10 = scoredJobs.slice(0, 10);

            setDigest(top10);
            localStorage.setItem(digestKey, JSON.stringify(top10));
            setLoading(false);
        }, 800);
    };

    const handleCopy = () => {
        if (!digest) return;
        const text = digest.map(job =>
            `* ${job.title} at ${job.company}\n  Location: ${job.location} | match: ${job.matchScore}%\n  Link: ${job.applyUrl}`
        ).join('\n\n');

        navigator.clipboard.writeText(text);
        setCopyStatus('Copied to clipboard!');
        setTimeout(() => setCopyStatus(''), 2000);
    };

    const handleEmail = () => {
        if (!digest) return;
        const subject = encodeURIComponent(`My 9AM Job Digest - ${today}`);
        const body = encodeURIComponent(
            `Here is my daily job digest:\n\n` +
            digest.map(job =>
                `${job.title} at ${job.company}\nLocation: ${job.location}\nMatch: ${job.matchScore}%\nApply: ${job.applyUrl}`
            ).join('\n\n----------------\n\n')
        );
        window.location.href = `mailto:?subject=${subject}&body=${body}`;
    };

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Daily Digest</h1>
                <p style={styles.subtitle}>Your personalized 9AM selection.</p>
            </div>

            {!preferences ? (
                <div style={styles.emptyState}>
                    <h3>Preferences Required</h3>
                    <p style={{ marginBottom: 'var(--s-16)' }}>Please set your preferences to generate a personalized digest.</p>
                    <a href="/settings" style={{ textDecoration: 'none' }}>
                        <Button variant="primary">Go to Settings</Button>
                    </a>
                </div>
            ) : !digest ? (
                <div style={styles.generateSection}>
                    <p style={{ marginBottom: 'var(--s-16)', color: '#666' }}>
                        Ready to generate today's digest based on your preferences.
                    </p>
                    <Button onClick={generateDigest} disabled={loading}>
                        {loading ? 'Generating...' : "Generate Today's 9AM Digest (Simulated)"}
                    </Button>
                    <div style={{ marginTop: 'var(--s-8)', fontSize: '0.8rem', color: '#999' }}>
                        Demo Mode: Triggers manual generation instead of scheduled cron.
                    </div>
                </div>
            ) : (
                <>
                    <div style={styles.digestContainer}>
                        <div style={styles.emailCard}>
                            <div style={styles.emailHeader}>
                                <h2 style={styles.emailTitle}>Top 10 Jobs For You</h2>
                                <div style={styles.emailDate}>{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                            </div>

                            {digest.length > 0 ? (
                                <div>
                                    {digest.map(job => (
                                        <div key={job.id} style={styles.jobItem}>
                                            <div style={styles.jobInfo}>
                                                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" style={styles.jobTitle}>
                                                    {job.title}
                                                    <span style={styles.scoreBadge}>{job.matchScore}%</span>
                                                </a>
                                                <div style={styles.jobMeta}>
                                                    {job.company} • {job.location} • {job.experience}
                                                </div>
                                            </div>
                                            <div style={styles.jobAction}>
                                                <a href={job.applyUrl} target="_blank" rel="noopener noreferrer">
                                                    <Button variant="secondary" size="small" style={{ fontSize: '0.8rem', padding: '0 12px', height: '32px' }}>Apply</Button>
                                                </a>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p style={{ textAlign: 'center', color: '#666' }}>No matching jobs found for today.</p>
                            )}

                            <div style={styles.footer}>
                                This digest was generated based on your preferences.
                            </div>
                        </div>

                        {/* Status History Section */}
                        <div style={{ marginTop: 'var(--s-40)' }}>
                            <h3 style={{ fontFamily: 'var(--font-serif)', marginBottom: 'var(--s-16)' }}>Recent Status Updates</h3>
                            <div style={{ backgroundColor: 'white', borderRadius: '8px', border: '1px solid var(--c-border)', overflow: 'hidden' }}>
                                <HistoryList />
                            </div>
                        </div>
                    </div>

                    <div style={styles.actionsRow}>
                        <Button variant="secondary" onClick={handleCopy}>
                            {copyStatus || 'Copy Digest to Clipboard'}
                        </Button>
                        <Button variant="secondary" onClick={handleEmail}>
                            Create Email Draft
                        </Button>
                    </div>
                </>
            )}
        </div>
    );
}
