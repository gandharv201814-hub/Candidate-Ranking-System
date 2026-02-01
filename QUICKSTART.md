# Quick Start Guide - Recycling Manager Ranking System

## 🚀 Get Started in 5 Minutes

### Option 1: Automated Setup (Recommended)
```bash
chmod +x setup.sh
./setup.sh
```

The script will:
1. ✅ Generate 40 candidate profiles
2. ✅ Create AI evaluations
3. ✅ Set up MySQL database (optional)
4. ✅ Install dashboard dependencies (optional)

### Option 2: Manual Setup

#### Generate Data
```bash
# Generate candidates
node generate-candidates-standalone.js

# Generate evaluations  
node generate-evaluations.js
```

#### Set Up Database
```bash
mysql -u root -p

# In MySQL:
CREATE DATABASE recycling_hiring;
USE recycling_hiring;
SOURCE database/schema.sql;
SOURCE sample-data.sql;
SOURCE evaluations-data.sql;
```

#### Start Dashboard
```bash
cd dashboard
npm install
npm run dev
```

## 📊 What You Get

### 1. Database (MySQL)
- **40 realistic candidates** with varying qualifications
- **3 evaluation scores** per candidate (crisis, sustainability, motivation)
- **Automatic ranking system** with tiers S, A, B, C, D
- **Views and stored procedures** for easy querying

### 2. AI Evaluation System
- **3 detailed prompts** for evaluating candidates
- **Mock AI responses** based on qualifications
- **Scoring rubrics** (0-100 for each competency)
- **Ready for real AI API integration**

### 3. Interactive Dashboard
- **Leaderboard** - Top 10 ranked candidates
- **Skills Heatmap** - Visual performance comparison
- **All Candidates** - Searchable, filterable directory
- **Responsive design** with Mantine UI components

## 🎯 Top 5 Candidates Preview

Based on generated data, you'll see candidates ranked like:

1. **Rank #1** - Tier S (90+) - Excellent all-around performance
2. **Rank #2** - Tier S/A (85-95) - Strong in sustainability
3. **Rank #3** - Tier A (80-90) - Great team motivation
4. **Rank #4** - Tier A (78-88) - Solid crisis management
5. **Rank #5** - Tier B/A (75-85) - Well-rounded candidate

## 🔍 Sample Queries

```sql
-- Top 10 candidates
CALL get_top_candidates(10);

-- All S-tier candidates
SELECT * FROM candidate_rankings_view WHERE tier = 'S';

-- Best in sustainability
SELECT name, sustainability_score 
FROM candidate_rankings_view 
WHERE sustainability_score >= 85
ORDER BY sustainability_score DESC;

-- Crisis management experts
SELECT name, crisis_management_score, certifications
FROM candidate_rankings_view
WHERE crisis_management_score >= 80;
```

## 📁 Key Files

| File | Purpose |
|------|---------|
| `database/schema.sql` | Complete database structure |
| `sample-data.sql` | 40 candidate profiles |
| `evaluations-data.sql` | AI-generated evaluations |
| `ai-prompts.md` | Evaluation prompt templates |
| `dashboard/src/App.jsx` | Dashboard UI |
| `README.md` | Full documentation |

## 🎨 Dashboard Features

### Leaderboard Tab
- **Ranking table** with icons (🏆, 🥈, 🥉)
- **Progress bars** for each competency
- **Tier badges** (color-coded)
- **Top 3 detailed cards**

### Skills Heatmap Tab
- **Color-coded scores**:
  - Green (90+) - Excellent
  - Blue (80-89) - Good
  - Yellow (70-79) - Adequate
  - Orange (60-69) - Fair
  - Red (<60) - Needs work

### All Candidates Tab
- **Search** by name/email
- **Filter** by tier (S, A, B, C, D)
- **Detailed cards** with:
  - Contact info
  - Skills & certifications
  - Performance scores
  - Ring progress charts

## 🔧 Customization

### Change Scoring Weights
Edit `generate-evaluations.js`:
```javascript
// Crisis Management
let crisisScore = 50; // Base score
if (hasSafetyCert) crisisScore += 15; // Adjust weight
```

### Modify Tier Thresholds
Edit `database/schema.sql`:
```sql
CASE 
    WHEN overall_score >= 90 THEN 'S'  -- Change to 95 for stricter S-tier
    WHEN overall_score >= 80 THEN 'A'
    -- ...
END
```

### Add Custom Competencies
1. Add column to `evaluations` table
2. Update trigger calculation
3. Create new evaluation prompt
4. Update dashboard UI

## 🚀 Next Steps

1. **Review Generated Data**
   - Check `candidates.json` and `evaluations.json`
   - Verify SQL data loaded correctly

2. **Explore Dashboard**
   - Open http://localhost:3000
   - Browse leaderboard and heatmap
   - Search and filter candidates

3. **Integrate Real AI**
   - Get Claude/OpenAI API key
   - Modify `generate-evaluations.js`
   - Re-run evaluations with real AI

4. **Deploy to Production**
   - Build dashboard: `npm run build`
   - Set up API endpoints
   - Add authentication
   - Configure database backups

## 💡 Pro Tips

- **Use views** for complex queries: `SELECT * FROM candidate_rankings_view`
- **Stored procedure** for top N: `CALL get_top_candidates(20)`
- **JSON skills** parsing: `JSON_EXTRACT(skills, '$[0]')` in MySQL
- **Dashboard theming**: Edit Mantine theme in `App.jsx`

## 🐛 Troubleshooting

**Data not loading?**
- Check files in `dashboard/src/`: candidates.json, evaluations.json
- Verify npm install completed successfully

**Database errors?**
- Ensure MySQL 8.0+
- Check user permissions
- Verify file paths in SOURCE commands

**Scores unrealistic?**
- Mock AI uses heuristics - for production, use real AI API
- Adjust weights in `generate-evaluations.js`

## 📞 Support

See full documentation in `README.md` for:
- Detailed database schema
- AI prompt engineering
- Production deployment
- API integration examples

---

**Time to First Dashboard: ~5 minutes** ⚡
**Total Candidates: 40** 👥
**Evaluation Metrics: 3** 📊
**Technologies: MySQL, React, Vite, Mantine** 🛠️
