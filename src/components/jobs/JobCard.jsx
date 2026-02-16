import React from 'react';
import Card from '../ui/Card';
import Badge from '../ui/Badge';
import Button from '../ui/Button';


const styles = {
    cardContent: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-16)'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        width: '100%'
    },
    titleGroup: {
        display: 'flex',
        flexDirection: 'column',
        gap: 'var(--s-8)',
        flex: 1,
        paddingRight: 'var(--s-16)'
    },
    title: {
        fontFamily: 'var(--font-serif)',
        fontSize: '1.25rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        margin: 0
    },
    company: {
        fontFamily: 'var(--font-sans)',
        fontSize: '1rem',
        fontWeight: 500,
        color: 'var(--c-text-primary)',
        margin: 0
    },
    metaRow: {
        display: 'flex',
        gap: 'var(--s-8)',
        flexWrap: 'wrap',
        alignItems: 'center'
    },
    footer: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginTop: 'var(--s-16)',
        borderTop: '1px solid #eee',
        paddingTop: 'var(--s-16)'
    },
    days: {
        fontSize: '0.85rem',
        color: '#666'
    },
    actions: {
        display: 'flex',
        gap: 'var(--s-8)'
    }
};

function getStatusColor(status) {
    switch (status) {
        case 'Applied': return '#3B82F6'; // Blue
        case 'Rejected': return '#EF4444'; // Red
        case 'Selected': return '#10B981'; // Green
        case 'Not Applied':
        default: return '#9CA3AF'; // Grey
    }
}

function getScoreStatus(score) {
    if (score >= 80) return 'success';
    if (score >= 60) return 'warning';
    return 'neutral';
}

export default function JobCard({ job, onSave, onView, isSaved, matchScore, status, onStatusChange }) {
    return (
        <Card style={{ position: 'relative' }}>
            {/* Save Button - Absolute Top Right */}
            <button
                onClick={(e) => { e.stopPropagation(); onSave(job.id); }}
                style={{
                    position: 'absolute',
                    top: '16px',
                    right: '16px',
                    background: 'transparent',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.5rem',
                    color: isSaved ? '#FFD700' : '#E5E7EB',
                    lineHeight: 1,
                    zIndex: 10
                }}
                title={isSaved ? 'Unsave' : 'Save'}
            >
                {isSaved ? '★' : '☆'}
            </button>

            <div style={styles.cardContent}>
                <div style={styles.header}>
                    <div style={styles.titleGroup}>
                        <h3 style={styles.title}>{job.title}</h3>
                        <p style={styles.company}>{job.company}</p>
                    </div>
                    {matchScore !== undefined && (
                        <div style={{ marginRight: '32px' }}> {/* Space for save button */}
                            <Badge
                                label={`${matchScore}% Match`}
                                status={getScoreStatus(matchScore)}
                            />
                        </div>
                    )}
                </div>

                <div style={styles.metaRow}>
                    <span style={{ fontSize: '0.9rem' }}>📍 {job.location}</span>
                    <span style={{ fontSize: '0.9rem' }}>🏢 {job.mode}</span>
                    <span style={{ fontSize: '0.9rem' }}>💼 {job.experience}</span>
                </div>

                <div style={styles.footer}>
                    {/* Status Dropdown (Left) */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        {status && onStatusChange ? (
                            <select
                                value={status}
                                onChange={(e) => onStatusChange(job.id, e.target.value)}
                                style={{
                                    padding: '6px 12px',
                                    borderRadius: '20px',
                                    border: 'none',
                                    backgroundColor: getStatusColor(status),
                                    color: 'white',
                                    fontSize: '0.8rem',
                                    fontWeight: '600',
                                    cursor: 'pointer',
                                    outline: 'none',
                                    appearance: 'none',
                                    textAlign: 'center',
                                    minWidth: '100px'
                                }}
                                onClick={(e) => e.stopPropagation()}
                            >
                                <option value="Not Applied" style={{ color: 'black' }}>Not Applied</option>
                                <option value="Applied" style={{ color: 'black' }}>Applied</option>
                                <option value="Rejected" style={{ color: 'black' }}>Rejected</option>
                                <option value="Selected" style={{ color: 'black' }}>Selected</option>
                            </select>
                        ) : (
                            <span style={styles.days}>{job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}</span>
                        )}
                    </div>

                    {/* Actions (Right) */}
                    <div style={styles.actions}>
                        <Button onClick={() => onView(job)} variant="secondary" size="small">
                            View
                        </Button>
                        <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            style={{ textDecoration: 'none' }}
                        >
                            <Button variant="primary" size="small">Apply</Button>
                        </a>
                    </div>
                </div>
                {/* Date at very bottom if status is present, or integrated? Let's keep date simple */}
                {(status && onStatusChange) && (
                    <div style={{ fontSize: '0.75rem', color: '#999', marginTop: '4px' }}>
                        Posted {job.postedDaysAgo === 0 ? 'Today' : `${job.postedDaysAgo}d ago`}
                    </div>
                )}
            </div>
        </Card>
    );
}
