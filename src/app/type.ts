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

export interface ArticleDetailsResponse {
    success: boolean;
    cachedAt: string;
    data: ArticleDetails;
}

export interface ArticleDetails {
    id: string;
    title: string;
    description: {
        blocks: DescriptionBlock[];
    };
    link: string;
    firstPublished: string;
    lastPublished: string;
    byline: Byline[];
    topics: Topic[];
    tags: string[];
    imageUrl: string;
    body: ArticleBody[];
    text: string;
    wordCount: number;
    source: string;
    sourceUrl: string;
}

export interface DescriptionBlock {
    type: string;
    model: {
        blocks: {
            type: string;
            model: {
                text: string;
                blocks: {
                    type: string;
                    model: {
                        text: string;
                        attributes: unknown[];
                    };
                }[];
            };
        }[];
    };
}

export interface Byline {
    name: string;
    role: string;
}

export interface Topic {
    id: string;
    name: string;
}

export type ArticleBody =
    | {
        type: 'text';
        text: string;
    }
    | {
        type: 'subheading';
        text: string;
    }
    | {
        type: 'image';
        url: string;
        width: number;
        height: number;
        caption: string | null;
        altText: string | null;
        copyrightHolder: string | null;
    };