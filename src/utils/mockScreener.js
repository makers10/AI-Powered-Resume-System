// Simulates resume screening logic (replace with real AI/backend call)
const SKILL_POOL = [
  'React', 'Node.js', 'Python', 'TypeScript', 'JavaScript', 'SQL', 'AWS',
  'Docker', 'Git', 'REST APIs', 'GraphQL', 'MongoDB', 'PostgreSQL',
  'Machine Learning', 'Data Analysis', 'Communication', 'Leadership',
  'Agile', 'Scrum', 'CI/CD', 'Java', 'C++', 'Figma', 'CSS', 'HTML',
]

function extractKeywords(text) {
  return SKILL_POOL.filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase())
  )
}

export function screenResume(resumeFileName, jobDescription) {
  // Simulate extracted resume skills (random subset for demo)
  const resumeSkills = SKILL_POOL.filter(() => Math.random() > 0.55)
  const requiredSkills = extractKeywords(jobDescription)

  // If no skills found in JD, pick random required skills
  const required = requiredSkills.length > 0
    ? requiredSkills
    : SKILL_POOL.filter(() => Math.random() > 0.6)

  const matched = required.filter((s) => resumeSkills.includes(s))
  const missing = required.filter((s) => !resumeSkills.includes(s))
  const score = required.length > 0 ? Math.round((matched.length / required.length) * 100) : 0

  const suggestions = []
  if (missing.includes('Docker')) suggestions.push('Consider getting Docker certified to stand out.')
  if (missing.includes('AWS')) suggestions.push('AWS Cloud Practitioner certification would strengthen your profile.')
  if (score < 50) suggestions.push('Focus on the missing skills — even a small project can demonstrate them.')
  if (score >= 75) suggestions.push('Strong match! Tailor your summary to highlight these skills upfront.')

  return { score, matched, missing, suggestions }
}

export const MOCK_CANDIDATES = [
  { id: 1, name: 'Alex Johnson', email: 'alex@example.com', role: 'Frontend Developer', score: 88, matched: ['React', 'TypeScript', 'CSS'], missing: ['GraphQL'] },
  { id: 2, name: 'Priya Sharma', email: 'priya@example.com', role: 'Data Analyst', score: 72, matched: ['Python', 'SQL', 'Data Analysis'], missing: ['Machine Learning', 'AWS'] },
  { id: 3, name: 'Carlos Mendez', email: 'carlos@example.com', role: 'Backend Engineer', score: 45, matched: ['Node.js', 'MongoDB'], missing: ['Docker', 'CI/CD', 'PostgreSQL'] },
  { id: 4, name: 'Sara Lee', email: 'sara@example.com', role: 'Full Stack Developer', score: 91, matched: ['React', 'Node.js', 'TypeScript', 'REST APIs', 'Git'], missing: [] },
  { id: 5, name: 'James Okafor', email: 'james@example.com', role: 'DevOps Engineer', score: 60, matched: ['Docker', 'AWS', 'CI/CD'], missing: ['Kubernetes', 'Terraform'] },
]
