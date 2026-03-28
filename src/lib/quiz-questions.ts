// ============================================
// 升學路徑測驗 - 16 題題庫
// ============================================

import { QuizQuestion } from '@/types';

export const quizQuestions: QuizQuestion[] = [
  // ============================================
  // 模組一：基本資訊（2題）
  // ============================================
  {
    id: 'q1',
    module: 1,
    moduleName: '基本資訊',
    order: 1,
    question: '你目前就讀？',
    type: 'single',
    required: true,
    options: [
      { id: 'q1_opt1', text: '國中', value: 'junior_high' },
      { id: 'q1_opt2', text: '高中', value: 'senior_high' },
      { id: 'q1_opt3', text: '大學', value: 'university' },
      { id: 'q1_opt4', text: '已畢業/工作中', value: 'graduated' },
      { id: 'q1_opt5', text: '其他', value: 'other', hasInput: true },
    ],
  },
  {
    id: 'q2',
    module: 1,
    moduleName: '基本資訊',
    order: 2,
    question: '你的升學目標是？',
    type: 'single',
    required: true,
    options: [
      { id: 'q2_opt1', text: '高中（會考）', value: 'high_school_cap' },
      { id: 'q2_opt2', text: '大學（學測/指考）', value: 'university_gs' },
      { id: 'q2_opt3', text: '研究所', value: 'graduate' },
      { id: 'q2_opt4', text: '轉學考', value: 'transfer' },
      { id: 'q2_opt5', text: '留學', value: 'study_abroad' },
      { id: 'q2_opt6', text: '還不確定', value: 'unsure' },
    ],
  },

  // ============================================
  // 模組二：學習現況（4題）
  // ============================================
  {
    id: 'q3',
    module: 2,
    moduleName: '學習現況',
    order: 3,
    question: '你覺得自己目前成績大約在哪個區間？',
    type: 'single',
    required: true,
    options: [
      { id: 'q3_opt1', text: '前 10%', value: 'top_10' },
      { id: 'q3_opt2', text: '10-30%', value: 'top_30' },
      { id: 'q3_opt3', text: '30-50%', value: 'mid_50' },
      { id: 'q3_opt4', text: '50-70%', value: 'mid_70' },
      { id: 'q3_opt5', text: '後 30%', value: 'bottom_30' },
    ],
  },
  {
    id: 'q4',
    module: 2,
    moduleName: '學習現況',
    order: 4,
    question: '哪些科目讓你最頭痛？（可複選，最多3個）',
    type: 'multiple',
    maxSelect: 3,
    required: true,
    options: [
      { id: 'q4_opt1', text: '國文', value: 'chinese' },
      { id: 'q4_opt2', text: '英文', value: 'english' },
      { id: 'q4_opt3', text: '數學', value: 'math' },
      { id: 'q4_opt4', text: '物理', value: 'physics' },
      { id: 'q4_opt5', text: '化學', value: 'chemistry' },
      { id: 'q4_opt6', text: '生物', value: 'biology' },
      { id: 'q4_opt7', text: '歷史', value: 'history' },
      { id: 'q4_opt8', text: '地理', value: 'geography' },
      { id: 'q4_opt9', text: '公民', value: 'civics' },
      { id: 'q4_opt10', text: '其他', value: 'other', hasInput: true },
    ],
  },
  {
    id: 'q5',
    module: 2,
    moduleName: '學習現況',
    order: 5,
    question: '你目前的學習方式是？',
    type: 'single',
    required: true,
    options: [
      { id: 'q5_opt1', text: '完全自學', value: 'self_study' },
      { id: 'q5_opt2', text: '學校上課為主', value: 'school_main' },
      { id: 'q5_opt3', text: '有補習', value: 'cram_school' },
      { id: 'q5_opt4', text: '有家教', value: 'tutor' },
      { id: 'q5_opt5', text: '混合以上', value: 'mixed' },
    ],
  },
  {
    id: 'q6',
    module: 2,
    moduleName: '學習現況',
    order: 6,
    question: '你一週可以投入多少時間在升學準備？',
    type: 'single',
    required: true,
    options: [
      { id: 'q6_opt1', text: '少於 5 小時', value: 'lt_5h' },
      { id: 'q6_opt2', text: '5-10 小時', value: '5_10h' },
      { id: 'q6_opt3', text: '10-20 小時', value: '10_20h' },
      { id: 'q6_opt4', text: '20-30 小時', value: '20_30h' },
      { id: 'q6_opt5', text: '超過 30 小時', value: 'gt_30h' },
    ],
  },

  // ============================================
  // 模組三：學習風格偏好（4題）
  // ============================================
  {
    id: 'q7',
    module: 3,
    moduleName: '學習風格偏好',
    order: 7,
    question: '你喜歡怎樣的學習方式？',
    type: 'single',
    required: true,
    options: [
      { id: 'q7_opt1', text: '老師講課，我負責聽和抄筆記', value: 'lecture' },
      { id: 'q7_opt2', text: '互動式討論，大家一起思考', value: 'discussion' },
      { id: 'q7_opt3', text: '動手實作，邊做邊學', value: 'hands_on' },
      { id: 'q7_opt4', text: '看影片/閱讀，自己消化', value: 'self_paced' },
      { id: 'q7_opt5', text: '不確定，都可以', value: 'unsure' },
    ],
  },
  {
    id: 'q8',
    module: 3,
    moduleName: '學習風格偏好',
    order: 8,
    question: '你喜歡怎樣的上課環境？',
    type: 'single',
    required: true,
    options: [
      { id: 'q8_opt1', text: '大班制（20人以上），有競爭感', value: 'large_class' },
      { id: 'q8_opt2', text: '小班制（6-10人），有互動', value: 'small_class' },
      { id: 'q8_opt3', text: '超小班（2-5人），高度關注', value: 'mini_class' },
      { id: 'q8_opt4', text: '一對一，完全客製', value: 'one_on_one' },
      { id: 'q8_opt5', text: '沒特別偏好', value: 'no_preference' },
    ],
  },
  {
    id: 'q9',
    module: 3,
    moduleName: '學習風格偏好',
    order: 9,
    question: '你偏好線上還是實體課程？',
    type: 'single',
    required: true,
    options: [
      { id: 'q9_opt1', text: '一定要實體，需要學習氛圍', value: 'offline_must' },
      { id: 'q9_opt2', text: '偏好實體，但線上也可接受', value: 'offline_prefer' },
      { id: 'q9_opt3', text: '都可以，看課程品質', value: 'both' },
      { id: 'q9_opt4', text: '偏好線上，省交通時間', value: 'online_prefer' },
      { id: 'q9_opt5', text: '一定要線上，時間要彈性', value: 'online_must' },
    ],
  },
  {
    id: 'q10',
    module: 3,
    moduleName: '學習風格偏好',
    order: 10,
    question: '你喜歡固定課表還是彈性安排？',
    type: 'single',
    required: true,
    options: [
      { id: 'q10_opt1', text: '固定課表，有規律感', value: 'fixed_must' },
      { id: 'q10_opt2', text: '偏好固定，但偶爾可調整', value: 'fixed_prefer' },
      { id: 'q10_opt3', text: '都可以', value: 'both' },
      { id: 'q10_opt4', text: '偏好彈性，自己安排進度', value: 'flexible_prefer' },
      { id: 'q10_opt5', text: '完全彈性，時間不固定', value: 'flexible_must' },
    ],
  },

  // ============================================
  // 模組四：目標與動機（3題）
  // ============================================
  {
    id: 'q11',
    module: 4,
    moduleName: '目標與動機',
    order: 11,
    question: '你有明確的目標學校或科系嗎？',
    type: 'single',
    required: true,
    options: [
      { id: 'q11_opt1', text: '有明確目標', value: 'clear', hasInput: true },
      { id: 'q11_opt2', text: '有幾個選項，還在猶豫', value: 'considering' },
      { id: 'q11_opt3', text: '大概有方向，但不明確', value: 'vague' },
      { id: 'q11_opt4', text: '完全還沒想法', value: 'no_idea' },
    ],
  },
  {
    id: 'q12',
    module: 4,
    moduleName: '目標與動機',
    order: 12,
    question: '距離你的目標考試還有多久？',
    type: 'single',
    required: true,
    options: [
      { id: 'q12_opt1', text: '少於 3 個月', value: 'lt_3m' },
      { id: 'q12_opt2', text: '3-6 個月', value: '3_6m' },
      { id: 'q12_opt3', text: '6-12 個月', value: '6_12m' },
      { id: 'q12_opt4', text: '1-2 年', value: '1_2y' },
      { id: 'q12_opt5', text: '超過 2 年', value: 'gt_2y' },
    ],
  },
  {
    id: 'q13',
    module: 4,
    moduleName: '目標與動機',
    order: 13,
    question: '你願意每月投入多少預算在升學準備？',
    type: 'single',
    required: true,
    options: [
      { id: 'q13_opt1', text: '少於 3,000 元', value: 'lt_3k' },
      { id: 'q13_opt2', text: '3,000-5,000 元', value: '3_5k' },
      { id: 'q13_opt3', text: '5,000-8,000 元', value: '5_8k' },
      { id: 'q13_opt4', text: '8,000-15,000 元', value: '8_15k' },
      { id: 'q13_opt5', text: '超過 15,000 元', value: 'gt_15k' },
      { id: 'q13_opt6', text: '不確定，看效果', value: 'depends' },
    ],
  },

  // ============================================
  // 模組五：價值觀排序（3題）
  // ============================================
  {
    id: 'q14',
    module: 5,
    moduleName: '價值觀排序',
    order: 14,
    question: '選擇補習班/家教時，你最看重什麼？（排序前3）',
    type: 'ranking',
    required: true,
    options: [
      { id: 'q14_opt1', text: '價格合理', value: 'price' },
      { id: 'q14_opt2', text: '師資優秀', value: 'teacher' },
      { id: 'q14_opt3', text: '交通方便', value: 'location' },
      { id: 'q14_opt4', text: '班級人數少', value: 'class_size' },
      { id: 'q14_opt5', text: '口碑好', value: 'reputation' },
      { id: 'q14_opt6', text: '成功率高', value: 'success_rate' },
      { id: 'q14_opt7', text: '課表彈性', value: 'flexibility' },
      { id: 'q14_opt8', text: '環境舒適', value: 'environment' },
    ],
  },
  {
    id: 'q15',
    module: 5,
    moduleName: '價值觀排序',
    order: 15,
    question: '你最怕遇到的問題是？（可複選，最多2個）',
    type: 'multiple',
    maxSelect: 2,
    required: true,
    options: [
      { id: 'q15_opt1', text: '繳了錢發現不適合', value: 'waste_money' },
      { id: 'q15_opt2', text: '老師教法聽不懂', value: 'teaching_style' },
      { id: 'q15_opt3', text: '同學程度差異太大', value: 'level_gap' },
      { id: 'q15_opt4', text: '上課時間無法配合', value: 'schedule' },
      { id: 'q15_opt5', text: '成績沒有進步', value: 'no_progress' },
      { id: 'q15_opt6', text: '服務態度差', value: 'bad_service' },
    ],
  },
  {
    id: 'q16',
    module: 5,
    moduleName: '價值觀排序',
    order: 16,
    question: '如果朋友問你為什麼選某個補習班，你會說？',
    type: 'single',
    required: true,
    options: [
      { id: 'q16_opt1', text: '「因為很多人推薦」', value: 'popular' },
      { id: 'q16_opt2', text: '「因為成績真的有進步」', value: 'progress' },
      { id: 'q16_opt3', text: '「因為老師教得好」', value: 'teacher_good' },
      { id: 'q16_opt4', text: '「因為價格合理」', value: 'price_good' },
      { id: 'q16_opt5', text: '「因為離家近」', value: 'location_good' },
      { id: 'q16_opt6', text: '「因為時間配合度高」', value: 'schedule_good' },
    ],
  },
];

// 模組名稱對照
export const moduleNames: Record<number, string> = {
  1: '基本資訊',
  2: '學習現況',
  3: '學習風格偏好',
  4: '目標與動機',
  5: '價值觀排序',
};

// 模組題數
export const moduleQuestionCounts: Record<number, number> = {
  1: 2,
  2: 4,
  3: 4,
  4: 3,
  5: 3,
};
