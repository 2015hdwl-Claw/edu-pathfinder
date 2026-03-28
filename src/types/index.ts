// ============================================
// 升學大師 - 型別定義
// ============================================

// 服務提供者類型
export type ProviderType = 'cram_school' | 'consultant' | 'tutor';

// 驗證狀態
export type VerificationStatus = 'pending' | 'verified' | 'rejected';

// 課程格式
export type CourseFormat = 'online' | 'offline' | 'hybrid';

// 招生狀態
export type EnrollmentStatus = 'enrolling' | 'full' | 'ended';

// ============================================
// 地址
// ============================================
export interface Address {
  city: string;
  district: string;
  street?: string;
  lat?: number;
  lng?: number;
}

// ============================================
// 服務提供者
// ============================================
export interface Provider {
  id: string;
  type: ProviderType;
  name: string;
  description?: string;
  logo?: string;
  coverImage?: string;
  
  // 聯絡資訊
  phone?: string;
  email?: string;
  website?: string;
  line?: string;
  address?: Address;
  
  // 機構資訊
  profile: {
    establishedYear?: number;
    studentCount?: number;
    teacherCount?: number;
    certifications?: string[];
    awards?: string[];
  };
  
  // 專長
  specialties: {
    subjects: string[];
    levels: string[];
    exams: string[];
    goals: string[];
  };
  
  // 價格
  pricing: {
    range: {
      min?: number;
      max?: number;
    };
    unit?: 'hour' | 'month' | 'course';
  };
  
  // 評價
  rating: {
    average: number;
    count: number;
    breakdown: {
      fiveStar: number;
      fourStar: number;
      threeStar: number;
      twoStar: number;
      oneStar: number;
    };
  };
  
  // 驗證
  verification: {
    status: VerificationStatus;
    verifiedAt?: string;
    documents?: string[];
  };
  
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 講師
// ============================================
export interface Instructor {
  id: string;
  name: string;
  title?: string;
  experienceYears?: number;
  specialty?: string;
  bio?: string;
  avatar?: string;
}

// ============================================
// 服務項目
// ============================================
export interface Service {
  id: string;
  providerId: string;
  
  name: string;
  description?: string;
  type: 'course' | 'consultation' | 'tutoring';
  
  details: {
    subjects: string[];
    level?: string;
    targetExam?: string;
    format?: CourseFormat;
    classSize?: '1' | '2-5' | '6-10' | '11-20' | '21+';
    duration?: {
      hoursPerWeek?: number;
      totalWeeks?: number;
    };
    schedule?: {
      days?: string[];
      timeSlots?: string[];
    };
  };
  
  pricing: {
    amount?: number;
    unit?: 'hour' | 'month' | 'course';
    earlyBirdDiscount?: number;
    includes?: string[];
  };
  
  features?: string[];
  highlights?: string[];
  instructors?: Instructor[];
  
  rating: {
    average: number;
    count: number;
  };
  
  enrollment: {
    currentStudents?: number;
    maxStudents?: number;
    status?: EnrollmentStatus;
  };
  
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 評價
// ============================================
export interface Review {
  id: string;
  providerId: string;
  serviceId?: string;
  userId: string;
  
  rating: {
    overall: number;
    teachingQuality?: number;
    environment?: number;
    value?: number;
    communication?: number;
  };
  
  content: {
    title?: string;
    pros?: string[];
    cons?: string[];
    detailedReview?: string;
  };
  
  context: {
    courseTaken?: string;
    studyPeriod?: string;
    goalAchieved?: boolean;
    wouldRecommend?: boolean;
  };
  
  verification: {
    isVerifiedPurchase?: boolean;
    verifiedAt?: string;
  };
  
  helpful: {
    count: number;
    users?: string[];
  };
  
  response?: {
    providerReply?: string;
    repliedAt?: string;
  };
  
  createdAt: string;
  updatedAt: string;
}

// ============================================
// 測驗題目
// ============================================
export interface QuizQuestion {
  id: string;
  module: 1 | 2 | 3 | 4 | 5;
  moduleName: string;
  order: number;
  question: string;
  type: 'single' | 'multiple' | 'ranking' | 'text';
  options?: QuizOption[];
  maxSelect?: number; // 用於複選題
  required: boolean;
}

export interface QuizOption {
  id: string;
  text: string;
  value: string;
  hasInput?: boolean; // 如「其他：______」
}

// ============================================
// 測驗答案
// ============================================
export interface QuizAnswer {
  questionId: string;
  selectedOptions?: string[]; // 選項 ID
  textValue?: string; // 文字輸入
  ranking?: string[]; // 排序結果
}

// ============================================
// 測驗結果
// ============================================
export interface QuizResult {
  sessionId: string;
  
  // 用戶畫像
  userProfile: {
    stage: string;
    goal: string;
    gradePercentile?: string;
    weakSubjects?: string[];
    currentLearningMethod?: string;
    weeklyStudyHours?: string;
  };
  
  // 學習風格
  learningStyle: {
    style?: string;
    classSizePreference?: string;
    onlinePreference?: string;
    schedulePreference?: string;
  };
  
  // 目標
  goals: {
    targetSchool?: string;
    timeToExam?: string;
    monthlyBudget?: string;
  };
  
  // 價值觀
  values: {
    priorities?: string[];
    biggestFears?: string[];
    decisionFactor?: string;
  };
  
  // 計算結果
  analysis: {
    recommendedPath: RecommendedPath;
    learningStyleTags: LearningStyleTags;
    budgetSensitivity: 'low' | 'medium' | 'high';
    timePressure: 'relaxed' | 'moderate' | 'intense';
  };
  
  // 推薦服務提供者
  recommendations: ProviderRecommendation[];
  
  createdAt: string;
}

// ============================================
// 推薦路徑
// ============================================
export interface RecommendedPath {
  strategy: string;
  focusSubjects: string[];
  timeline: {
    phase: string;
    duration: string;
  }[];
}

// ============================================
// 學習風格標籤
// ============================================
export interface LearningStyleTags {
  structured: number; // 0-100
  interactive: number; // 0-100
  selfPaced: number; // 0-100
}

// ============================================
// 服務提供者推薦
// ============================================
export interface ProviderRecommendation {
  type: ProviderType;
  reason: string;
  providers: string[]; // provider IDs
}

// ============================================
// API 回應格式
// ============================================
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

// ============================================
// 分頁參數
// ============================================
export interface PaginationParams {
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}
