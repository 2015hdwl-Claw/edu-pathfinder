import { NextRequest, NextResponse } from 'next/server';
import { Service, ApiResponse, PaginatedResponse } from '@/types';

// 模擬服務資料
const mockServices: Service[] = [
  {
    id: 'course_001',
    providerId: 'cram_001',
    name: '高中學測英文衝刺班',
    description: '針對學測設計的英文衝刺課程，包含閱讀、寫作、聽力三大模組。每週6小時，共12週。',
    type: 'course',
    details: {
      subjects: ['英文'],
      level: '高中',
      targetExam: '學測',
      format: 'offline',
      classSize: '6-10',
      duration: {
        hoursPerWeek: 6,
        totalWeeks: 12,
      },
      schedule: {
        days: ['tue', 'thu', 'sat'],
        timeSlots: ['19:00-21:00', '14:00-16:00'],
      },
    },
    pricing: {
      amount: 6000,
      unit: 'month',
      earlyBirdDiscount: 0.9,
      includes: ['教材', '模擬考', '錄影複習'],
    },
    features: [
      '小班制，老師能關注每位學生',
      '每週模擬考試追蹤進度',
      '提供線上錄影複習',
      '免費試聽一堂',
    ],
    highlights: ['2025學測均標進步2級分', '80%學生達前標以上'],
    instructors: [
      {
        id: 'inst_001',
        name: '陳老師',
        title: '教學總監',
        experienceYears: 10,
        specialty: '英文閱讀與寫作',
      },
      {
        id: 'inst_002',
        name: '林老師',
        title: '資深教師',
        experienceYears: 6,
        specialty: '英文聽力與口說',
      },
    ],
    rating: {
      average: 4.8,
      count: 67,
    },
    enrollment: {
      currentStudents: 18,
      maxStudents: 24,
      status: 'enrolling',
    },
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-03-29T00:00:00Z',
  },
];

// GET /api/services - 取得服務列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const providerId = searchParams.get('providerId');
    const type = searchParams.get('type');
    const subject = searchParams.get('subject');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    // 篩選
    let filtered = [...mockServices];
    
    if (providerId) {
      filtered = filtered.filter(s => s.providerId === providerId);
    }
    if (type) {
      filtered = filtered.filter(s => s.type === type);
    }
    if (subject) {
      filtered = filtered.filter(s => 
        s.details.subjects.includes(subject)
      );
    }

    // 分頁
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedData = filtered.slice(startIndex, startIndex + limit);

    const response: PaginatedResponse<Service> = {
      data: paginatedData,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };

    return NextResponse.json<ApiResponse<PaginatedResponse<Service>>>({
      success: true,
      data: response,
    });
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}
