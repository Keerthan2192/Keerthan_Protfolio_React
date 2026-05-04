// Test the experience calculation
const { calculateExperience, getExperienceStats } = require('./lib/experience.ts');

// Test with the start date September 9, 2024
const startDate = "2024-09-09";
const experience = calculateExperience(startDate);
const stats = getExperienceStats(startDate);

console.log("Start Date:", startDate);
console.log("Calculated Experience:", experience);
console.log("Stats Object:", stats);

// Current date for reference
console.log("Current Date:", new Date().toLocaleDateString());
