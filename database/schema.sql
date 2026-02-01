-- Recycling Production Line Manager Candidate Ranking System
-- MySQL Database Schema

-- Drop existing tables if they exist
DROP TABLE IF EXISTS rankings;
DROP TABLE IF EXISTS evaluations;
DROP TABLE IF EXISTS candidates;

-- Candidates table: stores basic candidate information
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    years_experience INT NOT NULL,
    education_level ENUM('High School', 'Associate', 'Bachelor', 'Master', 'PhD') NOT NULL,
    current_position VARCHAR(100),
    certifications TEXT, -- JSON array of certifications
    skills TEXT, -- JSON array of skills
    location VARCHAR(100),
    availability_date DATE,
    salary_expectation DECIMAL(10, 2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_experience (years_experience),
    INDEX idx_education (education_level)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Evaluations table: stores AI evaluation scores for each candidate
CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    crisis_management_score DECIMAL(5, 2) NOT NULL,
    crisis_management_feedback TEXT,
    sustainability_score DECIMAL(5, 2) NOT NULL,
    sustainability_feedback TEXT,
    team_motivation_score DECIMAL(5, 2) NOT NULL,
    team_motivation_feedback TEXT,
    overall_score DECIMAL(5, 2) GENERATED ALWAYS AS (
        (crisis_management_score + sustainability_score + team_motivation_score) / 3
    ) STORED,
    evaluation_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    evaluated_by VARCHAR(50) DEFAULT 'AI_System',
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    INDEX idx_candidate (candidate_id),
    INDEX idx_overall_score (overall_score),
    INDEX idx_evaluation_date (evaluation_date)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Rankings table: auto-updated rankings based on evaluations
CREATE TABLE rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    rank_position INT NOT NULL,
    overall_score DECIMAL(5, 2) NOT NULL,
    crisis_management_score DECIMAL(5, 2) NOT NULL,
    sustainability_score DECIMAL(5, 2) NOT NULL,
    team_motivation_score DECIMAL(5, 2) NOT NULL,
    percentile DECIMAL(5, 2),
    tier ENUM('S', 'A', 'B', 'C', 'D') NOT NULL,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (candidate_id) REFERENCES candidates(id) ON DELETE CASCADE,
    UNIQUE KEY unique_candidate (candidate_id),
    INDEX idx_rank (rank_position),
    INDEX idx_tier (tier)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Trigger to automatically update rankings after evaluation insert/update
DELIMITER $$

CREATE TRIGGER update_rankings_after_evaluation
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    -- Insert or update ranking for this candidate
    INSERT INTO rankings (
        candidate_id,
        rank_position,
        overall_score,
        crisis_management_score,
        sustainability_score,
        team_motivation_score,
        percentile,
        tier
    )
    SELECT 
        NEW.candidate_id,
        0, -- Placeholder, will be updated below
        NEW.overall_score,
        NEW.crisis_management_score,
        NEW.sustainability_score,
        NEW.team_motivation_score,
        0, -- Placeholder
        CASE 
            WHEN NEW.overall_score >= 90 THEN 'S'
            WHEN NEW.overall_score >= 80 THEN 'A'
            WHEN NEW.overall_score >= 70 THEN 'B'
            WHEN NEW.overall_score >= 60 THEN 'C'
            ELSE 'D'
        END
    ON DUPLICATE KEY UPDATE
        overall_score = NEW.overall_score,
        crisis_management_score = NEW.crisis_management_score,
        sustainability_score = NEW.sustainability_score,
        team_motivation_score = NEW.team_motivation_score,
        tier = CASE 
            WHEN NEW.overall_score >= 90 THEN 'S'
            WHEN NEW.overall_score >= 80 THEN 'A'
            WHEN NEW.overall_score >= 70 THEN 'B'
            WHEN NEW.overall_score >= 60 THEN 'C'
            ELSE 'D'
        END;
    
    -- Recalculate all rankings and percentiles
    SET @rank := 0;
    SET @total := (SELECT COUNT(*) FROM rankings);
    
    UPDATE rankings r
    JOIN (
        SELECT 
            candidate_id,
            @rank := @rank + 1 AS new_rank,
            ROUND((@rank / @total) * 100, 2) AS new_percentile
        FROM rankings
        ORDER BY overall_score DESC, last_updated ASC
    ) ranked ON r.candidate_id = ranked.candidate_id
    SET 
        r.rank_position = ranked.new_rank,
        r.percentile = ranked.new_percentile;
END$$

DELIMITER ;

-- View for easy dashboard querying
CREATE VIEW candidate_rankings_view AS
SELECT 
    c.id,
    c.name,
    c.email,
    c.years_experience,
    c.education_level,
    c.current_position,
    c.skills,
    c.certifications,
    r.rank_position,
    r.overall_score,
    r.crisis_management_score,
    r.sustainability_score,
    r.team_motivation_score,
    r.percentile,
    r.tier,
    e.crisis_management_feedback,
    e.sustainability_feedback,
    e.team_motivation_feedback,
    e.evaluation_date
FROM candidates c
LEFT JOIN rankings r ON c.id = r.candidate_id
LEFT JOIN evaluations e ON c.id = e.candidate_id
ORDER BY r.rank_position ASC;

-- Stored procedure to get top N candidates
DELIMITER $$

CREATE PROCEDURE get_top_candidates(IN top_n INT)
BEGIN
    SELECT * FROM candidate_rankings_view
    WHERE rank_position IS NOT NULL
    ORDER BY rank_position ASC
    LIMIT top_n;
END$$

DELIMITER ;
