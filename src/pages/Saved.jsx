import React, { useState, useEffect } from 'react';
import { jobs as mockJobs } from '../data/mockJobs';
import JobCard from '../components/jobs/JobCard';
import JobModal from '../components/jobs/JobModal';

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        paddingBottom: 'var(--s-64)'
    },
    header: {
        fontFamily: 'var(--font-serif)',
        fontSize: '3rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-24)'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: 'var(--s-24)'
    },
    emptyState: {
        textAlign: 'center',
        padding: 'var(--s-64)',
        backgroundColor: 'var(--c-white)',
        border: '1px solid var(--c-border)',
        borderRadius: '8px',
        marginTop: 'var(--s-40)'
    }
};

export default function Saved() {
    const [savedJobs, setSavedJobs] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [jobStatus, setJobStatus] = useState({});

    useEffect(() => {
        // Load Saved IDs
        const savedIds = JSON.parse(localStorage.getItem('jobTrackerSaved') || '[]');
        setSavedJobIds(savedIds);

        // Load Status
        const storedStatus = localStorage.getItem('jobTrackerStatus');
        if (storedStatus) setJobStatus(JSON.parse(storedStatus));

        // Filter Jobs
        const filtered = mockJobs.filter(job => savedIds.includes(job.id));
        setSavedJobs(filtered);
    }, []);

    const handleSave = (jobId) => {
        const newSavedIds = savedJobIds.filter(id => id !== jobId);
        setSavedJobIds(newSavedIds);
        localStorage.setItem('jobTrackerSaved', JSON.stringify(newSavedIds));
        setSavedJobs(savedJobs.filter(job => job.id !== jobId));
    };

    const handleStatusChange = (jobId, newStatus) => {
        const updatedStatus = { ...jobStatus, [jobId]: newStatus };
        setJobStatus(updatedStatus);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(updatedStatus));
    };

    return (
        <div style={styles.container}>
            <h1 style={styles.header}>Saved Jobs</h1>

            {savedJobs.length > 0 ? (
                <div style={styles.grid}>
                    {savedJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={true}
                            status={jobStatus[job.id] || 'Not Applied'}
                            onSave={handleSave}
                            onView={setSelectedJob}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div style={styles.emptyState}>
                    <h3 style={{ fontSize: '1.5rem', marginBottom: 'var(--s-16)' }}>No saved jobs yet</h3>
                    <p style={{ color: '#666' }}>Jobs you mark as "Save" from the Dashboard will appear here.</p>
                </div>
            )}

            <JobModal
                job={selectedJob}
                isOpen={!!selectedJob}
                onClose={() => setSelectedJob(null)}
            />
        </div>
    );
}
