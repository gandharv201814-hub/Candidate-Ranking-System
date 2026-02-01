# Recycling Production Line Manager - Candidate Ranking System

A complete candidate evaluation and ranking system for hiring recycling production line managers, featuring AI-powered assessments, MySQL database, and an interactive React dashboard.

## 🎯 System Overview

This system evaluates and ranks candidates across three critical competencies:
- **Crisis Management** - Emergency response and safety protocols
- **Sustainability Knowledge** - Environmental compliance and circular economy
- **Team Motivation** - Leadership and employee development

## 📁 Project Structure

```
recycling-ranking-system/
├── database/
│   ├── schema.sql                    # MySQL database schema
│   ├── sample-data.sql               # 40 candidate profiles
│   └── evaluations-data.sql          # AI-generated evaluations
├── dashboard/
│   ├── src/
│   │   ├── App.jsx                   # Main React dashboard
│   │   ├── main.jsx                  # React entry point
│   │   ├── candidates.json           # Candidate data
│   │   └── evaluations.json          # Evaluation data
│   ├── package.json
│   ├── vite.config.js
│   └── index.html
├── generate-candidates-standalone.js  # Candidate data generator
├── generate-evaluations.js           # Mock AI evaluation generator
├── ai-prompts.md                     # AI evaluation prompts
└── README.md                         # This file
```

## 🗄️ Database Schema

### Tables

**candidates**
- Stores candidate profile information (name, experience, education, skills, certifications)
- 40 realistic profiles with varying qualifications

**evaluations**
- AI-generated scores for each competency (0-100 scale)
- Detailed feedback for crisis management, sustainability, and team motivation
- Auto-calculated overall score

**rankings**
- Auto-updated rankings based on evaluation scores
- Tier system (S, A, B, C, D)
- Percentile calculations
- Triggers automatically recalculate ranks when evaluations change

### Key Features

- **Automatic Ranking Updates**: Database triggers recalculate rankings whenever evaluations are inserted/updated
- **Tier Classification**: 
  - S Tier: 90-100 (Elite)
  - A Tier: 80-89 (Excellent)
  - B Tier: 70-79 (Good)
  - C Tier: 60-69 (Adequate)
  - D Tier: <60 (Needs Development)
- **Views & Stored Procedures**: Simplified data access for dashboard

## 🤖 AI Evaluation System

### Evaluation Criteria

Each candidate is scored on three dimensions:

#### 1. Crisis Management (0-100)
- Immediate safety response
- Problem-solving speed
- Communication & coordination
- Recovery planning

**Scoring Factors:**
- Safety certifications (OSHA, CHMM)
- Years of experience
- Management experience
- Safety/quality skills

#### 2. Sustainability Knowledge (0-100)
- Regulatory & standards knowledge (ISO 14001)
- Circular economy understanding
- Process optimization
- Strategic sustainability planning

**Scoring Factors:**
- Environmental certifications (ISO 14001, CRP)
- Education level (Master/PhD boost)
- Sustainability-related skills
- Years of experience

#### 3. Team Motivation (0-100)
- Leadership experience
- Employee development focus
- Communication & recognition
- Conflict resolution & culture building

**Scoring Factors:**
- Leadership skills
- Management position
- Lean/Six Sigma certifications
- Years of experience

### AI Prompts

Three detailed prompts in `ai-prompts.md`:
1. **Crisis Scenario Prompt** - Tests emergency response thinking
2. **Sustainability Assessment** - Evaluates environmental knowledge
3. **Team Leadership Prompt** - Assesses motivation capabilities

Each prompt includes:
- Realistic scenario
- Scoring rubric
- Output format (JSON)
- Contextual evaluation based on candidate background

### Mock AI Implementation

The `generate-evaluations.js` script creates realistic mock evaluations:
- Scores based on candidate qualifications
- Contextual feedback tailored to each candidate
- Variance for realism (±5 points)
- 40 complete evaluations with detailed feedback

## 📊 React Dashboard (Mantine UI)

### Features

**Leaderboard Tab**
- Top 10 candidates ranked by overall score
- Performance bars for each competency
- Tier badges and rank icons (🏆 for #1, 🥈 for #2, 🥉 for #3)
- Detailed cards for top 3 candidates

**Skills Heatmap Tab**
- Color-coded performance visualization
- Compare candidates across all competencies
- Green (90+), Blue (80-89), Yellow (70-79), Orange (60-69), Red (<60)

**All Candidates Tab**
- Complete candidate directory
- Search by name/email
- Filter by tier
- Detailed candidate cards with:
  - Contact information
  - Skills & certifications
  - Ring progress charts
  - Performance breakdowns

### Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool & dev server
- **Mantine UI 7** - Component library
- **Tabler Icons** - Icon system

## 🚀 Quick Start

### 1. Database Setup

```bash
# Create MySQL database
mysql -u root -p

CREATE DATABASE recycling_hiring;
USE recycling_hiring;

# Import schema
SOURCE database/schema.sql;

# Import sample data (40 candidates)
SOURCE database/sample-data.sql;

# Import AI evaluations
SOURCE database/evaluations-data.sql;

# Verify data
SELECT * FROM candidate_rankings_view LIMIT 10;
CALL get_top_candidates(10);
```

### 2. Generate Data (Optional)

If you want to regenerate candidates or evaluations:

```bash
# Generate new candidates
node generate-candidates-standalone.js
# Creates: candidates.json, sample-data.sql

# Generate evaluations
node generate-evaluations.js
# Creates: evaluations.json, evaluations-data.sql
```

### 3. Dashboard Setup

```bash
cd dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Dashboard will open at `http://localhost:3000`

## 📝 Usage Examples

### Database Queries

```sql
-- Get top 5 candidates
CALL get_top_candidates(5);

-- Find all S-tier candidates
SELECT * FROM candidate_rankings_view WHERE tier = 'S';

-- Candidates strong in sustainability
SELECT name, sustainability_score, sustainability_feedback
FROM candidate_rankings_view
WHERE sustainability_score >= 85
ORDER BY sustainability_score DESC;

-- Crisis management leaders
SELECT name, crisis_management_score, years_experience, certifications
FROM candidate_rankings_view
WHERE crisis_management_score >= 80
ORDER BY crisis_management_score DESC;
```

### Integrating Real AI API

Replace mock evaluations in `generate-evaluations.js` with actual API calls:

```javascript
// Example: Claude API integration
async function evaluateWithClaude(candidate, prompt) {
  const response = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-api-key': process.env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01'
    },
    body: JSON.stringify({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1000,
      messages: [{
        role: 'user',
        content: prompt
          .replace('{candidate_name}', candidate.name)
          .replace('{years_experience}', candidate.years_experience)
          .replace('{skills}', candidate.skills)
          // ... replace other placeholders
      }]
    })
  });
  
  const data = await response.json();
  return JSON.parse(data.content[0].text);
}
```

## 🎨 Dashboard Customization

### Change Tier Colors

Edit `getTierColor()` in `App.jsx`:

```javascript
const getTierColor = (tier) => {
  const colors = {
    S: 'gold',      // Change to 'violet', 'indigo', etc.
    A: 'green',
    B: 'blue',
    C: 'orange',
    D: 'red',
  };
  return colors[tier] || 'gray';
};
```

### Add New Competencies

1. Update database schema (add column to `evaluations`)
2. Modify trigger to include new score in overall calculation
3. Add new evaluation prompt in `ai-prompts.md`
4. Update dashboard UI to display new metric

## 📈 Sample Data Statistics

**40 Candidates Generated:**
- Experience Range: 2-25 years
- Education: High School to PhD
- Average Crisis Management Score: 68.20
- Average Sustainability Score: 75.63
- Average Team Motivation Score: 72.80

**Top Tier Distribution:**
- S Tier (90+): ~8-12 candidates
- A Tier (80-89): ~10-15 candidates
- B Tier (70-79): ~8-12 candidates
- C Tier (60-69): ~5-8 candidates
- D Tier (<60): ~2-5 candidates

## 🔧 Troubleshooting

**Database triggers not working?**
- Check MySQL version (8.0+ recommended)
- Verify DELIMITER is properly reset
- Check trigger syntax with `SHOW TRIGGERS;`

**Dashboard not loading data?**
- Verify `candidates.json` and `evaluations.json` are in `dashboard/src/`
- Check browser console for errors
- Ensure all dependencies installed (`npm install`)

**Scores seem unrealistic?**
- Mock evaluations use heuristics based on qualifications
- Adjust scoring logic in `generate-evaluations.js`
- For production, use real AI API

## 🚀 Production Deployment

### Database
- Use connection pooling for MySQL
- Set up regular backups
- Index optimization for large datasets

### Dashboard
```bash
npm run build
# Deploy 'dist' folder to:
# - Vercel
# - Netlify
# - AWS S3 + CloudFront
# - Your web server
```

### API Integration
- Implement REST API (Node.js/Express, FastAPI)
- Add authentication (JWT)
- Rate limiting for AI API calls
- Caching for evaluations

## 📄 License

MIT License - Free to use and modify

## 🤝 Contributing

This is a demonstration system. For production use:
1. Implement proper authentication
2. Add data validation
3. Set up API endpoints
4. Add unit tests
5. Implement error handling
6. Add logging and monitoring

## 📧 Contact

For questions or improvements, please open an issue or submit a pull request.

---

**Built with:** MySQL, React, Vite, Mantine UI, Node.js
**Purpose:** Streamline hiring for recycling production management roles
**Status:** Demo/Prototype - Customize for production use
