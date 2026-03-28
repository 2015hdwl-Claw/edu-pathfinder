import { NextRequest, NextResponse } from 'next/server';
import { Review, ApiResponse, PaginatedResponse } from '@/types';

// 模擬評價資料
const mockReviews: Review[] = [
  {
    id: 'review_001',
    providerId: 'cram_001',
    serviceId: 'course_001',
    userId: 'user_123',
    rating: {
      overall: 5,
      teachingQuality: 5,
      environment: 4,
      value: 5,
      communication: 5,
    },
    content: {
      title: '小班制真的很有幫助！',
      pros: [
        '老師會針對每個人的弱點加強',
        '班上同學程度差不多，不會跟不上',
        '每週模擬考能清楚看到進步',
      ],
      cons: ['教室稍微小了一點'],
      detailedReview:
        '之前在大班制的補習班完全跟不上，換到這裡後，老師會注意到我不懂的地方，主動停下來解釋。三個月後學測英文從11級分進步到14級分，真的很感謝！',
    },
    context: {
      courseTaken: '高中學測英文衝刺班',
      studyPeriod: '2025年9月-12月',
      goalAchieved: true,
      wouldRecommend: true,
    },
    verification: {
      isVerifiedPurchase: true,
      verifiedAt: '2026-01-15T00:00:00Z',
    },
    helpful: {
      count: 23,
      users: ['user_456', 'user_789'],
    },
    response: {
      providerReply:
        '謝謝同學的回饋！很高興看到你的進步，這也是我們堅持小班制的原因。關於教室空間，我們已經在規劃擴點了！',
      repliedAt: '2026-01-16T00:00:00Z',
    },
    createdAt: '2026-01-15T00:00:00Z',
    updatedAt: '2026-01-15T00:00:00Z',
  },
];

// GET /api/reviews - 取得評價列表
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    const providerId = searchParams.get('providerId');
    const serviceId = searchParams.get('serviceId');
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');
    const sortBy = searchParams.get('sortBy') || 'created_at';
    const sortOrder = searchParams.get('sortOrder') || 'desc';

    // 篩選
    let filtered = [...mockReviews];
    
    if (providerId) {
      filtered = filtered.filter(r => r.providerId === providerId);
    }
    if (serviceId) {
      filtered = filtered.filter(r => r.serviceId === serviceId);
    }

    // 排序
    filtered.sort((a, b) => {
      if (sortBy === 'rating_overall') {
        const diff = b.rating.overall - a.rating.overall;
        return sortOrder === 'desc' ? diff : -diff;
      }
      if (sortBy === 'helpful_count') {
        const diff = b.helpful.count - a.helpful.count;
        return sortOrder === 'desc' ? diff : -diff;
      }
      // 預設按時間排序
      const aTime = new Date(a.createdAt).getTime();
      const bTime = new Date(b.createdAt).getTime();
      return sortOrder === 'desc' ? bTime - aTime : aTime - bTime;
    });

    // 分頁
    const total = filtered.length;
    const totalPages = Math.ceil(total / limit);
    const startIndex = (page - 1) * limit;
    const paginatedData = filtered.slice(startIndex, startIndex + limit);

    const response: PaginatedResponse<Review> = {
      data: paginatedData,
      pagination: {
        page,
        limit,
        total,
        totalPages,
      },
    };

    return NextResponse.json<ApiResponse<PaginatedResponse<Review>>>({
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

// POST /api/reviews - 提交評價
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // TODO: 驗證輸入
    // TODO: 檢查是否為真實消費者
    // TODO: 寫入資料庫

    const newReview: Review = {
      id: `review_${Date.now()}`,
      providerId: body.providerId,
      serviceId: body.serviceId,
      userId: body.userId,
      rating: body.rating,
      content: body.content,
      context: body.context || {},
      verification: {
        isVerifiedPurchase: false,
      },
      helpful: {
        count: 0,
        users: [],
      },
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    return NextResponse.json<ApiResponse<Review>>(
      { success: true, data: newReview },
      { status: 201 }
    );
  } catch (error) {
    return NextResponse.json<ApiResponse<null>>(
      { success: false, error: 'Failed to create review' },
      { status: 500 }
    );
  }
}
