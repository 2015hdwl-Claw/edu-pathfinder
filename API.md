# API Endpoints 清單

## 基礎 URL
- 開發環境: `http://localhost:3000`
- 生產環境: `https://edu-pathfinder.vercel.app`

---

## 服務提供者 API

### GET /api/providers
取得服務提供者列表

**Query Parameters:**
| 參數 | 類型 | 說明 |
|------|------|------|
| type | string | `cram_school` \| `consultant` \| `tutor` |
| city | string | 縣市名稱 |
| subject | string | 科目 |
| exam | string | 考試類型 |
| page | number | 頁碼 (預設 1) |
| limit | number | 每頁筆數 (預設 10) |
| sortBy | string | `rating_average` \| `rating_count` \| `price_min` |
| sortOrder | string | `asc` \| `desc` |

**Response:**
```json
{
  "success": true,
  "data": {
    "data": [ ...providers ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 50,
      "totalPages": 5
    }
  }
}
```

### POST /api/providers
建立服務提供者（需要驗證）

### GET /api/providers/[id]
取得單一服務提供者詳情

---

## 服務項目 API

### GET /api/services
取得服務列表

**Query Parameters:**
| 參數 | 類型 | 說明 |
|------|------|------|
| providerId | string | 服務提供者 ID |
| type | string | `course` \| `consultation` \| `tutoring` |
| subject | string | 科目 |
| page | number | 頁碼 |
| limit | number | 每頁筆數 |

---

## 評價 API

### GET /api/reviews
取得評價列表

**Query Parameters:**
| 參數 | 類型 | 說明 |
|------|------|------|
| providerId | string | 服務提供者 ID |
| serviceId | string | 服務項目 ID |
| page | number | 頁碼 |
| limit | number | 每頁筆數 |
| sortBy | string | `created_at` \| `rating_overall` \| `helpful_count` |
| sortOrder | string | `asc` \| `desc` |

### POST /api/reviews
提交評價

**Request Body:**
```json
{
  "providerId": "string",
  "serviceId": "string (optional)",
  "userId": "string",
  "rating": {
    "overall": 5,
    "teachingQuality": 5,
    "environment": 4,
    "value": 5,
    "communication": 5
  },
  "content": {
    "title": "string",
    "pros": ["string"],
    "cons": ["string"],
    "detailedReview": "string"
  },
  "context": {
    "courseTaken": "string",
    "studyPeriod": "string",
    "goalAchieved": true,
    "wouldRecommend": true
  }
}
```

---

## 測驗 API

### GET /api/quiz
取得測驗題目（16 題）

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "q1",
      "module": 1,
      "moduleName": "基本資訊",
      "order": 1,
      "question": "你目前就讀？",
      "type": "single",
      "options": [...],
      "required": true
    },
    ...
  ]
}
```

### POST /api/quiz
提交測驗答案並取得分析結果

**Request Body:**
```json
{
  "sessionId": "string",
  "answers": [
    { "questionId": "q1", "selectedOptions": ["q1_opt1"] },
    { "questionId": "q4", "selectedOptions": ["q4_opt2", "q4_opt3"] },
    { "questionId": "q14", "ranking": ["q14_opt2", "q14_opt5", "q14_opt1"] }
  ]
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "sessionId": "...",
    "userProfile": {
      "stage": "senior_high",
      "goal": "university_gs",
      "weakSubjects": ["english"],
      ...
    },
    "analysis": {
      "recommendedPath": {
        "strategy": "學測為主，指考備用",
        "focusSubjects": ["英文"],
        "timeline": [...]
      },
      "learningStyleTags": {
        "structured": 40,
        "interactive": 35,
        "selfPaced": 25
      },
      "budgetSensitivity": "medium",
      "timePressure": "moderate"
    },
    "recommendations": [
      {
        "type": "cram_school",
        "reason": "小班制適合需要互動的學習方式",
        "providers": ["cram_001"]
      }
    ]
  }
}
```

---

## 資料結構

### Provider (服務提供者)
```typescript
{
  id: string;
  type: 'cram_school' | 'consultant' | 'tutor';
  name: string;
  description: string;
  logo?: string;
  coverImage?: string;
  phone?: string;
  email?: string;
  website?: string;
  line?: string;
  address?: Address;
  profile: {
    establishedYear?: number;
    studentCount?: number;
    teacherCount?: number;
    certifications?: string[];
    awards?: string[];
  };
  specialties: {
    subjects: string[];
    levels: string[];
    exams: string[];
    goals: string[];
  };
  pricing: {
    range: { min?: number; max?: number };
    unit?: 'hour' | 'month' | 'course';
  };
  rating: {
    average: number;
    count: number;
    breakdown: { ... };
  };
  verification: {
    status: 'pending' | 'verified' | 'rejected';
    verifiedAt?: string;
  };
}
```

### Service (服務項目)
```typescript
{
  id: string;
  providerId: string;
  name: string;
  description: string;
  type: 'course' | 'consultation' | 'tutoring';
  details: {
    subjects: string[];
    level?: string;
    targetExam?: string;
    format?: 'online' | 'offline' | 'hybrid';
    classSize?: '1' | '2-5' | '6-10' | '11-20' | '21+';
    duration?: { hoursPerWeek?: number; totalWeeks?: number };
    schedule?: { days?: string[]; timeSlots?: string[] };
  };
  pricing: { ... };
  features?: string[];
  highlights?: string[];
  instructors?: Instructor[];
  rating: { average: number; count: number };
  enrollment: {
    currentStudents?: number;
    maxStudents?: number;
    status?: 'enrolling' | 'full' | 'ended';
  };
}
```

### Review (評價)
```typescript
{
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
}
```
