// Generate realistic candidate data for recycling production line manager positions
// Run with: node generate-candidates.js

const { faker } = require('@faker-js/faker');
const fs = require('fs');

// Skills relevant to recycling production management
const relevantSkills = [
  'Lean Manufacturing',
  'Six Sigma',
  'Waste Management',
  'Quality Control',
  'Safety Management (OSHA)',
  'Environmental Compliance',
  'Process Optimization',
  'Team Leadership',
  'Budget Management',
  'Supply Chain Management',
  'Equipment Maintenance',
  'ISO 14001',
  'Recycling Operations',
  'Production Planning',
  'Inventory Management',
  'Data Analysis',
  'Continuous Improvement',
  'Root Cause Analysis',
  'Project Management',
  'Regulatory Compliance',
  'Sustainability Planning',
  'Material Recovery',
  'Sorting Technology',
  'Contamination Control',
  'Circular Economy Principles'
];

const certifications = [
  'Certified Recycling Professional (CRP)',
  'Certified Hazardous Materials Manager (CHMM)',
  'Lean Six Sigma Green Belt',
  'Lean Six Sigma Black Belt',
  'OSHA 30-Hour General Industry',
  'Project Management Professional (PMP)',
  'ISO 14001 Lead Auditor',
  'Certified Safety Professional (CSP)',
  'Solid Waste Association of North America (SWANA)',
  'Certified Manufacturing Engineer (CMfgE)',
  'Certified Production Technician (CPT)'
];

const currentPositions = [
  'Production Supervisor',
  'Operations Manager',
  'Plant Manager',
  'Recycling Facility Manager',
  'Manufacturing Manager',
  'Shift Supervisor',
  'Quality Manager',
  'Environmental Coordinator',
  'Waste Operations Manager',
  'Process Engineer',
  'Senior Production Lead'
];

function generateCandidate(id) {
  const yearsExperience = faker.number.int({ min: 2, max: 25 });
  const educationLevels = ['High School', 'Associate', 'Bachelor', 'Master', 'PhD'];
  const educationLevel = educationLevels[faker.number.int({ min: 0, max: 4 })];
  
  // More experienced candidates tend to have higher education
  const adjustedEducation = yearsExperience > 10 && educationLevel === 'High School' 
    ? 'Bachelor' 
    : educationLevel;
  
  // Generate 4-8 relevant skills
  const skillCount = faker.number.int({ min: 4, max: 8 });
  const candidateSkills = faker.helpers.arrayElements(relevantSkills, skillCount);
  
  // Generate 1-4 certifications (more for experienced candidates)
  const certCount = yearsExperience > 7 
    ? faker.number.int({ min: 2, max: 4 })
    : faker.number.int({ min: 0, max: 2 });
  const candidateCerts = faker.helpers.arrayElements(certifications, certCount);
  
  // Salary expectations based on experience
  const baseSalary = 55000;
  const salaryExpectation = baseSalary + (yearsExperience * 2500) + faker.number.int({ min: -5000, max: 10000 });
  
  return {
    id,
    name: faker.person.fullName(),
    email: faker.internet.email().toLowerCase(),
    phone: faker.phone.number('(###) ###-####'),
    years_experience: yearsExperience,
    education_level: adjustedEducation,
    current_position: faker.helpers.arrayElement(currentPositions),
    certifications: JSON.stringify(candidateCerts),
    skills: JSON.stringify(candidateSkills),
    location: `${faker.location.city()}, ${faker.location.state({ abbreviated: true })}`,
    availability_date: faker.date.between({ 
      from: new Date(), 
      to: new Date(Date.now() + 90 * 24 * 60 * 60 * 1000) 
    }).toISOString().split('T')[0],
    salary_expectation: Math.round(salaryExpectation / 1000) * 1000 // Round to nearest 1000
  };
}

// Generate 40 candidates
const candidates = [];
for (let i = 1; i <= 40; i++) {
  candidates.push(generateCandidate(i));
}

// Generate SQL INSERT statements
function generateSQL(candidates) {
  let sql = '-- Sample candidate data (40 candidates)\n';
  sql += '-- Insert into candidates table\n\n';
  
  candidates.forEach(candidate => {
    sql += `INSERT INTO candidates (name, email, phone, years_experience, education_level, current_position, certifications, skills, location, availability_date, salary_expectation)\n`;
    sql += `VALUES (\n`;
    sql += `  '${candidate.name.replace(/'/g, "''")}',\n`;
    sql += `  '${candidate.email}',\n`;
    sql += `  '${candidate.phone}',\n`;
    sql += `  ${candidate.years_experience},\n`;
    sql += `  '${candidate.education_level}',\n`;
    sql += `  '${candidate.current_position}',\n`;
    sql += `  '${candidate.certifications.replace(/'/g, "''")}',\n`;
    sql += `  '${candidate.skills.replace(/'/g, "''")}',\n`;
    sql += `  '${candidate.location}',\n`;
    sql += `  '${candidate.availability_date}',\n`;
    sql += `  ${candidate.salary_expectation}\n`;
    sql += `);\n\n`;
  });
  
  return sql;
}

// Generate JSON for the dashboard
const jsonOutput = JSON.stringify(candidates, null, 2);

// Write files
fs.writeFileSync('candidates.json', jsonOutput);
fs.writeFileSync('sample-data.sql', generateSQL(candidates));

console.log('✅ Generated 40 candidate profiles');
console.log('📄 Files created:');
console.log('   - candidates.json (JSON format)');
console.log('   - sample-data.sql (SQL INSERT statements)');
console.log('\n📊 Sample candidate:');
console.log(JSON.stringify(candidates[0], null, 2));
