# System Architecture - Recycling Manager Ranking System

## 🏗️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    USER INTERFACE                            │
│  ┌───────────────────────────────────────────────────────┐  │
│  │         React Dashboard (Mantine UI)                   │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────────────┐    │  │
│  │  │Leaderboard│  │ Heatmap  │  │ All Candidates   │    │  │
│  │  │  Tab     │  │   Tab    │  │      Tab         │    │  │
│  │  └──────────┘  └──────────┘  └──────────────────┘    │  │
│  └───────────────────────────────────────────────────────┘  │
└───────────────────────────┬─────────────────────────────────┘
                            │
                            │ JSON Data
                            │
┌───────────────────────────▼─────────────────────────────────┐
│                   DATA LAYER                                 │
│  ┌─────────────────┐              ┌─────────────────┐       │
│  │ candidates.json │◄─────────────┤evaluations.json │       │
│  │  (40 profiles)  │              │  (AI scores)    │       │
│  └────────┬────────┘              └────────┬────────┘       │
│           │                                │                 │
│           └────────────┬───────────────────┘                 │
└────────────────────────┼─────────────────────────────────────┘
                         │
                         │ SQL Import
                         │
┌────────────────────────▼─────────────────────────────────────┐
│                   DATABASE (MySQL)                            │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐       │
│  │  candidates  │  │ evaluations  │  │  rankings    │       │
│  │   (table)    │  │   (table)    │  │   (table)    │       │
│  │              │  │              │  │              │       │
│  │ • id         │  │ • id         │  │ • id         │       │
│  │ • name       │  │ • candidate  │  │ • rank       │       │
│  │ • email      │  │ • crisis_mgmt│  │ • overall    │       │
│  │ • experience │  │ • sustainability│ • percentile│       │
│  │ • skills     │  │ • motivation │  │ • tier       │       │
│  │ • certs      │  │ • feedback   │  │              │       │
│  └──────┬───────┘  └──────┬───────┘  └──────┬───────┘       │
│         │                 │                 │                │
│         └─────────────────┴─────────────────┘                │
│                           │                                  │
│                  ┌────────▼────────┐                         │
│                  │  Trigger Logic  │                         │
│                  │ Auto-calculate  │                         │
│                  │   rankings      │                         │
│                  └─────────────────┘                         │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │  candidate_rankings_view (Optimized Query View)      │   │
│  └──────────────────────────────────────────────────────┘   │
└───────────────────────────────────────────────────────────────┘

┌───────────────────────────────────────────────────────────────┐
│                   AI EVALUATION SYSTEM                         │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │              3 Evaluation Prompts                        │  │
│  │  ┌──────────────┐ ┌──────────────┐ ┌──────────────┐    │  │
│  │  │   Crisis     │ │Sustainability│ │     Team     │    │  │
│  │  │  Management  │ │  Knowledge   │ │  Motivation  │    │  │
│  │  │   (0-100)    │ │   (0-100)    │ │   (0-100)    │    │  │
│  │  └──────────────┘ └──────────────┘ └──────────────┘    │  │
│  └─────────────────────────────────────────────────────────┘  │
│                            │                                   │
│                            ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │         Mock AI Response Generator                       │  │
│  │  • Scores based on candidate qualifications              │  │
│  │  • Realistic feedback generation                         │  │
│  │  • ±5 point variance for realism                         │  │
│  └─────────────────────────────────────────────────────────┘  │
│                            │                                   │
│                            ▼                                   │
│  ┌─────────────────────────────────────────────────────────┐  │
│  │      Production: Replace with Real AI API                │  │
│  │      (Claude, GPT-4, Cohere, etc.)                        │  │
│  └─────────────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow

### 1. Candidate Generation
```
generate-candidates-standalone.js
    │
    ├──> candidates.json (40 profiles)
    │
    └──> sample-data.sql (SQL INSERT statements)
```

### 2. AI Evaluation
```
generate-evaluations.js
    │
    ├──> Read candidates.json
    │
    ├──> Apply scoring heuristics:
    │    • Safety certs → +15 crisis score
    │    • Environmental certs → +20 sustainability
    │    • Leadership skills → +15 motivation
    │    • Experience multipliers
    │
    ├──> Generate contextual feedback
    │
    ├──> evaluations.json (40 evaluations)
    │
    └──> evaluations-data.sql (SQL INSERT)
```

### 3. Database Import
```
MySQL Database
    │
    ├──> SOURCE schema.sql (tables, triggers, views)
    │
    ├──> SOURCE sample-data.sql (40 candidates)
    │
    ├──> SOURCE evaluations-data.sql (40 evaluations)
    │
    └──> Triggers auto-calculate rankings
```

### 4. Dashboard Display
```
React Dashboard
    │
    ├──> Import candidates.json
    │
    ├──> Import evaluations.json
    │
    ├──> Merge data by candidate_id
    │
    ├──> Calculate overall scores
    │
    ├──> Assign tiers (S, A, B, C, D)
    │
    └──> Render UI components
```

## 🔄 Automatic Ranking Logic

### Database Trigger Flow
```
INSERT/UPDATE on evaluations table
    │
    ▼
TRIGGER: update_rankings_after_evaluation
    │
    ├──> Calculate overall_score = (crisis + sustainability + motivation) / 3
    │
    ├──> Assign tier:
    │    • S: 90-100
    │    • A: 80-89
    │    • B: 70-79
    │    • C: 60-69
    │    • D: <60
    │
    ├──> INSERT/UPDATE rankings table
    │
    ├──> Recalculate ALL rankings (sorted by overall_score DESC)
    │
    └──> Update percentiles (rank / total * 100)
```

## 🎯 Scoring Algorithm

### Crisis Management (0-100)
```javascript
Base: 50
+ 15 if OSHA/Safety certifications
+ 10 if experience > 10 years
+ 10 if Safety/Quality skills
+  5 if Manager/Supervisor position
- 10 if experience < 5 years
± 5 random variance
```

### Sustainability (0-100)
```javascript
Base: 55
+ 20 if ISO 14001/CRP/CHMM certifications
+ 15 if Master/PhD degree
+ 10 if Sustainability/Environmental skills
+  5 if experience > 8 years
- 15 if no environmental skills/certs
± 5 random variance
```

### Team Motivation (0-100)
```javascript
Base: 60
+ 15 if Team Leadership skills
+ 10 if Manager position
+ 10 if Lean/Six Sigma certifications
+ 10 if experience > 12 years
- 15 if experience < 5 years OR entry-level
± 5 random variance
```

## 🛠️ Technology Stack

### Frontend
- **React 18** - UI library
- **Vite** - Build tool & dev server
- **Mantine UI 7** - Component library
- **Tabler Icons** - Icon set

### Backend/Data
- **MySQL 8.0+** - Relational database
- **Node.js** - Data generation scripts
- **JavaScript** - Standalone candidate generator

### AI Integration (Optional)
- **Claude API** - Anthropic's AI models
- **OpenAI API** - GPT-4 models
- **Cohere API** - Alternative AI service

## 📁 File Structure

```
recycling-ranking-system/
│
├── 📄 README.md                    # Full documentation
├── 📄 QUICKSTART.md                # 5-minute setup guide
├── 📄 ai-prompts.md                # AI evaluation templates
├── 🔧 setup.sh                     # Automated setup script
│
├── 📊 Data Generation
│   ├── generate-candidates-standalone.js
│   ├── generate-evaluations.js
│   ├── candidates.json
│   ├── evaluations.json
│   ├── sample-data.sql
│   └── evaluations-data.sql
│
├── 🗄️ database/
│   └── schema.sql                  # Complete DB schema
│
└── 💻 dashboard/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx                 # Main dashboard UI
        ├── candidates.json
        └── evaluations.json
```

## 🚀 Deployment Architecture (Production)

```
┌──────────────────────────────────────────────────────────┐
│                    FRONTEND                               │
│  ┌────────────────────────────────────────────────────┐  │
│  │  React Dashboard (Static Build)                     │  │
│  │  Deployed on: Vercel / Netlify / S3 + CloudFront   │  │
│  └────────────────────┬───────────────────────────────┘  │
└───────────────────────┼──────────────────────────────────┘
                        │
                        │ HTTPS/REST API
                        │
┌───────────────────────▼──────────────────────────────────┐
│                    API LAYER                              │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Node.js / Express / FastAPI                        │  │
│  │  • Authentication (JWT)                             │  │
│  │  • Rate limiting                                    │  │
│  │  • Caching (Redis)                                  │  │
│  │  • API endpoints:                                   │  │
│  │    - GET /api/candidates                            │  │
│  │    - GET /api/rankings                              │  │
│  │    - POST /api/evaluate                             │  │
│  └────────────────────┬───────────────────────────────┘  │
└───────────────────────┼──────────────────────────────────┘
                        │
                        │ SQL Queries
                        │
┌───────────────────────▼──────────────────────────────────┐
│                    DATABASE                               │
│  ┌────────────────────────────────────────────────────┐  │
│  │  MySQL (RDS / Cloud SQL / Managed DB)               │  │
│  │  • Connection pooling                               │  │
│  │  • Automated backups                                │  │
│  │  • Read replicas for scaling                        │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
                        │
                        │ API Calls
                        │
┌───────────────────────▼──────────────────────────────────┐
│                    AI SERVICES                            │
│  ┌────────────────────────────────────────────────────┐  │
│  │  Claude API / OpenAI API                            │  │
│  │  • Rate limiting                                    │  │
│  │  • Cost optimization                                │  │
│  │  • Response caching                                 │  │
│  └────────────────────────────────────────────────────┘  │
└──────────────────────────────────────────────────────────┘
```

## 🔐 Security Considerations

### Database
- ✅ Parameterized queries (prevent SQL injection)
- ✅ User role management
- ✅ Encrypted connections
- ✅ Regular backups

### API Layer
- ✅ JWT authentication
- ✅ Rate limiting (prevent abuse)
- ✅ CORS configuration
- ✅ Input validation

### AI Integration
- ✅ API key protection (environment variables)
- ✅ Cost monitoring
- ✅ Response validation
- ✅ Error handling

## 📈 Scalability

### Current: Demo (40 candidates)
- Single MySQL instance
- Client-side data processing
- No authentication

### Production: 1000+ candidates
- Database connection pooling
- Server-side pagination
- Redis caching
- Load balancing
- CDN for static assets

### Enterprise: 10,000+ candidates
- Sharded database
- Microservices architecture
- Message queues (RabbitMQ/Kafka)
- Elasticsearch for search
- Multi-region deployment

---

**System Type:** Candidate Evaluation & Ranking Platform
**Primary Use Case:** Recycling Production Line Manager Hiring
**Tech Stack:** MySQL + React + Node.js + AI APIs
**Deployment:** Web-based dashboard with REST API backend
