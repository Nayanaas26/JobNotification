/**
 * Calculates the match score for a job based on user preferences.
 * 
 * Rules:
 * +25 if quite roleKeyword appears in job.title (case-insensitive)
 * +15 if any roleKeyword appears in job.description
 * +15 if job.location matches preferredLocations
 * +10 if job.mode matches preferredMode
 * +10 if job.experience matches experienceLevel
 * +15 if overlap between job.skills and user.skills (any match)
 * +5 if postedDaysAgo <= 2
 * +5 if source is LinkedIn
 * 
 * Cap score at 100.
 * 
 * @param {Object} job - The job object
 * @param {Object} preferences - The user preferences object
 * @returns {number} - The calculated score (0-100)
 */
export function calculateMatchScore(job, preferences) {
    if (!preferences) return 0;

    let score = 0;

    // Parse preferences
    const roleKeywords = (preferences.roleKeywords || '').split(',').map(k => k.trim().toLowerCase()).filter(k => k);
    const userSkills = (preferences.skills || '').split(',').map(s => s.trim().toLowerCase()).filter(s => s);
    const preferredLocations = Array.isArray(preferences.preferredLocations) ? preferences.preferredLocations : [];
    const preferredModes = Array.isArray(preferences.preferredMode) ? preferences.preferredMode : [];

    const jobTitle = job.title.toLowerCase();
    const jobDesc = job.description.toLowerCase();

    // 1. Role Keywords in Title (+25)
    const titleMatch = roleKeywords.some(keyword => jobTitle.includes(keyword));
    if (titleMatch) score += 25;

    // 2. Role Keywords in Description (+15)
    // Avoid double counting if title matched? partial instructions say "any". 
    // Usually these are additive unless specified. I will treat them as additive distinct checks.
    const descMatch = roleKeywords.some(keyword => jobDesc.includes(keyword));
    if (descMatch) score += 15;

    // 3. Location Match (+15)
    // Check if job.location is in the preferred locations list
    // Partial matches might be nice, but instructions imply "matches".
    // We'll do a check if the job location includes any of the preferred strings (e.g. "Bangalore" matches "Bangalore, India")
    const locationMatch = preferredLocations.some(loc => job.location.toLowerCase().includes(loc.toLowerCase()));
    if (locationMatch) score += 15;

    // 4. Mode Match (+10)
    // Exact match usually expected for mode (Remote/Hybrid/Onsite)
    if (preferredModes.includes(job.mode)) score += 10;

    // 5. Experience Match (+10)
    if (preferences.experienceLevel && job.experience === preferences.experienceLevel) score += 10;

    // 6. Skills Overlap (+15)
    const jobSkillsLower = job.skills.map(s => s.toLowerCase());
    const skillMatch = userSkills.some(skill => jobSkillsLower.includes(skill));
    if (skillMatch) score += 15;

    // 7. Recency (+5)
    if (job.postedDaysAgo <= 2) score += 5;

    // 8. Source (+5)
    if (job.source === 'LinkedIn') score += 5;

    // Cap at 100
    return Math.min(score, 100);
}

/**
 * Returns color for the score badge
 */
export function getScoreColor(score) {
    if (score >= 80) return 'success'; // Green
    if (score >= 60) return 'warning'; // Amber
    if (score >= 40) return 'neutral'; // Neutral/Blueish
    return 'error'; // Grey/Reddish (Badge 'error' is usually red, we might want a custom style or 'neutral' for low)
    // Re-reading request: "<40: subtle grey". Badge component might need 'default' or we use custom style.
    // I will map 'error' to grey in Badge if possible, otherwise I'll stick to 'neutral' for <40 or handle in component.
}
