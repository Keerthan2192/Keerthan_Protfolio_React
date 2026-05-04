/**
 * Calculate years of experience from a start date
 * @param startDate - The start date (YYYY-MM-DD format or Date object)
 * @returns Formatted experience string (e.g., "1.8 years")
 */
export function calculateExperience(startDate: string | Date): string {
  const start = typeof startDate === 'string' ? new Date(startDate) : startDate;
  const now = new Date();
  
  // Calculate the difference in months
  const monthsDiff = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  
  // Convert to years with decimal (1 year = 12 months)
  const yearsWithDecimal = monthsDiff / 12;
  
  // Format to 1 decimal place
  const formattedYears = yearsWithDecimal.toFixed(1);
  
  return `${formattedYears}`;
}

/**
 * Get experience stats for the homepage
 * @param startDate - The start date of professional experience
 * @returns Experience value for display
 */
export function getExperienceStats(startDate: string | Date): { value: string; label: string } {
  const experience = calculateExperience(startDate);
  return {
    value: experience,
    label: "Years of hands-on product work"
  };
}
