#!/bin/bash

# Recycling Manager Ranking System - Complete Setup Script
# This script sets up the entire system from scratch

echo "🚀 Recycling Manager Ranking System Setup"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Generate Candidate Data
echo -e "${BLUE}📊 Step 1: Generating candidate data...${NC}"
node generate-candidates-standalone.js

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Generated 40 candidate profiles${NC}"
else
    echo -e "${RED}❌ Failed to generate candidates${NC}"
    exit 1
fi

echo ""

# Step 2: Generate AI Evaluations
echo -e "${BLUE}🤖 Step 2: Generating AI evaluations...${NC}"
node generate-evaluations.js

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Generated evaluations for all candidates${NC}"
else
    echo -e "${RED}❌ Failed to generate evaluations${NC}"
    exit 1
fi

echo ""

# Step 3: Set up database (optional - requires MySQL)
echo -e "${BLUE}🗄️ Step 3: Database setup${NC}"
read -p "Do you want to set up the MySQL database now? (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    read -p "Enter MySQL username (default: root): " MYSQL_USER
    MYSQL_USER=${MYSQL_USER:-root}
    
    read -p "Enter MySQL database name (default: recycling_hiring): " DB_NAME
    DB_NAME=${DB_NAME:-recycling_hiring}
    
    echo "Creating database and importing schema..."
    mysql -u "$MYSQL_USER" -p <<EOF
CREATE DATABASE IF NOT EXISTS $DB_NAME;
USE $DB_NAME;
SOURCE database/schema.sql;
SOURCE sample-data.sql;
SOURCE evaluations-data.sql;
SELECT COUNT(*) as total_candidates FROM candidates;
SELECT COUNT(*) as total_evaluations FROM evaluations;
SELECT name, overall_score, tier FROM candidate_rankings_view ORDER BY rank_position LIMIT 5;
EOF
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Database setup complete${NC}"
    else
        echo -e "${RED}❌ Database setup failed${NC}"
    fi
else
    echo "Skipping database setup. You can set it up manually later."
fi

echo ""

# Step 4: Copy data to dashboard
echo -e "${BLUE}📋 Step 4: Copying data to dashboard...${NC}"
mkdir -p dashboard/src
cp candidates.json dashboard/src/
cp evaluations.json dashboard/src/

if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Data copied to dashboard${NC}"
else
    echo -e "${RED}❌ Failed to copy data${NC}"
fi

echo ""

# Step 5: Dashboard setup
echo -e "${BLUE}💻 Step 5: Dashboard setup${NC}"
read -p "Do you want to install dashboard dependencies now? (requires npm) (y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd dashboard
    echo "Installing dependencies..."
    npm install
    
    if [ $? -eq 0 ]; then
        echo -e "${GREEN}✅ Dashboard dependencies installed${NC}"
        echo ""
        echo -e "${GREEN}🎉 Setup complete!${NC}"
        echo ""
        echo "To start the dashboard:"
        echo "  cd dashboard"
        echo "  npm run dev"
        echo ""
        echo "The dashboard will open at http://localhost:3000"
    else
        echo -e "${RED}❌ Failed to install dependencies${NC}"
    fi
    cd ..
else
    echo "Skipping dashboard setup."
    echo ""
    echo -e "${GREEN}✅ Data generation complete!${NC}"
    echo ""
    echo "To set up the dashboard later:"
    echo "  cd dashboard"
    echo "  npm install"
    echo "  npm run dev"
fi

echo ""
echo "📚 Quick Reference:"
echo "  - Database schema: database/schema.sql"
echo "  - Sample data: sample-data.sql (40 candidates)"
echo "  - Evaluations: evaluations-data.sql"
echo "  - AI Prompts: ai-prompts.md"
echo "  - Full documentation: README.md"
echo ""
echo -e "${GREEN}All done! Happy hiring! 🎯${NC}"
