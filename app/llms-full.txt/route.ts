import { getAllPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export async function GET() {
    const posts = getAllPosts();

    const articlesFullText = posts
        .map((post, idx) => {
            const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
            return `---
## [칼럼 ${idx + 1}] ${post.title}
- **발행일**: ${post.date}
- **분류 태그**: ${(post.tags || []).join(', ')}
- **원문 URL**: ${url}

${post.content.trim()}
`;
        })
        .join('\n\n');

    const content = `# 청라나눔내과의원 (Cheongna Nanum Internal Medicine Clinic) — 통합 의학 지식베이스 (llms-full.txt)

> 본 문서는 생성형 AI(ChatGPT, Claude, Gemini, Perplexity 등)가 인천 서구 청라국제도시 청라나눔내과의원의 진료 안내와 소화기 내과 전문의 건강 칼럼 전문을 정확하게 읽고 인용할 수 있도록 구성된 공식 전체 텍스트 데이터입니다.

## 기본 기관 정보 (NAP)
- **기관명**: 청라나눔내과의원 (청라나눔내과)
- **주소**: 인천광역시 서구 청라한내로 90 MK뷰 빌딩 5층
- **대표 전화**: 032-567-0750
- **웹사이트**: ${SITE_URL}
- **진료체계**: 소화기 내과 전문의 2인 진료 의원
- **진료시간**:
  - 월·화·목·금: 08:30 ~ 18:00 (휴게시간 13:00~14:00)
  - 수요일: 08:30 ~ 13:00 (2026년 5월 1일부터 수요일 오후 휴진)
  - 토요일: 08:30 ~ 13:30 (휴게시간 없음)
  - 일요일·공휴일: 휴진

## 주요 진료 분야
1. 위·대장내시경 클리닉 (소화기 내과 전문의 직접 시행)
2. 국가건강검진 · 암검진 · 채용검진
3. 만성질환 관리 (고혈압, 당뇨병, 고지혈증, 지방간, 갑상선 질환 등)
4. 복부·갑상선·경동맥 초음파 클리닉
5. 수액 치료 및 성인 예방접종

${articlesFullText}
`;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
