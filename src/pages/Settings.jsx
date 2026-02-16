import React, { useState, useEffect } from 'react';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const styles = {
    container: {
        maxWidth: '800px',
        margin: '0 auto',
        padding: 'var(--s-40) 0'
    },
    header: {
        marginBottom: 'var(--s-40)',
        borderBottom: '1px solid var(--c-border)',
        paddingBottom: 'var(--s-24)'
    },
    title: {
        fontFamily: 'var(--font-serif)',
        fontSize: '2.5rem',
        color: 'var(--c-text-primary)',
        marginBottom: 'var(--s-8)'
    },
    subtitle: {
        fontFamily: 'var(--font-sans)',
        color: '#666'
    },
    section: {
        marginBottom: 'var(--s-40)'
    },
    label: {
        display: 'block',
        fontFamily: 'var(--font-sans)',
        fontWeight: 600,
        marginBottom: 'var(--s-8)',
        color: 'var(--c-text-primary)'
    },
    helper: {
        fontSize: '0.875rem',
        color: '#888',
        marginBottom: 'var(--s-8)'
    },
    checkboxGroup: {
        display: 'flex',
        gap: 'var(--s-24)',
        marginTop: 'var(--s-8)'
    },
    checkboxLabel: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--s-8)',
        fontFamily: 'var(--font-sans)',
        cursor: 'pointer'
    },
    select: {
        width: '100%',
        padding: '12px',
        border: '1px solid var(--c-border)',
        borderRadius: '4px',
        fontSize: '1rem',
        fontFamily: 'var(--font-sans)',
        backgroundColor: 'var(--c-white)',
    },
    rangeContainer: {
        display: 'flex',
        alignItems: 'center',
        gap: 'var(--s-16)'
    }
};

const LOCATIONS = ['Bangalore', 'Pune', 'Hyderabad', 'Mumbai', 'Chennai', 'Gurgaon', 'Noida', 'Remote'];

export default function Settings() {
    const [formData, setFormData] = useState({
        roleKeywords: '',
        preferredLocations: [],
        preferredMode: [],
        experienceLevel: '',
        skills: '',
        minMatchScore: 40
    });

    const [saveStatus, setSaveStatus] = useState('');

    useEffect(() => {
        const savedPrefs = localStorage.getItem('jobTrackerPreferences');
        if (savedPrefs) {
            try {
                const parsed = JSON.parse(savedPrefs);
                // Sanitize arrays to ensure they are arrays
                if (!Array.isArray(parsed.preferredLocations)) parsed.preferredLocations = [];
                if (!Array.isArray(parsed.preferredMode)) parsed.preferredMode = [];

                setFormData(prev => ({ ...prev, ...parsed }));
            } catch (e) {
                console.error("Failed to parse preferences", e);
            }
        }
    }, []);

    const handleChange = (name, value) => {
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleCheckboxChange = (group, value) => {
        setFormData(prev => {
            const current = Array.isArray(prev[group]) ? prev[group] : [];
            if (current.includes(value)) {
                return { ...prev, [group]: current.filter(item => item !== value) };
            } else {
                return { ...prev, [group]: [...current, value] };
            }
        });
    };

    const handleMultiSelectLocation = (e) => {
        const options = e.target.options;
        const value = [];
        for (let i = 0, l = options.length; i < l; i++) {
            if (options[i].selected) {
                value.push(options[i].value);
            }
        }
        handleChange('preferredLocations', value);
    };

    const handleSave = () => {
        localStorage.setItem('jobTrackerPreferences', JSON.stringify(formData));
        setSaveStatus('Preferences saved successfully!');
        setTimeout(() => setSaveStatus(''), 3000);
    };

    // Safe access helpers for render
    const safeLocations = Array.isArray(formData.preferredLocations) ? formData.preferredLocations : [];
    const safeModes = Array.isArray(formData.preferredMode) ? formData.preferredMode : [];

    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <h1 style={styles.title}>Preferences</h1>
                <p style={styles.subtitle}>Configure your notification criteria to activate intelligent matching.</p>
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Role Keywords</label>
                <p style={styles.helper}>Comma-separated (e.g. React, Frontend, Senior Engineer)</p>
                <Input
                    value={formData.roleKeywords || ''}
                    onChange={(e) => handleChange('roleKeywords', e.target.value)}
                    placeholder="e.g. Senior Frontend Engineer, React Developer"
                />
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Preferred Locations (Hold Ctrl/Cmd to select multiple)</label>
                <select
                    multiple
                    style={{ ...styles.select, height: '150px' }}
                    value={safeLocations}
                    onChange={handleMultiSelectLocation}
                >
                    {LOCATIONS.map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                    ))}
                </select>
                <div style={{ marginTop: '8px', fontSize: '0.9rem' }}>
                    Selected: {safeLocations.join(', ') || 'None'}
                </div>
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Experience Level</label>
                <select
                    style={styles.select}
                    value={formData.experienceLevel || ''}
                    onChange={(e) => handleChange('experienceLevel', e.target.value)}
                >
                    <option value="">Select Level</option>
                    <option value="Fresher">Fresher</option>
                    <option value="0-1">0-1 Years</option>
                    <option value="1-3">1-3 Years</option>
                    <option value="3-5">3-5 Years</option>
                </select>
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Mode</label>
                <div style={styles.checkboxGroup}>
                    {['Remote', 'Hybrid', 'Onsite'].map(mode => (
                        <label key={mode} style={styles.checkboxLabel}>
                            <input
                                type="checkbox"
                                checked={safeModes.includes(mode)}
                                onChange={() => handleCheckboxChange('preferredMode', mode)}
                            />
                            {mode}
                        </label>
                    ))}
                </div>
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Skills</label>
                <p style={styles.helper}>Comma-separated (e.g. JavaScript, Python, AWS)</p>
                <Input
                    value={formData.skills || ''}
                    onChange={(e) => handleChange('skills', e.target.value)}
                    placeholder="e.g. JavaScript, Python, AWS"
                />
            </div>

            <div style={styles.section}>
                <label style={styles.label}>Minimum Match Score Threshold: {formData.minMatchScore}</label>
                <div style={styles.rangeContainer}>
                    <span>0</span>
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={formData.minMatchScore}
                        onChange={(e) => handleChange('minMatchScore', parseInt(e.target.value))}
                        style={{ flex: 1 }}
                    />
                    <span>100</span>
                </div>
            </div>

            <Button variant="primary" onClick={handleSave}>Save Preferences</Button>
            {saveStatus && <span style={{ marginLeft: '1rem', color: 'var(--c-success)' }}>{saveStatus}</span>}
        </div>
    );
}
