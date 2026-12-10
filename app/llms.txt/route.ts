import { getAllPosts } from '@/lib/blog';
import { SITE_URL } from '@/lib/constants';

export const dynamic = 'force-static';

export async function GET() {
    const posts = getAllPosts();

    const postListMd = posts
        .map((post) => {
            const url = `${SITE_URL}/blog/${encodeURIComponent(post.slug)}`;
            const summary = post.description && post.description !== post.title
                ? ` — ${post.description}`
                : '';
            return `- [${post.title}](${url}) (${post.date})${summary}`;
        })
        .join('\n');

    const content = `# 청라나눔내과의원 (Cheongna Nanum Internal Medicine Clinic)

> 인천광역시 서구 청라국제도시 청라동에 위치한 소화기 내과 전문의 2인 진료 의료기관입니다. 위·대장내시경, 국가건강검진 및 채용검진, 고혈압·당뇨병·고지혈증 만성질환 관리, 복부·갑상선 초음파 클리닉, 맞춤형 수액 치료를 제공합니다.

## 1. 기본 진료기관 정보 (NAP 표준 표기)
- **공식 기관명**: 청라나눔내과의원 (청라나눔내과)
- **주소**: 인천광역시 서구 청라한내로 90 MK뷰 빌딩 5층 (우편번호 22724)
- **대표 전화번호**: 032-567-0750
- **공식 웹사이트**: ${SITE_URL}
- **의료기관 유형**: 소화기 내과 전문의 2인 진료 의원
- **주요 진료 권역**: 인천광역시 서구(청라동, 청라국제도시, 연희동, 가정동, 루원시티, 경서동 등)

## 2. 진료시간 안내
- **월요일 · 화요일 · 목요일 · 금요일**: 08:30 ~ 18:00 (휴게시간 13:00 ~ 14:00)
- **수요일**: 08:30 ~ 13:00 (2026년 5월 1일부터 수요일 오후 휴진)
- **토요일**: 08:30 ~ 13:30 (휴게시간 없음)
- **일요일 · 공휴일**: 휴진

## 3. 주요 진료 항목
1. **위·대장내시경 클리닉**: 소화기 내과 전문의 직접 검사 및 용종 평가·관리
2. **건강검진 클리닉**: 국가건강검진, 암검진, 일반 건강검진, 채용검진
3. **만성질환 클리닉**: 고혈압, 당뇨병, 고지혈증, 갑상선 질환, 지방간, 만성콩팥병 체계적 추적 관리
4. **초음파 클리닉**: 복부(간·담낭·췌장·신장), 갑상선, 경동맥 정밀 초음파 검사
5. **수액 및 예방접종 클리닉**: 피로회복·영양보충 수액 치료 및 성인 예방접종

## 4. 주요 페이지 안내
- [메인 홈페이지](${SITE_URL}/): 병원 소개 및 최신 내과 건강 칼럼 목록
- [진료안내](${SITE_URL}/services): 진료 항목 및 진료시간 상세 안내
- [건강정보 블로그](${SITE_URL}/blog): 소화기 내과 전문의가 작성한 질환별 원인·진단·관리 가이드
- [전체 텍스트 지식베이스 (llms-full.txt)](${SITE_URL}/llms-full.txt): 모든 병원 정보와 칼럼 전문 통합 문서

## 5. 전문의 건강정보 칼럼 목록 (${posts.length}편)
${postListMd}
`;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
            'Cache-Control': 'public, max-age=3600, s-maxage=3600',
        },
    });
}
