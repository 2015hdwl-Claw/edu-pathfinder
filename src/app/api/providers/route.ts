import { NextRequest, NextResponse } from 'next/server';
import { Provider, ApiResponse, PaginatedResponse } from '@/types';

// 模擬資料庫（實際專案應使用 PostgreSQL）
const mockProviders: Provider[] = [
  {
    id: 'cram_001',
    type: 'cram_school',
    name: '北車英文小班',
    description: '專注於高中英文小班教學，每班最多8人，強調互動式學習和個人化關注。創立於2015年，累積超過1000位學生。',
    logo: '/images/providers/cram_001_logo.png',
    coverImage: '/images/providers/cram_001_cover.jpg',
    phone: '02-2311-1234',
    email: 'contact@englishclass.com',
    website: 'https://englishclass.com',
    line: '@englishclass',
    address: {
      city: '台北市',
      district: '中正區',
      street: '南陽街15號3樓',
      lat: 25.045,
      lng: 121.517,
    },
    profile: {
      establishedYear: 2015,
      studentCount: 1200,
      teacherCount: 8,
      certifications: ['台北市政府教育局立案'],
      awards: ['2020年家長最推薦補習班'],
    },
    specialties: {
      subjects: ['英文'],
      levels: ['高中'],
      exams: ['學測', '指考', '多益'],
      goals: ['升學', '檢定'],
    },
    pricing: {
      range: { min: 5000, max: 8000 },
      unit: 'month',
    },
    rating: {
      average: 4.8,
      count: 156,
      breakdown: {
        fiveStar: 120,
        fourStar: 28,
        threeStar: 6,
        twoStar: 2,
        oneStar: 0,
      },
    },
    verification: {
      status: 'verified',
      verifiedAt: '2026-03-01T00:00:00Z',
      documents: ['立案證書', '稅籍登記'],
    },
    createdAt: '2026-03-01T00:00:00Z',
    updatedAt: '2026-03-29T00:00:00Z',
  },
  {
    id: 'tutor_001',
    type: 'tutor',
    name: '王老師',
    description: '台大數學系畢業，5年家教經驗。擅長將複雜觀念簡單化，特別適合數學恐懼症的學生。可到府教學或線上授課。',
    coverImage: '/images/providers/tutor_001_cover.jpg',
    phone: '0912-345-678',
    email: 'teacher.wang@email.com',
    line: 'teacherwang123',
    address: {
      city: '台北市',
      district: '大安區',
      lat: 25.033,
      lng: 121.543,
    },
    profile: {
      studentCount: 80,
      teacherCount: 1,
      certifications: ['台大數學系學士'],
      awards: [],
    },
    specialties: {
      subjects: ['數學'],
      levels: ['國中', '高中'],
      exams: ['會考', '學測', '指考'],
      goals: ['升學', '補救教學'],
    },
    pricing: {
      range: { min: 800, max: 1000 },
      unit: 'hour',
    },
    rating: {
      average: 4.9,
      count: 42,
      breakdown: {
        fiveStar: 38,
        fourStar: 3,
        threeStar: 1,
        twoStar: 0,
        oneStar: 0,
      },
    },
    verification: {
      status: 'verified',
      verifiedAt: '2026-02-15T00:00:00Z',
      documents: ['學歷證明', '身分證'],
    },
    createdAt: '2026-02-15T00:00:00Z',
    updatedAt: '2026-03-29T00:00:00Z',
  },
  {
    id: 'consultant_001',
    type: 'consultant',
    name: '學涯顧問工作室',
    description: '專精於大學申請、留學規劃、生涯探索。提供一對一諮詢、申請文件潤飾、模擬面試等服務。顧問團隊皆有海外留學經驗。',
    logo: '/images/providers/consultant_001_logo.png',
    coverImage: '/images/providers/consultant_001_cover.jpg',
    phone: '02-2700-9876',
    email: 'hello@careersconsulting.com',
    website: 'https://careersconsulting.com',
    line: '@career_guide',
    address: {
      city: '台北市',
      district: '信義區',
      street: '信義路五段100號',
      lat: 25.033,
      lng: 121.564,
    },
    profile: {
      establishedYear: 2018,
      studentCount: 500,
      teacherCount: 4,
      certifications: [],
      awards: ['2024年最佳留學顧問服務'],
    },
    specialties: {
      subjects: [],
      levels: ['高中', '大學'],
      exams: ['學測申請', '研究所推甄', '留學申請'],
      goals: ['升學', '留學', '生涯規劃'],
    },
    pricing: {
      range: { min: 3000, max: 15000 },
      unit: 'course',
    },
    rating: {
      average: 4.7,
      count: 89,
      breakdown: {
        fiveStar: 68,
        fourStar: 15,
        threeStar: 4,
        twoStar: 1,
        oneStar: 1,
      },
    },
    verification: {
      status: 'verified',
      verifiedAt: '2026-01-20T00:00:00Z',
      documents: ['公司登記', '顧問學經歷證明'],
    },
    createdAt: '2026-01-20T00:00:00Z',
    updatedAt: '2026-03-29T00:00:00Z',
  },
];

// GET /api/providers - 取得服務提供者列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // 解析查詢參數
    const type = searchParams.get('type') as 'cram_school' | 'consultant' | 'tutor' | null;
    const city = searchParams.get('city');
    const subject = searchParams.get('subject');
    const exam = searchParams.get('exam');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const sortBy = searchParams.get('sortBy') || 'rating_average';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    // 篩選
    let filtered = [...mockProviders];
    
    if (type) {
      filtered = filtered.filter(p => p.type === type);
    }
    if (city) {
      filtered = filtered.filter(p => 
        p.address?.city?.includes(city)
      );
    }
    if (subject) {
      filtered = filtered.filter(p => 
        p.specialties.subjects.includes(subject)
      );
    }
    if (exam) {
      filtered = filtered.filter(p => 
        p.specialties.exams.includes(exam)
      );
    }

    // 排序
    filtered.sort((a, b) => {
      let aVal: number, bVal: number;
      
      if (sortBy === 'rating_average') {
        aVal = a.rating.average;
        bVal = b.rating.average;
      } else if (sortBy === 'rating_count') {
        aVal = a.rating.count;
        bVal = b.rating.count;
      } else if (sortBy === 'price_min') {
        aVal = a.pricing.range.min || 0;
        bVal = b.pricing.range.min || 0;
      } else {
        aVal = 0;
        bVal = 0;
      }
      
      return sortOrder === 'desc' ? bVal - aVal : aVal - bVal;
    });

    // 分頁
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedData = filtered.slice(startIndex, startIndex + limit);

    const response: PaginatedResponse<Provider> = {
      data: paginatedData,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };

    return NextResponse.json<ApiResponse<PaginatedResponse<Provider>>>({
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

// POST /api/providers - 建立服務提供者
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // TODO: 驗證輸入
    // TODO: 寫入資料庫
    
    const newProvider: Provider = {
      id: `provider_${Date.now()}`,
      ...body,
      rating: {
        average: 0,
        count: 0,
        breakdown: {
          fiveStar: 0,
          fourStar: 0,
          threeStar: 0,
          twoStar: 0,
          oneStar: 0,
        },
      },
      verification: {
        status: 'pending',
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json<ApiResponse<Provider>>(
      { success: true, data: newProvider },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to create provider' },
      { status: 500 }
    );
  }
}
