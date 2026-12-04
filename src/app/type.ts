export interface NewsResponse {
    success: boolean;
    count: number;
    cachedAt: string;
    data: NewsCategory[];
}

export interface NewsCategory {
    title: string;
    curationId: string;
    curationType: string;
    link: string | null;
    count: number;
    articles: Article[];
}

export interface Article {
    id: string;
    title: string;
    description: string;
    link: string;
    imageUrl: string;
    imageAlt: string;
    category: string;
    type: string;
    isLive: boolean;
    firstPublished: string | null;
    lastPublished: string | null;
    source: string;
}

export interface MostReadNewsResponse {
    success: boolean;
    count: number;
    cachedAt: string;
    generated: string;
    data: MostReadArticle[];
}

export interface MostReadArticle {
    id: string;
    title: string;
    description: string | null;
    link: string;
    imageUrl: string | null;
    imageAlt: string | null;
    category: string;
    type: string;
    isLive: boolean;
    firstPublished: string;
    lastPublished: string | null;
    source: string;
    rank: number;
}

export interface CategoryNewsResponse {
    success: boolean;
    count: number;
    cachedAt: string;
    slug: string;
    topicId: string;
    title: string;
    page: number;
    pageCount: number;
    data: Article[];
}