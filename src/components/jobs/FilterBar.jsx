import React from 'react';
import Input from '../ui/Input';

const styles = {
    container: {
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--s-16)',
        padding: 'var(--s-24)',
        backgroundColor: 'var(--c-white)',
        borderBottom: '1px solid var(--c-border)',
        marginBottom: 'var(--s-24)'
    },
    searchBox: {
        flex: 2,
        minWidth: '200px'
    },
    filterGroup: {
        flex: 1,
        minWidth: '150px'
    },
    select: {
        width: '100%',
        padding: '10px', // Input padding equivalent
        border: '1px solid var(--c-border)',
        borderRadius: '4px',
        fontSize: '1rem',
        fontFamily: 'var(--font-sans)',
        backgroundColor: 'var(--c-white)',
    }
};

export default function FilterBar({ filters, onFilterChange }) {

    const handleChange = (e) => {
        const { name, value } = e.target;
        onFilterChange({ ...filters, [name]: value });
    };

    return (
        <div style={styles.container}>
            <div style={styles.searchBox}>
                <Input
                    placeholder="Search roles or companies..."
                    value={filters.search}
                    onChange={(e) => onFilterChange({ ...filters, search: e.target.value })}
                />
            </div>

            <div style={styles.filterGroup}>
                <select name="location" style={styles.select} value={filters.location} onChange={handleChange}>
                    <option value="">All Locations</option>
                    <option value="Bangalore">Bangalore</option>
                    <option value="Pune">Pune</option>
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Chennai">Chennai</option>
                    <option value="Gurgaon">Gurgaon</option>
                    <option value="Noida">Noida</option>
                    <option value="Remote">Remote</option>
                </select>
            </div>

            <div style={styles.filterGroup}>
                <select name="mode" style={styles.select} value={filters.mode} onChange={handleChange}>
                    <option value="">All Modes</option>
                    <option value="Remote">Remote</option>
                    <option value="Hybrid">Hybrid</option>
                    <option value="Onsite">Onsite</option>
                </select>
            </div>

            <div style={styles.filterGroup}>
                <select name="experience" style={styles.select} value={filters.experience} onChange={handleChange}>
                    <option value="">All Experience</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-1">0-1 Years</option>
                    <option value="1-3">1-3 Years</option>
                    <option value="3-5">3-5 Years</option>
                </select>
            </div>

            <div style={styles.filterGroup}>
                <select name="sort" style={styles.select} value={filters.sort} onChange={handleChange}>
                    <option value="latest">Latest</option>
                    <option value="oldest">Oldest</option>
                    <option value="matchScore">Match Score</option>
                    <option value="salary">Salary</option>
                </select>
            </div>
        </div>
    );
}
