// Generate mock AI evaluations for all candidates
// Run with: node generate-evaluations.js

const fs = require('fs');

// Load candidates
const candidates = JSON.parse(fs.readFileSync('candidates.json', 'utf8'));

// Helper function for random variance
function randomVariance(base, variance) {
  return base + Math.floor(Math.random() * (variance * 2 + 1)) - variance;
}

// Mock AI evaluation based on candidate attributes
function evaluateCandidate(candidate) {
  const skills = JSON.parse(candidate.skills);
  const certifications = JSON.parse(candidate.certifications);
  
  // Crisis Management Scoring
  let crisisScore = 50;
  
  if (certifications.some(cert => cert.includes('OSHA') || cert.includes('Safety'))) {
    crisisScore += 15;
  }
  if (candidate.years_experience > 10) {
    crisisScore += 10;
  }
  if (skills.some(skill => skill.includes('Safety') || skill.includes('Quality'))) {
    crisisScore += 10;
  }
  if (candidate.current_position.includes('Manager') || candidate.current_position.includes('Supervisor')) {
    crisisScore += 5;
  }
  if (candidate.years_experience < 5) {
    crisisScore -= 10;
  }
  
  crisisScore = Math.max(30, Math.min(100, randomVariance(crisisScore, 5)));
  
  // Sustainability Scoring
  let sustainabilityScore = 55;
  
  if (certifications.some(cert => cert.includes('ISO 14001') || cert.includes('CRP') || cert.includes('CHMM'))) {
    sustainabilityScore += 20;
  }
  if (candidate.education_level === 'Master' || candidate.education_level === 'PhD') {
    sustainabilityScore += 15;
  }
  if (skills.some(skill => 
    skill.includes('Sustainability') || 
    skill.includes('Environmental') || 
    skill.includes('Circular Economy')
  )) {
    sustainabilityScore += 10;
  }
  if (candidate.years_experience > 8) {
    sustainabilityScore += 5;
  }
  if (!skills.some(skill => skill.includes('Environmental')) && certifications.length === 0) {
    sustainabilityScore -= 15;
  }
  
  sustainabilityScore = Math.max(25, Math.min(100, randomVariance(sustainabilityScore, 5)));
  
  // Team Motivation Scoring
  let motivationScore = 60;
  
  if (skills.some(skill => skill.includes('Team Leadership') || skill.includes('Leadership'))) {
    motivationScore += 15;
  }
  if (candidate.current_position.includes('Manager')) {
    motivationScore += 10;
  }
  if (certifications.some(cert => cert.includes('Six Sigma') || cert.includes('Lean'))) {
    motivationScore += 10;
  }
  if (candidate.years_experience > 12) {
    motivationScore += 10;
  }
  if (candidate.years_experience < 5 || 
      (!candidate.current_position.includes('Manager') && !candidate.current_position.includes('Supervisor'))) {
    motivationScore -= 15;
  }
  
  motivationScore = Math.max(30, Math.min(100, randomVariance(motivationScore, 5)));
  
  // Generate feedback
  const crisisFeedback = generateCrisisFeedback(candidate, crisisScore);
  const sustainabilityFeedback = generateSustainabilityFeedback(candidate, sustainabilityScore);
  const motivationFeedback = generateMotivationFeedback(candidate, motivationScore);
  
  return {
    candidate_id: candidate.id,
    crisis_management_score: crisisScore.toFixed(2),
    crisis_management_feedback: crisisFeedback,
    sustainability_score: sustainabilityScore.toFixed(2),
    sustainability_feedback: sustainabilityFeedback,
    team_motivation_score: motivationScore.toFixed(2),
    team_motivation_feedback: motivationFeedback
  };
}

function generateCrisisFeedback(candidate, score) {
  const certs = JSON.parse(candidate.certifications);
  const skills = JSON.parse(candidate.skills);
  
  if (score >= 80) {
    return `${candidate.name} demonstrates strong crisis management potential with ${candidate.years_experience} years of experience. Their ${certs.length > 0 ? 'certifications in ' + certs.slice(0, 2).join(' and ') : 'background'} and skills in ${skills.slice(0, 2).join(' and ')} indicate solid preparation for handling emergency scenarios. They would likely prioritize safety protocols and coordinate effectively across teams during critical incidents.`;
  } else if (score >= 60) {
    return `${candidate.name} shows moderate crisis management capability. With ${candidate.years_experience} years of experience as a ${candidate.current_position}, they have foundational knowledge but may need additional training in hazmat protocols and emergency response. Their ${skills.includes('Safety Management (OSHA)') ? 'safety management background' : 'operational experience'} provides a reasonable baseline for handling production disruptions.`;
  } else {
    return `${candidate.name}'s crisis management skills appear limited given their ${candidate.years_experience} years of experience. ${certs.length === 0 ? 'Lack of safety certifications' : 'Their current certifications'} and position as ${candidate.current_position} suggest they may struggle with complex emergency scenarios. Additional training in OSHA protocols, hazmat response, and crisis communication would be beneficial before handling high-stakes situations independently.`;
  }
}

function generateSustainabilityFeedback(candidate, score) {
  const certs = JSON.parse(candidate.certifications);
  const skills = JSON.parse(candidate.skills);
  
  const hasSustainabilitySkills = skills.some(s => 
    s.includes('Sustainability') || 
    s.includes('Environmental') || 
    s.includes('ISO 14001') ||
    s.includes('Circular Economy')
  );
  
  const hasEnvCerts = certs.some(c => 
    c.includes('ISO 14001') || 
    c.includes('CRP') || 
    c.includes('CHMM')
  );
  
  if (score >= 80) {
    return `${candidate.name} exhibits excellent sustainability knowledge with ${hasEnvCerts ? 'relevant certifications including ' + certs.filter(c => c.includes('ISO') || c.includes('CRP')).join(', ') : 'a ' + candidate.education_level + ' degree'}. Their demonstrated expertise in ${hasSustainabilitySkills ? skills.filter(s => s.includes('Sustainability') || s.includes('Environmental')).join(' and ') : 'environmental compliance'} positions them well to drive the facility toward zero-waste goals and improve material recovery rates significantly.`;
  } else if (score >= 60) {
    return `${candidate.name} has adequate sustainability awareness for the role. ${hasEnvCerts ? 'Their certifications provide a foundation' : 'While lacking environmental certifications'}, their ${candidate.years_experience} years in ${candidate.current_position} roles likely exposed them to regulatory compliance and waste reduction practices. Further training in circular economy principles and advanced recycling technologies would strengthen their capabilities.`;
  } else {
    return `${candidate.name}'s sustainability knowledge appears limited. ${!hasEnvCerts && !hasSustainabilitySkills ? 'Without environmental certifications or sustainability-focused skills,' : 'Despite their background,'} they may need substantial professional development to effectively manage ISO 14001 compliance, implement circular economy initiatives, or achieve ambitious material recovery targets. Consider pairing with an environmental specialist initially.`;
  }
}

function generateMotivationFeedback(candidate, score) {
  const skills = JSON.parse(candidate.skills);
  const hasLeadership = skills.some(s => s.includes('Leadership') || s.includes('Team'));
  const isManager = candidate.current_position.includes('Manager') || candidate.current_position.includes('Supervisor');
  
  if (score >= 80) {
    return `${candidate.name} demonstrates strong team motivation capabilities. ${isManager ? 'As a current ' + candidate.current_position : 'With ' + candidate.years_experience + ' years of experience'}, they show clear evidence of leadership competency ${hasLeadership ? 'particularly in ' + skills.filter(s => s.includes('Leadership') || s.includes('Team')).join(' and ') : ''}. They would likely excel at rebuilding morale, reducing turnover through employee development programs, and creating a positive safety culture across multiple shifts.`;
  } else if (score >= 60) {
    return `${candidate.name} has moderate team motivation potential. ${isManager ? 'Their management experience' : 'While not currently in a senior leadership role'}, combined with ${candidate.years_experience} years in the industry, provides a foundation for motivating frontline teams. They may need coaching on conflict resolution between shifts and implementing structured recognition programs to address the 30% turnover rate effectively.`;
  } else {
    return `${candidate.name}'s team motivation skills require development. ${!isManager && candidate.years_experience < 5 ? 'With limited supervisory experience,' : 'Despite their background,'} they may find it challenging to lead 25-30 employees across shifts, especially in a high-turnover environment. Recommend comprehensive leadership training, mentorship from experienced plant managers, and a phased approach to increasing their team management responsibilities.`;
  }
}

// Generate evaluations for all candidates
const evaluations = candidates.map(evaluateCandidate);

// Generate SQL INSERT statements
function generateEvaluationSQL(evaluations) {
  let sql = '-- AI-generated evaluations for all candidates\n';
  sql += '-- Generated on ' + new Date().toISOString() + '\n\n';
  
  evaluations.forEach(evaluation => {
    sql += `INSERT INTO evaluations (candidate_id, crisis_management_score, crisis_management_feedback, sustainability_score, sustainability_feedback, team_motivation_score, team_motivation_feedback) VALUES (\n`;
    sql += `  ${evaluation.candidate_id},\n`;
    sql += `  ${evaluation.crisis_management_score},\n`;
    sql += `  '${evaluation.crisis_management_feedback.replace(/'/g, "''")}',\n`;
    sql += `  ${evaluation.sustainability_score},\n`;
    sql += `  '${evaluation.sustainability_feedback.replace(/'/g, "''")}',\n`;
    sql += `  ${evaluation.team_motivation_score},\n`;
    sql += `  '${evaluation.team_motivation_feedback.replace(/'/g, "''")}'\n`;
    sql += `);\n\n`;
  });
  
  return sql;
}

// Write files
const jsonOutput = JSON.stringify(evaluations, null, 2);
fs.writeFileSync('evaluations.json', jsonOutput);
fs.writeFileSync('evaluations-data.sql', generateEvaluationSQL(evaluations));

console.log('✅ Generated evaluations for 40 candidates');
console.log('📄 Files created:');
console.log('   - evaluations.json');
console.log('   - evaluations-data.sql');
console.log('\n📊 Sample evaluation:');
console.log(JSON.stringify(evaluations[0], null, 2));

// Calculate statistics
const avgCrisis = evaluations.reduce((sum, e) => sum + parseFloat(e.crisis_management_score), 0) / evaluations.length;
const avgSustainability = evaluations.reduce((sum, e) => sum + parseFloat(e.sustainability_score), 0) / evaluations.length;
const avgMotivation = evaluations.reduce((sum, e) => sum + parseFloat(e.team_motivation_score), 0) / evaluations.length;

console.log('\n📈 Evaluation Statistics:');
console.log(`   Average Crisis Management Score: ${avgCrisis.toFixed(2)}`);
console.log(`   Average Sustainability Score: ${avgSustainability.toFixed(2)}`);
console.log(`   Average Team Motivation Score: ${avgMotivation.toFixed(2)}`);
