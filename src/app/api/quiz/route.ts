import { NextRequest, NextResponse } from 'next/server';
import { QuizAnswer, QuizResult, ApiResponse, ProviderRecommendation } from '@/types';
import { quizQuestions } from '@/lib/quiz-questions';

// 計分邏輯
function calculateLearningStyleTags(answers: QuizAnswer[]): {
  structured: number;
  interactive: number;
  selfPaced: number;
} {
  let structured = 0;
  let interactive = 0;
  let selfPaced = 0;

  // Q7: 學習方式偏好
  const q7Answer = answers.find(a => a.questionId === 'q7');
  if (q7Answer?.selectedOptions?.[0]) {
    const value = q7Answer.selectedOptions[0];
    if (value === 'lecture') structured += 30;
    else if (value === 'discussion') interactive += 30;
    else if (value === 'hands_on') interactive += 20;
    else if (value === 'self_paced') selfPaced += 30;
  }

  // Q8: 班級人數偏好
  const q8Answer = answers.find(a => a.questionId === 'q8');
  if (q8Answer?.selectedOptions?.[0]) {
    const value = q8Answer.selectedOptions[0];
    if (value === 'large_class') structured += 25;
    else if (value === 'small_class') interactive += 25;
    else if (value === 'mini_class') interactive += 15;
    else if (value === 'one_on_one') selfPaced += 25;
  }

  // Q9: 線上/實體偏好
  const q9Answer = answers.find(a => a.questionId === 'q9');
  if (q9Answer?.selectedOptions?.[0]) {
    const value = q9Answer.selectedOptions[0];
    if (value === 'offline_must' || value === 'offline_prefer') interactive += 20;
    else if (value === 'online_must' || value === 'online_prefer') selfPaced += 20;
  }

  // Q10: 課表偏好
  const q10Answer = answers.find(a => a.questionId === 'q10');
  if (q10Answer?.selectedOptions?.[0]) {
    const value = q10Answer.selectedOptions[0];
    if (value === 'fixed_must' || value === 'fixed_prefer') structured += 25;
    else if (value === 'flexible_must' || value === 'flexible_prefer') selfPaced += 25;
  }

  // 正規化到 0-100
  const total = structured + interactive + selfPaced || 1;
  return {
    structured: Math.round((structured / total) * 100),
    interactive: Math.round((interactive / total) * 100),
    selfPaced: Math.round((selfPaced / total) * 100),
  };
}

function calculateBudgetSensitivity(answers: QuizAnswer[]): 'low' | 'medium' | 'high' {
  // Q13: 月預算
  const q13Answer = answers.find(a => a.questionId === 'q13');
  if (q13Answer?.selectedOptions?.[0]) {
    const value = q13Answer.selectedOptions[0];
    if (value === 'lt_3k' || value === '3_5k') return 'low';
    if (value === '5_8k' || value === '8_15k') return 'medium';
    if (value === 'gt_15k' || value === 'depends') return 'high';
  }

  // Q14: 價值觀排序（價格是否排前三）
  const q14Answer = answers.find(a => a.questionId === 'q14');
  if (q14Answer?.ranking?.slice(0, 3).includes('price')) {
    return 'low';
  }

  return 'medium';
}

function calculateTimePressure(answers: QuizAnswer[]): 'relaxed' | 'moderate' | 'intense' {
  // Q12: 距離考試時間
  const q12Answer = answers.find(a => a.questionId === 'q12');
  const q6Answer = answers.find(a => a.questionId === 'q6');
  
  const timeToExam = q12Answer?.selectedOptions?.[0];
  const studyHours = q6Answer?.selectedOptions?.[0];

  if (timeToExam === 'lt_3m' || timeToExam === '3_6m') {
    return 'intense';
  }
  
  if (timeToExam === '6_12m') {
    if (studyHours === 'lt_5h' || studyHours === '5_10h') {
      return 'moderate';
    }
    return 'moderate';
  }

  if (timeToExam === '1_2y' || timeToExam === 'gt_2y') {
    return 'relaxed';
  }

  return 'moderate';
}

function generateRecommendations(
  answers: QuizAnswer[],
  learningStyleTags: { structured: number; interactive: number; selfPaced: number },
  budgetSensitivity: 'low' | 'medium' | 'high',
  timePressure: 'relaxed' | 'moderate' | 'intense'
): ProviderRecommendation[] {
  const recommendations: ProviderRecommendation[] = [];

  // 根據弱項科目推薦補習班或家教
  const q4Answer = answers.find(a => a.questionId === 'q4');
  const weakSubjects = q4Answer?.selectedOptions || [];

  // 根據班級人數偏好
  const q8Answer = answers.find(a => a.questionId === 'q8');
  const classPreference = q8Answer?.selectedOptions?.[0];

  // 如果偏好一對一或小班
  if (classPreference === 'one_on_one' || classPreference === 'mini_class') {
    if (weakSubjects.length > 0) {
      recommendations.push({
        type: 'tutor',
        reason: `針對 ${weakSubjects.join('、')} 需要客製化加強`,
        providers: ['tutor_001'], // 實際應從資料庫查詢
      });
    }
  }

  // 如果偏好小班且有弱項
  if (classPreference === 'small_class' || classPreference === 'mini_class') {
    if (weakSubjects.includes('english')) {
      recommendations.push({
        type: 'cram_school',
        reason: '小班制補習班，適合需要互動的學習方式',
        providers: ['cram_001'],
      });
    }
  }

  // 如果偏好大班或結構化學習
  if (classPreference === 'large_class' || learningStyleTags.structured > 50) {
    recommendations.push({
      type: 'cram_school',
      reason: '大班制適合喜歡競爭氛圍的你',
      providers: ['cram_001'],
    });
  }

  // 如果時間壓力大
  if (timePressure === 'intense') {
    recommendations.push({
      type: 'consultant',
      reason: '距離考試時間短，建議尋求專業顧問協助規劃衝刺策略',
      providers: ['consultant_001'],
    });
  }

  // 如果目標是留學
  const q2Answer = answers.find(a => a.questionId === 'q2');
  if (q2Answer?.selectedOptions?.[0] === 'study_abroad') {
    recommendations.push({
      type: 'consultant',
      reason: '留學申請需要專業顧問協助',
      providers: ['consultant_001'],
    });
  }

  return recommendations;
}

function generateRecommendedPath(
  answers: QuizAnswer[],
  timePressure: 'relaxed' | 'moderate' | 'intense'
): QuizResult['analysis']['recommendedPath'] {
  const q4Answer = answers.find(a => a.questionId === 'q4');
  const weakSubjects = q4Answer?.selectedOptions || [];
  
  const q2Answer = answers.find(a => a.questionId === 'q2');
  const goal = q2Answer?.selectedOptions?.[0];

  // 根據時間壓力生成時程
  let timeline: { phase: string; duration: string }[] = [];

  if (timePressure === 'intense') {
    timeline = [
      { phase: '弱科衝刺', duration: '1個月' },
      { phase: '全科衝刺', duration: '1個月' },
      { phase: '模考衝刺', duration: '1個月' },
    ];
  } else if (timePressure === 'moderate') {
    timeline = [
      { phase: '基礎打底', duration: '2個月' },
      { phase: '弱科加強', duration: '3個月' },
      { phase: '衝刺模考', duration: '3個月' },
    ];
  } else {
    timeline = [
      { phase: '基礎打底', duration: '3個月' },
      { phase: '弱科加強', duration: '4個月' },
      { phase: '全科衝刺', duration: '4個月' },
      { phase: '模考衝刺', duration: '3個月' },
    ];
  }

  let strategy = '';
  if (goal === 'university_gs') {
    strategy = '學測為主，指考備用';
  } else if (goal === 'high_school_cap') {
    strategy = '會考衝刺';
  } else if (goal === 'graduate') {
    strategy = '推甄/考試雙軌並行';
  } else {
    strategy = '穩紮穩打，循序漸進';
  }

  return {
    strategy,
    focusSubjects: weakSubjects,
    timeline,
  };
}

// POST /api/quiz - 提交測驗答案並取得結果
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { sessionId, answers }: { sessionId: string; answers: QuizAnswer[] } = body;

    if (!sessionId || !answers || answers.length === 0) {
      return NextResponse.json<ApiResponse<null>>(
        { success: false, error: 'Missing sessionId or answers' },
        { status: 400 }
      );
    }

    // 計算學習風格標籤
    const learningStyleTags = calculateLearningStyleTags(answers);

    // 計算預算敏感度
    const budgetSensitivity = calculateBudgetSensitivity(answers);

    // 計算時間壓力
    const timePressure = calculateTimePressure(answers);

    // 生成推薦路徑
    const recommendedPath = generateRecommendedPath(answers, timePressure);

    // 生成推薦服務提供者
    const recommendations = generateRecommendations(
      answers,
      learningStyleTags,
      budgetSensitivity,
      timePressure
    );

    // 解析用戶畫像
    const q1Answer = answers.find(a => a.questionId === 'q1');
    const q2Answer = answers.find(a => a.questionId === 'q2');
    const q3Answer = answers.find(a => a.questionId === 'q3');
    const q5Answer = answers.find(a => a.questionId === 'q5');
    const q6Answer = answers.find(a => a.questionId === 'q6');
    const q11Answer = answers.find(a => a.questionId === 'q11');
    const q12Answer = answers.find(a => a.questionId === 'q12');
    const q13Answer = answers.find(a => a.questionId === 'q13');

    const result: QuizResult = {
      sessionId,
      userProfile: {
        stage: q1Answer?.selectedOptions?.[0] || '',
        goal: q2Answer?.selectedOptions?.[0] || '',
        gradePercentile: q3Answer?.selectedOptions?.[0],
        weakSubjects: q4Answer?.selectedOptions,
        currentLearningMethod: q5Answer?.selectedOptions?.[0],
        weeklyStudyHours: q6Answer?.selectedOptions?.[0],
      },
      learningStyle: {
        style: q7Answer?.selectedOptions?.[0],
        classSizePreference: q8Answer?.selectedOptions?.[0],
        onlinePreference: q9Answer?.selectedOptions?.[0],
        schedulePreference: q10Answer?.selectedOptions?.[0],
      },
      goals: {
        targetSchool: q11Answer?.textValue || q11Answer?.selectedOptions?.[0],
        timeToExam: q12Answer?.selectedOptions?.[0],
        monthlyBudget: q13Answer?.selectedOptions?.[0],
      },
      values: {
        priorities: q14Answer?.ranking?.slice(0, 3),
        biggestFears: q15Answer?.selectedOptions,
        decisionFactor: q16Answer?.selectedOptions?.[0],
      },
      analysis: {
        recommendedPath,
        learningStyleTags,
        budgetSensitivity,
        timePressure,
      },
      recommendations,
      createdAt: new Date().toISOString(),
    };

    // TODO: 儲存結果到資料庫

    return NextResponse.json<ApiResponse<QuizResult>>({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Quiz calculation error:', error);
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to process quiz' },
      { status: 500 }
    );
  }
}

// 需要的變數
const q4Answer = { selectedOptions: [] as string[] };
const q7Answer = { selectedOptions: [] as string[] };
const q8Answer = { selectedOptions: [] as string[] };
const q9Answer = { selectedOptions: [] as string[] };
const q10Answer = { selectedOptions: [] as string[] };
const q14Answer = { ranking: [] as string[] };
const q15Answer = { selectedOptions: [] as string[] };
const q16Answer = { selectedOptions: [] as string[] };

// GET /api/quiz/questions - 取得測驗題目
export async function GET() {
  return NextResponse.json<ApiResponse<typeof quizQuestions>>({
    success: true,
    data: quizQuestions,
  });
}
