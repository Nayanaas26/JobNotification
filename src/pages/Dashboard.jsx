
import React, { useState, useEffect } from 'react';
import { jobs as mockJobs } from '../data/mockJobs';
import JobCard from '../components/jobs/JobCard';
import JobModal from '../components/jobs/JobModal';
import FilterBar from '../components/jobs/FilterBar';
import { calculateMatchScore } from '../utils/scoring';
import Button from '../components/ui/Button';

const styles = {
    container: {
        maxWidth: '1200px',
        margin: '0 auto',
        paddingBottom: 'var(--s-64)'
    },
    headerRow: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 'var(--s-24)'
    },
    header: {
        fontFamily: 'var(--font-serif)',
        fontSize: '3rem',
        fontWeight: 'bold',
        color: 'var(--c-text-primary)',
        margin: 0
    },
    filtersRow: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--s-16)',
        alignItems: 'center',
        marginBottom: 'var(--s-24)'
    },
    grid: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
        gap: 'var(--s-24)'
    },
    noResults: {
        textAlign: 'center',
        padding: 'var(--s-64)',
        backgroundColor: 'var(--c-white)',
        border: '1px solid var(--c-border)',
        borderRadius: '8px',
        color: '#666',
        fontSize: '1.2rem'
    },
    banner: {
        backgroundColor: 'var(--c-accent)',
        color: 'white',
        padding: 'var(--s-16)',
        borderRadius: '8px',
        marginBottom: 'var(--s-24)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
    },
    toast: {
        position: 'fixed',
        bottom: '20px',
        right: '20px',
        backgroundColor: '#333',
        color: '#fff',
        padding: '12px 24px',
        borderRadius: '4px',
        zIndex: 1000,
        boxShadow: '0 4px 12px rgba(0,0,0,0.15)',
        animation: 'fadeIn 0.3s ease'
    }
};

export default function Dashboard() {
    const [jobs, setJobs] = useState([]);
    const [filteredJobs, setFilteredJobs] = useState([]);
    const [savedJobIds, setSavedJobIds] = useState([]);
    const [selectedJob, setSelectedJob] = useState(null);
    const [preferences, setPreferences] = useState(null);
    const [jobStatus, setJobStatus] = useState({}); // { [id]: 'Applied' }

    // Filters including new Status filter
    const [filters, setFilters] = useState({
        search: '',
        location: '',
        mode: '',
        experience: '',
        status: 'All', // New
        showOnlyMatches: false,
        sortBy: 'Latest'
    });

    const [toastMsg, setToastMsg] = useState('');

    // Load initial data
    useEffect(() => {
        setJobs(mockJobs);

        // Load Saved
        const saved = localStorage.getItem('jobTrackerSaved');
        if (saved) setSavedJobIds(JSON.parse(saved));

        // Load Prefs
        const prefs = localStorage.getItem('jobTrackerPreferences');
        if (prefs) setPreferences(JSON.parse(prefs));

        // Load Status
        const storedStatus = localStorage.getItem('jobTrackerStatus');
        if (storedStatus) setJobStatus(JSON.parse(storedStatus));
    }, []);

    // Save logic
    const handleSave = (jobId) => {
        let newSaved;
        if (savedJobIds.includes(jobId)) {
            newSaved = savedJobIds.filter(id => id !== jobId);
        } else {
            newSaved = [...savedJobIds, jobId];
        }
        setSavedJobIds(newSaved);
        localStorage.setItem('jobTrackerSaved', JSON.stringify(newSaved));
    };

    // Status Change Logic
    const handleStatusChange = (jobId, newStatus) => {
        const updatedStatus = { ...jobStatus, [jobId]: newStatus };
        setJobStatus(updatedStatus);
        localStorage.setItem('jobTrackerStatus', JSON.stringify(updatedStatus));

        // Log History
        const historyItem = {
            jobId,
            status: newStatus,
            date: new Date().toISOString(),
            title: jobs.find(j => j.id === jobId)?.title,
            company: jobs.find(j => j.id === jobId)?.company
        };

        const existingHistory = JSON.parse(localStorage.getItem('jobTrackerStatusHistory') || '[]');
        const newHistory = [historyItem, ...existingHistory].slice(0, 50); // Keep last 50
        localStorage.setItem('jobTrackerStatusHistory', JSON.stringify(newHistory));

        setToastMsg(`Status updated: ${newStatus}`);
        setTimeout(() => setToastMsg(''), 3000);
    };

    // Filter Logic
    useEffect(() => {
        let result = [...jobs];

        // 1. Calculate Scores & Attach Status if prefs exist
        if (preferences) {
            result = result.map(job => ({
                ...job,
                matchScore: calculateMatchScore(job, preferences),
                userStatus: jobStatus[job.id] || 'Not Applied'
            }));
        } else {
            result = result.map(job => ({
                ...job,
                userStatus: jobStatus[job.id] || 'Not Applied'
            }));
        }

        // 2. Search
        if (filters.search) {
            const q = filters.search.toLowerCase();
            result = result.filter(job =>
                job.title.toLowerCase().includes(q) ||
                job.company.toLowerCase().includes(q)
            );
        }

        // 3. Location
        if (filters.location) {
            result = result.filter(job => job.location.includes(filters.location));
        }

        // 4. Mode
        if (filters.mode) {
            result = result.filter(job => job.mode === filters.mode);
        }

        // 5. Experience
        if (filters.experience) {
            result = result.filter(job => job.experience === filters.experience);
        }

        // 6. Status Filter (New)
        if (filters.status && filters.status !== 'All') {
            result = result.filter(job => job.userStatus === filters.status);
        }

        // 7. Show Only Matches
        if (filters.showOnlyMatches && preferences) {
            const threshold = preferences.minMatchScore || 40;
            result = result.filter(job => job.matchScore >= threshold);
        }

        // 8. Sort
        result.sort((a, b) => {
            if (filters.sortBy === 'Latest') {
                return a.postedDaysAgo - b.postedDaysAgo;
            }
            if (filters.sortBy === 'Match Score' && preferences) {
                return b.matchScore - a.matchScore;
            }
            if (filters.sortBy === 'Salary') {
                // Approximate salary sort (extract first number)
                const getSal = (s) => parseInt(s.match(/\d+/)?.[0] || 0);
                return getSal(b.salaryRange) - getSal(a.salaryRange);
            }
            return 0;
        });

        setFilteredJobs(result);
    }, [jobs, filters, savedJobIds, preferences, jobStatus]);


    return (
        <div style={styles.container}>
            {!preferences && (
                <div style={styles.banner}>
                    <span><strong>Optimize your feed!</strong> Set your preferences to enable intelligent matching.</span>
                    <a href="/settings" style={{ color: 'white', fontWeight: 'bold' }}>Settings →</a>
                </div>
            )}

            <div style={styles.headerRow}>
                <h1 style={styles.header}>Job Dashboard</h1>
                {preferences && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <label style={{ fontSize: '0.9rem', cursor: 'pointer' }}>
                            <input
                                type="checkbox"
                                checked={filters.showOnlyMatches}
                                onChange={(e) => setFilters(prev => ({ ...prev, showOnlyMatches: e.target.checked }))}
                                style={{ marginRight: '8px' }}
                            />
                            Show only jobs above my threshold ({preferences.minMatchScore || 40}%)
                        </label>
                    </div>
                )}
            </div>

            <FilterBar filters={filters} setFilters={setFilters} />

            {filteredJobs.length > 0 ? (
                <div style={styles.grid}>
                    {filteredJobs.map(job => (
                        <JobCard
                            key={job.id}
                            job={job}
                            isSaved={savedJobIds.includes(job.id)}
                            matchScore={preferences ? job.matchScore : undefined}
                            status={jobStatus[job.id] || 'Not Applied'}
                            onSave={handleSave}
                            onView={setSelectedJob}
                            onStatusChange={handleStatusChange}
                        />
                    ))}
                </div>
            ) : (
                <div style={styles.noResults}>
                    <h3>No roles match your criteria.</h3>
                    <p>Adjust your filters or lower your match threshold.</p>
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

