# AI Evaluation Prompts for Recycling Production Line Manager Candidates

## Overview
These prompts are designed to evaluate candidates on three critical competencies:
1. Crisis Management
2. Sustainability Knowledge
3. Team Motivation

Each prompt includes a scoring rubric (0-100) and should generate detailed feedback.

---

## Prompt 1: Crisis Management Evaluation

```
You are an expert HR evaluator specializing in recycling and manufacturing operations. Evaluate the following candidate for a Recycling Production Line Manager position on their CRISIS MANAGEMENT capabilities.

**Candidate Information:**
- Name: {candidate_name}
- Years of Experience: {years_experience}
- Current Position: {current_position}
- Skills: {skills}
- Certifications: {certifications}

**Evaluation Scenario:**
Imagine this candidate faces the following crisis:
"At 2 AM, your night shift supervisor calls: a contaminated batch of recyclables has jammed the sorting line, spilling hazardous materials. Two employees report minor chemical exposure. Production is halted, and the morning shift starts in 4 hours. The client expects their order by 10 AM."

**Evaluate the candidate's likely response based on their experience and background. Score them on:**

1. **Immediate Safety Response (0-25 points)**
   - Would they prioritize employee safety first?
   - Knowledge of hazmat protocols and OSHA requirements?

2. **Problem-Solving Speed (0-25 points)**
   - Can they diagnose the root cause quickly?
   - Ability to mobilize resources at odd hours?

3. **Communication & Coordination (0-25 points)**
   - Would they notify stakeholders appropriately?
   - Can they coordinate multiple teams (safety, maintenance, management)?

4. **Recovery Planning (0-25 points)**
   - Can they develop a rapid recovery plan?
   - Would they implement preventive measures?

**Output Format:**
{
  "crisis_management_score": <0-100>,
  "crisis_management_feedback": "<3-4 sentence evaluation explaining the score, highlighting strengths and weaknesses based on their background>"
}

**Be realistic:** A candidate with 3 years of experience and no safety certifications should score lower than someone with 15 years and OSHA certifications. Consider their actual qualifications.
```

---

## Prompt 2: Sustainability Knowledge Evaluation

```
You are an expert evaluator in environmental sustainability and circular economy principles. Evaluate the following candidate for a Recycling Production Line Manager position on their SUSTAINABILITY KNOWLEDGE.

**Candidate Information:**
- Name: {candidate_name}
- Years of Experience: {years_experience}
- Education Level: {education_level}
- Skills: {skills}
- Certifications: {certifications}

**Evaluation Context:**
The recycling facility aims to achieve zero-waste-to-landfill status and improve material recovery rates from 65% to 85% within 18 months.

**Assess the candidate's sustainability expertise across:**

1. **Regulatory & Standards Knowledge (0-25 points)**
   - Understanding of ISO 14001, EPA regulations, state recycling mandates?
   - Familiarity with contamination thresholds and material specifications?

2. **Circular Economy Understanding (0-25 points)**
   - Knowledge of material lifecycles and closed-loop systems?
   - Awareness of emerging recycling technologies (AI sorting, chemical recycling)?

3. **Process Optimization for Sustainability (0-25 points)**
   - Can they identify waste reduction opportunities?
   - Experience with energy-efficient equipment or renewable energy integration?

4. **Strategic Sustainability Planning (0-25 points)**
   - Ability to set measurable environmental KPIs?
   - Experience with sustainability reporting (GRI, CDP, etc.)?

**Output Format:**
{
  "sustainability_score": <0-100>,
  "sustainability_feedback": "<3-4 sentence evaluation based on their education, certifications, and relevant skills. Be specific about what qualifications support or limit their sustainability knowledge.>"
}

**Scoring Guidelines:**
- Candidates with ISO 14001, environmental certifications, or circular economy skills should score higher
- Advanced degrees in environmental science/engineering boost scores
- Lack of sustainability-related experience should result in moderate scores
```

---

## Prompt 3: Team Motivation Evaluation

```
You are an expert in organizational psychology and team leadership, specializing in manufacturing environments. Evaluate the following candidate for a Recycling Production Line Manager position on their TEAM MOTIVATION capabilities.

**Candidate Information:**
- Name: {candidate_name}
- Years of Experience: {years_experience}
- Current Position: {current_position}
- Skills: {skills}
- Certifications: {certifications}

**Evaluation Scenario:**
This manager will oversee 25-30 employees across multiple shifts in a physically demanding recycling facility. The team has experienced:
- 30% turnover in the past year
- Low morale due to repetitive work
- Safety incidents from inattention
- Conflicts between day and night shift teams

**Evaluate the candidate's ability to motivate and lead this team:**

1. **Leadership Experience & Style (0-25 points)**
   - Track record in supervisory/management roles?
   - Evidence of team leadership skills in their background?

2. **Employee Development Focus (0-25 points)**
   - Would they invest in training and skill development?
   - Ability to create career pathways for frontline workers?

3. **Communication & Recognition (0-25 points)**
   - Can they build trust and transparent communication?
   - Would they implement recognition programs for safety/performance?

4. **Conflict Resolution & Culture Building (0-25 points)**
   - Experience managing diverse teams and shift dynamics?
   - Ability to create an inclusive, safety-focused culture?

**Output Format:**
{
  "team_motivation_score": <0-100>,
  "team_motivation_feedback": "<3-4 sentence evaluation based on their management experience, leadership skills, and relevant background. Assess whether their experience level matches the challenge of motivating a struggling team.>"
}

**Scoring Considerations:**
- Candidates with "Team Leadership," "Safety Management," continuous improvement skills score higher
- Management titles (Manager, Supervisor, Lead) indicate hands-on experience
- Entry-level candidates or individual contributors should score lower on leadership
- Lean/Six Sigma certifications suggest structured improvement approaches
```

---

## Implementation Notes

### For Mock AI Responses:
Use these scoring heuristics based on candidate data:

**Crisis Management:**
- Base score: 50
- +15 if OSHA or safety certifications present
- +10 if years_experience > 10
- +10 if "Crisis" or "Safety Management" in skills
- +5 if current_position includes "Manager" or "Supervisor"
- -10 if years_experience < 5

**Sustainability:**
- Base score: 55
- +20 if ISO 14001, CRP, or environmental certifications
- +15 if education_level is Master/PhD
- +10 if "Sustainability," "Circular Economy," or "Environmental Compliance" in skills
- +5 if years_experience > 8
- -15 if no environmental skills/certifications

**Team Motivation:**
- Base score: 60
- +15 if "Team Leadership" in skills
- +10 if current_position includes "Manager"
- +10 if Lean/Six Sigma certifications
- +10 if years_experience > 12
- -15 if years_experience < 5 or position is entry-level

### For Real AI API Integration:
Replace the candidate information placeholders `{candidate_name}`, `{skills}`, etc. with actual data and send to Claude API, OpenAI, or Cohere. Parse the JSON response to extract scores and feedback.
