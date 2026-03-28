# 升學大師 (Edu PathFinder)

> 升學 GPS - 不是資訊平台，是決策工具

## 專案簡介

升學大師幫助學生找到適合的升學路徑，並推薦合適的服務提供者（補習班、顧問、家教）。

### 核心功能

- **升學路徑測驗**：16 題測驗，分析學習風格、預算敏感度、時間壓力
- **服務提供者推薦**：根據測驗結果推薦適合的補習班、家教、顧問
- **評價系統**：真實評價、驗證機制、防刷評

## 技術架構

### 前端
- **框架**：Next.js 14 (App Router)
- **UI**：Tailwind CSS
- **語言**：TypeScript

### 後端
- **框架**：Next.js API Routes
- **資料庫**：PostgreSQL
- **ORM**：原生 SQL (pg)

### 專案結構

```
edu-pathfinder/
├── db/
│   └── schema.sql          # PostgreSQL schema
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── providers/   # 服務提供者 API
│   │   │   ├── services/    # 服務項目 API
│   │   │   ├── reviews/     # 評價 API
│   │   │   └── quiz/        # 測驗 API
│   │   ├── quiz/            # 測驗頁面
│   │   └── providers/       # 服務提供者頁面
│   ├── components/          # React 元件
│   ├── lib/
│   │   ├── db.ts           # 資料庫連線
│   │   └── quiz-questions.ts # 測驗題庫
│   └── types/
│       └── index.ts        # TypeScript 型別定義
├── package.json
└── README.md
```

## API Endpoints

### 服務提供者

| Method | Endpoint | 說明 |
|--------|----------|------|
| GET | `/api/providers` | 取得服務提供者列表 |
| POST | `/api/providers` | 建立服務提供者 |
| GET | `/api/providers/[id]` | 取得單一服務提供者 |

**Query Parameters (GET /api/providers)**
- `type`: `cram_school` | `consultant` | `tutor`
- `city`: 縣市名稱
- `subject`: 科目
- `exam`: 考試類型
- `page`: 頁碼 (預設 1)
- `limit`: 每頁筆數 (預設 10)
- `sortBy`: `rating_average` | `rating_count` | `price_min`
- `sortOrder`: `asc` | `desc`

### 服務項目

| Method | Endpoint | 說明 |
|--------|----------|------|
| GET | `/api/services` | 取得服務列表 |

### 評價

| Method | Endpoint | 說明 |
|--------|----------|------|
| GET | `/api/reviews` | 取得評價列表 |
| POST | `/api/reviews` | 提交評價 |

**Query Parameters (GET /api/reviews)**
- `providerId`: 服務提供者 ID
- `serviceId`: 服務項目 ID
- `page`: 頁碼
- `limit`: 每頁筆數
- `sortBy`: `created_at` | `rating_overall` | `helpful_count`

### 測驗

| Method | Endpoint | 說明 |
|--------|----------|------|
| GET | `/api/quiz` | 取得測驗題目 |
| POST | `/api/quiz` | 提交測驗答案 |

**Request Body (POST /api/quiz)**
```json
{
  "sessionId": "string",
  "answers": [
    {
      "questionId": "q1",
      "selectedOptions": ["q1_opt1"]
    },
    {
      "questionId": "q4",
      "selectedOptions": ["q4_opt2", "q4_opt3"]
    },
    {
      "questionId": "q14",
      "ranking": ["q14_opt2", "q14_opt5", "q14_opt1"]
    }
  ]
}
```

**Response**
```json
{
  "success": true,
  "data": {
    "sessionId": "...",
    "userProfile": { ... },
    "analysis": {
      "recommendedPath": { ... },
      "learningStyleTags": {
        "structured": 40,
        "interactive": 35,
        "selfPaced": 25
      },
      "budgetSensitivity": "medium",
      "timePressure": "moderate"
    },
    "recommendations": [ ... ]
  }
}
```

## 資料庫 Schema

### 主要資料表

1. **providers** - 服務提供者
2. **services** - 服務項目
3. **instructors** - 講師
4. **reviews** - 評價
5. **quiz_results** - 測驗結果

詳細 schema 請參考 `db/schema.sql`

## 快速開始

### 1. 安裝依賴

```bash
npm install
```

### 2. 設定環境變數

```bash
cp .env.example .env.local
```

編輯 `.env.local`：
```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/edu_pathfinder
```

### 3. 建立資料庫

```bash
# 建立 PostgreSQL 資料庫
createdb edu_pathfinder

# 執行 schema
psql -d edu_pathfinder -f db/schema.sql
```

### 4. 啟動開發伺服器

```bash
npm run dev
```

開啟 [http://localhost:3000](http://localhost:3000)

## 測驗題目設計

### 模組一：基本資訊（2題）
- Q1: 目前學歷階段
- Q2: 升學目標

### 模組二：學習現況（4題）
- Q3: 成績區間
- Q4: 弱項科目（複選，最多3個）
- Q5: 目前學習方式
- Q6: 每週可投入時間

### 模組三：學習風格偏好（4題）
- Q7: 學習方式偏好
- Q8: 班級人數偏好
- Q9: 線上/實體偏好
- Q10: 課表彈性偏好

### 模組四：目標與動機（3題）
- Q11: 目標學校/科系
- Q12: 距離考試時間
- Q13: 月預算

### 模組五：價值觀排序（3題）
- Q14: 選擇因素排序（排序前3）
- Q15: 最怕遇到的問題（複選，最多2個）
- Q16: 決策因素

## 計分邏輯

### 學習風格標籤

```javascript
{
  structured: 0-100,  // 結構化學習偏好
  interactive: 0-100, // 互動式學習偏好
  selfPaced: 0-100    // 自主學習偏好
}
```

### 預算敏感度

- `low`: 月預算 < 5,000 或價格排前三
- `medium`: 月預算 5,000-15,000
- `high`: 月預算 > 15,000 或看效果

### 時間壓力

- `intense`: 距考試 < 6 個月
- `moderate`: 距考試 6-12 個月
- `relaxed`: 距考試 > 1 年

## 與活動大師共用技術

| 項目 | 活動大師 | 升學大師 | 共用程度 |
|------|:--------:|:--------:|:--------:|
| 前端框架 | Next.js | Next.js | 100% |
| 後端架構 | Node.js | Node.js | 100% |
| 資料庫 | PostgreSQL | PostgreSQL | 100% |
| UI 組件 | shadcn/ui | shadcn/ui | 80% |
| 評價系統 | 有 | 有 | 70% |

## 部署

### Vercel (推薦)

```bash
vercel deploy
```

### Docker

```bash
docker build -t edu-pathfinder .
docker run -p 3000:3000 edu-pathfinder
```

## 授權

MIT

---

**GitHub**: https://github.com/2015hdwl-Claw/edu-pathfinder
