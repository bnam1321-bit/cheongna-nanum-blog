import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const postsDirectory = path.join(process.cwd(), 'content/posts');
const publicDirectory = path.join(process.cwd(), 'public');
const DEFAULT_COVER_IMAGE = '/images/clinic-interior.jpg';

export type FaqItem = {
    question: string;
    answer: string;
};

export type Post = {
    slug: string;
    title: string;
    date: string;
    description: string;
    tags: string[];
    content: string;
    coverImage: string;
    faqs: FaqItem[];
};

function resolveCoverImage(rawCover?: string): string {
    if (typeof rawCover === 'string' && rawCover.trim().startsWith('/')) {
        const candidate = path.join(publicDirectory, rawCover.trim().replace(/^\/+/, ''));
        if (fs.existsSync(candidate)) {
            return rawCover.trim();
        }
    }
    return DEFAULT_COVER_IMAGE;
}

/**
 * 마크다운 본문에서 진료실 Q&A(FAQ) 항목을 자동 추출하여 Schema.org FAQPage 생성에 활용
 */
export function extractFaqs(markdown: string): FaqItem[] {
    const faqs: FaqItem[] = [];
    const lines = markdown.split(/\r?\n/);

    let currentQ = '';
    let currentA: string[] = [];

    const flush = () => {
        if (currentQ && currentA.length > 0) {
            const answerText = currentA
                .join(' ')
                .replace(/^(?:\*\*)?(?:A\d*[\s.:：-]+|답변[\s.:：-]+)(?:\*\*)?\s*/i, '')
                .replace(/\*\*(.*?)\*\*/g, '$1')
                .replace(/`(.*?)`/g, '$1')
                .trim();
            if (answerText) {
                faqs.push({
                    question: currentQ,
                    answer: answerText,
                });
            }
        }
        currentQ = '';
        currentA = [];
    };

    for (const line of lines) {
        const trimmed = line.trim();

        // 구분선, 진료 안내 인용구, 글쓴이/약력 블록 시작 시 FAQ 종료
        if (
            trimmed === '---' ||
            trimmed.startsWith('> 💡') ||
            trimmed.startsWith('🏥') ||
            /^\*{1,2}\s*(?:글쓴이|글:|대표원장|\[원장)/.test(trimmed) ||
            /^글:\s*/.test(trimmed)
        ) {
            flush();
            if (trimmed.startsWith('> 💡')) break;
            continue;
        }

        // 질문 패턴 감지: **Q1. 질문...** / ### Q1. 질문... / Q1. 질문?
        const qMatch =
            trimmed.match(/^\*\*Q\d*[\s.:：-]+(.+?)\*\*(.*)$/i) ||
            trimmed.match(/^#{2,4}\s*Q\d*[\s.:：-]+(.+)$/i) ||
            trimmed.match(/^Q\d+[\s.:：-]+(.+\?)$/i);

        if (qMatch) {
            flush();
            currentQ = qMatch[1].replace(/\*\*/g, '').trim();
            const trailing = (qMatch[2] || '').trim();
            if (trailing) {
                currentA.push(trailing);
            }
            continue;
        }

        if (currentQ) {
            // 다음 대제목(## 또는 ### 일반 제목) 시작 시 현재 질문 종료
            if (trimmed.startsWith('## ') || trimmed.startsWith('### ')) {
                flush();
                continue;
            }
            if (trimmed !== '') {
                currentA.push(trimmed);
            }
        }
    }

    flush();
    return faqs;
}

function parsePostFile(slug: string, fileContents: string): Post {
    const { data, content } = matter(fileContents);

    return {
        ...data,
        slug,
        content,
        title: data.title || '제목 없음',
        date: data.date || new Date().toISOString().split('T')[0],
        description: data.description || '',
        tags: Array.isArray(data.tags) ? data.tags : [],
        coverImage: resolveCoverImage(data.coverImage),
        faqs: extractFaqs(content),
    } as Post;
}

export function getAllPosts(): Post[] {
    if (!fs.existsSync(postsDirectory)) {
        return [];
    }

    const fileNames = fs.readdirSync(postsDirectory).filter((f) => f.endsWith('.md'));
    const allPostsData = fileNames.map((fileName) => {
        const slug = fileName.replace(/\.md$/, '');
        const fullPath = path.join(postsDirectory, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        return parsePostFile(slug, fileContents);
    });

    // 날짜순 정렬 (최신순)
    return allPostsData.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
    try {
        const decodedSlug = decodeURIComponent(slug);
        const fullPath = path.join(postsDirectory, `${decodedSlug}.md`);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        return parsePostFile(decodedSlug, fileContents);
    } catch (_err) {
        return null;
    }
}
