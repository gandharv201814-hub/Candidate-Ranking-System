// Standalone candidate generator (no external dependencies)
// Run with: node generate-candidates-standalone.js

const fs = require('fs');

// Utility functions to replace Faker.js
function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function randomElement(array) {
  return array[randomInt(0, array.length - 1)];
}

function randomElements(array, count) {
  const shuffled = [...array].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

function randomDate(start, end) {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toISOString().split('T')[0];
}

// Data pools
const firstNames = [
  'James', 'Mary', 'John', 'Patricia', 'Robert', 'Jennifer', 'Michael', 'Linda',
  'William', 'Barbara', 'David', 'Elizabeth', 'Richard', 'Susan', 'Joseph', 'Jessica',
  'Thomas', 'Sarah', 'Charles', 'Karen', 'Christopher', 'Nancy', 'Daniel', 'Lisa',
  'Matthew', 'Betty', 'Anthony', 'Margaret', 'Mark', 'Sandra', 'Donald', 'Ashley',
  'Steven', 'Kimberly', 'Paul', 'Emily', 'Andrew', 'Donna', 'Joshua', 'Michelle'
];

const lastNames = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis',
  'Rodriguez', 'Martinez', 'Hernandez', 'Lopez', 'Gonzalez', 'Wilson', 'Anderson',
  'Thomas', 'Taylor', 'Moore', 'Jackson', 'Martin', 'Lee', 'Perez', 'Thompson',
  'White', 'Harris', 'Sanchez', 'Clark', 'Ramirez', 'Lewis', 'Robinson', 'Walker',
  'Young', 'Allen', 'King', 'Wright', 'Scott', 'Torres', 'Nguyen', 'Hill', 'Flores'
];

const cities = [
  'Los Angeles', 'Chicago', 'Houston', 'Phoenix', 'Philadelphia', 'San Antonio',
  'San Diego', 'Dallas', 'San Jose', 'Austin', 'Jacksonville', 'Fort Worth',
  'Columbus', 'Charlotte', 'San Francisco', 'Indianapolis', 'Seattle', 'Denver',
  'Boston', 'Nashville', 'Detroit', 'Portland', 'Memphis', 'Oklahoma City',
  'Las Vegas', 'Louisville', 'Baltimore', 'Milwaukee', 'Albuquerque', 'Tucson'
];

const states = [
  'CA', 'TX', 'FL', 'NY', 'PA', 'IL', 'OH', 'GA', 'NC', 'MI', 'NJ', 'VA', 'WA',
  'AZ', 'MA', 'TN', 'IN', 'MO', 'MD', 'WI', 'CO', 'MN', 'SC', 'AL', 'LA', 'KY',
  'OR', 'OK', 'CT', 'UT', 'IA', 'NV', 'AR', 'MS', 'KS', 'NM', 'NE', 'ID', 'HI'
];

const relevantSkills = [
  'Lean Manufacturing', 'Six Sigma', 'Waste Management', 'Quality Control',
  'Safety Management (OSHA)', 'Environmental Compliance', 'Process Optimization',
  'Team Leadership', 'Budget Management', 'Supply Chain Management',
  'Equipment Maintenance', 'ISO 14001', 'Recycling Operations', 'Production Planning',
  'Inventory Management', 'Data Analysis', 'Continuous Improvement',
  'Root Cause Analysis', 'Project Management', 'Regulatory Compliance',
  'Sustainability Planning', 'Material Recovery', 'Sorting Technology',
  'Contamination Control', 'Circular Economy Principles'
];

const certifications = [
  'Certified Recycling Professional (CRP)', 'Certified Hazardous Materials Manager (CHMM)',
  'Lean Six Sigma Green Belt', 'Lean Six Sigma Black Belt', 'OSHA 30-Hour General Industry',
  'Project Management Professional (PMP)', 'ISO 14001 Lead Auditor',
  'Certified Safety Professional (CSP)', 'Solid Waste Association of North America (SWANA)',
  'Certified Manufacturing Engineer (CMfgE)', 'Certified Production Technician (CPT)'
];

const currentPositions = [
  'Production Supervisor', 'Operations Manager', 'Plant Manager',
  'Recycling Facility Manager', 'Manufacturing Manager', 'Shift Supervisor',
  'Quality Manager', 'Environmental Coordinator', 'Waste Operations Manager',
  'Process Engineer', 'Senior Production Lead'
];

const educationLevels = ['High School', 'Associate', 'Bachelor', 'Master', 'PhD'];

function generateEmail(firstName, lastName) {
  const domains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com'];
  const cleanFirst = firstName.toLowerCase().replace(/[^a-z]/g, '');
  const cleanLast = lastName.toLowerCase().replace(/[^a-z]/g, '');
  const patterns = [
    `${cleanFirst}.${cleanLast}`,
    `${cleanFirst}${cleanLast}`,
    `${cleanFirst}${cleanLast[0]}`,
    `${cleanFirst[0]}${cleanLast}`
  ];
  return `${randomElement(patterns)}${randomInt(1, 999)}@${randomElement(domains)}`;
}

function generatePhone() {
  return `(${randomInt(200, 999)}) ${randomInt(200, 999)}-${randomInt(1000, 9999)}`;
}

function generateCandidate(id) {
  const firstName = randomElement(firstNames);
  const lastName = randomElement(lastNames);
  const name = `${firstName} ${lastName}`;
  const yearsExperience = randomInt(2, 25);
  
  let educationLevel = randomElement(educationLevels);
  if (yearsExperience > 10 && educationLevel === 'High School') {
    educationLevel = 'Bachelor';
  }
  
  const skillCount = randomInt(4, 8);
  const candidateSkills = randomElements(relevantSkills, skillCount);
  
  const certCount = yearsExperience > 7 ? randomInt(2, 4) : randomInt(0, 2);
  const candidateCerts = randomElements(certifications, certCount);
  
  const baseSalary = 55000;
  const salaryExpectation = Math.round((baseSalary + (yearsExperience * 2500) + randomInt(-5000, 10000)) / 1000) * 1000;
  
  const now = new Date();
  const futureDate = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000);
  
  return {
    id,
    name,
    email: generateEmail(firstName, lastName),
    phone: generatePhone(),
    years_experience: yearsExperience,
    education_level: educationLevel,
    current_position: randomElement(currentPositions),
    certifications: JSON.stringify(candidateCerts),
    skills: JSON.stringify(candidateSkills),
    location: `${randomElement(cities)}, ${randomElement(states)}`,
    availability_date: randomDate(now, futureDate),
    salary_expectation: salaryExpectation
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
  sql += '-- Generated on ' + new Date().toISOString() + '\n\n';
  
  candidates.forEach(candidate => {
    sql += `INSERT INTO candidates (name, email, phone, years_experience, education_level, current_position, certifications, skills, location, availability_date, salary_expectation) VALUES (\n`;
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

// Write files
const jsonOutput = JSON.stringify(candidates, null, 2);
fs.writeFileSync('candidates.json', jsonOutput);
fs.writeFileSync('sample-data.sql', generateSQL(candidates));

console.log('✅ Generated 40 candidate profiles');
console.log('📄 Files created:');
console.log('   - candidates.json');
console.log('   - sample-data.sql');
console.log('\n📊 Sample candidates:');
console.log(JSON.stringify(candidates.slice(0, 3), null, 2));
