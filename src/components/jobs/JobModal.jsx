import React from 'react';
import Badge from '../ui/Badge';
import Button from '../ui/Button';

const styles = {
    overlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)', // Semi-transparent black
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000
    },
    modal: {
        backgroundColor: 'var(--c-white)',
        width: '90%',
        maxWidth: '600px',
        maxHeight: '90vh',
        overflowY: 'auto',
        borderRadius: '8px',
        padding: 'var(--s-40)',
        boxShadow: '0 4px 20px rgba(0,0,0,0.1)'
    },
    header: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 'var(--s-24)'
    },
    title: {
        fontFamily: 'var(--font-serif)',
        fontSize: '1.75rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-8)'
    },
    company: {
        fontFamily: 'var(--font-sans)',
        fontSize: '1.1rem',
        color: '#666'
    },
    section: {
        marginBottom: 'var(--s-24)'
    },
    sectionTitle: {
        fontSize: '1rem',
        fontWeight: 600,
        marginBottom: 'var(--s-8)',
        color: 'var(--c-text-primary)'
    },
    description: {
        lineHeight: 1.6,
        color: '#444'
    },
    skillsGroup: {
        display: 'flex',
        gap: 'var(--s-8)',
        flexWrap: 'wrap'
    },
    footer: {
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 'var(--s-16)',
        marginTop: 'var(--s-40)'
    }
};

export default function JobModal({ job, isOpen, onClose }) {
    if (!isOpen || !job) return null;

    return (
        <div style={styles.overlay} onClick={onClose}>
            <div style={styles.modal} onClick={e => e.stopPropagation()}>
                <div style={styles.header}>
                    <div>
                        <h2 style={styles.title}>{job.title}</h2>
                        <div style={styles.company}>{job.company} • {job.location}</div>
                    </div>
                    <button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>×</button>
                </div>

                <div style={styles.section}>
                    <div style={styles.sectionTitle}>About the Role</div>
                    <p style={styles.description}>{job.description}</p>
                </div>

                <div style={styles.section}>
                    <div style={styles.sectionTitle}>Skills</div>
                    <div style={styles.skillsGroup}>
                        {job.skills.map(skill => (
                            <Badge key={skill} label={skill} status="neutral" />
                        ))}
                    </div>
                </div>

                <div style={styles.section}>
                    <div style={styles.sectionTitle}>Details</div>
                    <ul style={{ paddingLeft: '20px', color: '#444' }}>
                        <li>Experience: {job.experience}</li>
                        <li>Mode: {job.mode}</li>
                        <li>Salary: {job.salaryRange}</li>
                        <li>Source: {job.source}</li>
                    </ul>
                </div>

                <div style={styles.footer}>
                    <Button variant="secondary" onClick={onClose}>Close</Button>
                    <a href={job.applyUrl} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none' }}>
                        <Button variant="primary">Apply Now</Button>
                    </a>
                </div>
            </div>
        </div>
    );
}
