-- 升學大師 PostgreSQL Schema
-- Version: 1.0
-- Created: 2026-03-29

-- ============================================
-- 服務提供者類型枚舉
-- ============================================
CREATE TYPE provider_type AS ENUM ('cram_school', 'consultant', 'tutor');

-- ============================================
-- 驗證狀態枚舉
-- ============================================
CREATE TYPE verification_status AS ENUM ('pending', 'verified', 'rejected');

-- ============================================
-- 課程格式枚舉
-- ============================================
CREATE TYPE course_format AS ENUM ('online', 'offline', 'hybrid');

-- ============================================
-- 招生狀態枚舉
-- ============================================
CREATE TYPE enrollment_status AS ENUM ('enrolling', 'full', 'ended');

-- ============================================
-- 服務提供者主表
-- ============================================
CREATE TABLE providers (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    type provider_type NOT NULL,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    logo VARCHAR(500),
    cover_image VARCHAR(500),
    
    -- 聯絡資訊
    phone VARCHAR(50),
    email VARCHAR(255),
    website VARCHAR(500),
    line_id VARCHAR(100),
    
    -- 地址
    city VARCHAR(100),
    district VARCHAR(100),
    street VARCHAR(255),
    latitude DECIMAL(10, 7),
    longitude DECIMAL(10, 7),
    
    -- 機構資訊
    established_year INTEGER,
    student_count INTEGER DEFAULT 0,
    teacher_count INTEGER DEFAULT 0,
    certifications TEXT[],
    awards TEXT[],
    
    -- 專長
    subjects TEXT[] NOT NULL DEFAULT '{}',
    levels TEXT[] NOT NULL DEFAULT '{}',
    exams TEXT[] NOT NULL DEFAULT '{}',
    goals TEXT[] NOT NULL DEFAULT '{}',
    
    -- 價格
    price_min INTEGER,
    price_max INTEGER,
    price_unit VARCHAR(20), -- 'hour', 'month', 'course'
    
    -- 評價統計
    rating_average DECIMAL(3, 2) DEFAULT 0,
    rating_count INTEGER DEFAULT 0,
    rating_5_star INTEGER DEFAULT 0,
    rating_4_star INTEGER DEFAULT 0,
    rating_3_star INTEGER DEFAULT 0,
    rating_2_star INTEGER DEFAULT 0,
    rating_1_star INTEGER DEFAULT 0,
    
    -- 驗證狀態
    verification_status verification_status DEFAULT 'pending',
    verified_at TIMESTAMP WITH TIME ZONE,
    verification_documents TEXT[],
    
    -- 時間戳
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 服務項目表
-- ============================================
CREATE TABLE services (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
    
    name VARCHAR(255) NOT NULL,
    description TEXT,
    type VARCHAR(50) NOT NULL, -- 'course', 'consultation', 'tutoring'
    
    -- 課程詳情
    subjects TEXT[] DEFAULT '{}',
    level VARCHAR(100),
    target_exam VARCHAR(100),
    format course_format,
    class_size VARCHAR(20), -- '1', '2-5', '6-10', '11-20', '21+'
    
    -- 時間
    hours_per_week DECIMAL(4, 1),
    total_weeks INTEGER,
    schedule_days TEXT[],
    schedule_time_slots TEXT[],
    
    -- 價格
    price_amount INTEGER,
    price_unit VARCHAR(20),
    early_bird_discount DECIMAL(3, 2),
    price_includes TEXT[],
    
    -- 特色
    features TEXT[],
    highlights TEXT[],
    
    -- 評價統計
    rating_average DECIMAL(3, 2) DEFAULT 0,
    rating_count INTEGER DEFAULT 0,
    
    -- 招生狀態
    current_students INTEGER DEFAULT 0,
    max_students INTEGER,
    enrollment_status enrollment_status DEFAULT 'enrolling',
    
    -- 時間戳
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 講師表
-- ============================================
CREATE TABLE instructors (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    service_id UUID NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    
    name VARCHAR(255) NOT NULL,
    title VARCHAR(255),
    experience_years INTEGER,
    specialty TEXT,
    bio TEXT,
    avatar VARCHAR(500),
    
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 評價表
-- ============================================
CREATE TABLE reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    provider_id UUID NOT NULL REFERENCES providers(id) ON DELETE CASCADE,
    service_id UUID REFERENCES services(id) ON DELETE SET NULL,
    user_id VARCHAR(255) NOT NULL,
    
    -- 評分
    rating_overall INTEGER NOT NULL CHECK (rating_overall BETWEEN 1 AND 5),
    rating_teaching_quality INTEGER CHECK (rating_teaching_quality BETWEEN 1 AND 5),
    rating_environment INTEGER CHECK (rating_environment BETWEEN 1 AND 5),
    rating_value INTEGER CHECK (rating_value BETWEEN 1 AND 5),
    rating_communication INTEGER CHECK (rating_communication BETWEEN 1 AND 5),
    
    -- 內容
    title VARCHAR(255),
    pros TEXT[],
    cons TEXT[],
    detailed_review TEXT,
    
    -- 背景
    course_taken VARCHAR(255),
    study_period VARCHAR(100),
    goal_achieved BOOLEAN DEFAULT FALSE,
    would_recommend BOOLEAN DEFAULT TRUE,
    
    -- 驗證
    is_verified_purchase BOOLEAN DEFAULT FALSE,
    verified_at TIMESTAMP WITH TIME ZONE,
    
    -- 有幫助統計
    helpful_count INTEGER DEFAULT 0,
    helpful_users TEXT[],
    
    -- 業者回覆
    provider_reply TEXT,
    provider_replied_at TIMESTAMP WITH TIME ZONE,
    
    -- 時間戳
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 升學路徑測驗結果表
-- ============================================
CREATE TABLE quiz_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id VARCHAR(255) NOT NULL,
    
    -- 用戶畫像
    current_stage VARCHAR(100), -- 國中, 高中, 大學, 已畢業
    target_goal VARCHAR(100), -- 會考, 學測, 指考, 研究所, 留學
    grade_percentile VARCHAR(50), -- 前10%, 10-30%, etc.
    weak_subjects TEXT[],
    current_learning_method VARCHAR(100),
    weekly_study_hours VARCHAR(50),
    
    -- 學習風格
    learning_style VARCHAR(100), -- 講課, 討論, 實作, 自學
    class_size_preference VARCHAR(50), -- 大班, 小班, 一對一
    online_preference VARCHAR(50), -- 實體, 線上, 都可以
    schedule_preference VARCHAR(50), -- 固定, 彈性
    
    -- 目標與動機
    target_school VARCHAR(255),
    time_to_exam VARCHAR(50), -- <3月, 3-6月, 6-12月, 1-2年, >2年
    monthly_budget VARCHAR(50),
    
    -- 價值觀排序
    value_priorities TEXT[], -- 價格, 師資, 交通, 班級人數, 口碑, 成功率
    biggest_fears TEXT[],
    decision_factor VARCHAR(255),
    
    -- 計算結果
    recommended_path JSONB,
    recommended_providers JSONB,
    learning_style_tags JSONB,
    budget_sensitivity VARCHAR(50),
    time_pressure VARCHAR(50),
    
    -- 時間戳
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 索引
-- ============================================
CREATE INDEX idx_providers_type ON providers(type);
CREATE INDEX idx_providers_city ON providers(city);
CREATE INDEX idx_providers_rating ON providers(rating_average DESC);
CREATE INDEX idx_providers_subjects ON providers USING GIN(subjects);
CREATE INDEX idx_providers_exams ON providers USING GIN(exams);

CREATE INDEX idx_services_provider ON services(provider_id);
CREATE INDEX idx_services_type ON services(type);
CREATE INDEX idx_services_rating ON services(rating_average DESC);

CREATE INDEX idx_reviews_provider ON reviews(provider_id);
CREATE INDEX idx_reviews_service ON reviews(service_id);
CREATE INDEX idx_reviews_rating ON reviews(rating_overall DESC);
CREATE INDEX idx_reviews_created ON reviews(created_at DESC);

CREATE INDEX idx_quiz_session ON quiz_results(session_id);
CREATE INDEX idx_quiz_created ON quiz_results(created_at DESC);

-- ============================================
-- 更新時間戳觸發器
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER providers_updated_at
    BEFORE UPDATE ON providers
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER services_updated_at
    BEFORE UPDATE ON services
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER reviews_updated_at
    BEFORE UPDATE ON reviews
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at();

-- ============================================
-- 視圖：服務提供者摘要
-- ============================================
CREATE VIEW provider_summary AS
SELECT 
    p.id,
    p.type,
    p.name,
    p.city,
    p.district,
    p.subjects,
    p.levels,
    p.exams,
    p.price_min,
    p.price_max,
    p.price_unit,
    p.rating_average,
    p.rating_count,
    p.verification_status,
    p.logo,
    COUNT(s.id) as service_count
FROM providers p
LEFT JOIN services s ON p.id = s.provider_id
GROUP BY p.id;
