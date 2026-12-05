import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';

import { ArticleDetailsResponse, ArticleBody } from '@/app/type';

interface DetailNewsProps {
    params: Promise<{
        newsId: string;
    }>;
}

// Build a comparable key from an image URL (file name only, no size/extension/query)
const getImageKey = (url?: string): string => {
    if (!url) return '';

    try {
        const { pathname } = new URL(url);
        const fileName = pathname.split('/').filter(Boolean).pop() ?? '';
        return fileName.split('.')[0].toLowerCase();
    } catch {
        const clean = url.split('?')[0];
        return (clean.split('/').pop() ?? '').split('.')[0].toLowerCase();
    }
};

const DetailNews = async ({ params }: DetailNewsProps) => {

    const { newsId } = await params;

    const resData = await fetch(
        `https://news-api-v2.vercel.app/api/article/${newsId}`,
        {
            next: { revalidate: 300 }
        }
    );

    if (!resData.ok) {
        notFound();
    }

    const response: ArticleDetailsResponse = await resData.json();

    if (!response.success || !response.data) {
        notFound();
    }

    const news = response.data;

    // Format publication date
    const publishedDate = new Date(news.firstPublished);

    const formattedDate = new Intl.DateTimeFormat('bn-BD', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: 'numeric',
        minute: 'numeric'
    }).format(publishedDate);


    // Extract article description
    const description = news.description.blocks
        .flatMap((block) => block.model.blocks)
        .map((block) => block.model.text)
        .filter(Boolean)
        .join(' ');


    // Remove body images that are the same as the featured image
    const featuredImageKey = getImageKey(news.imageUrl);

    const bodyItems = news.body.filter((item) => {
        if (item.type !== 'image') return true;
        return getImageKey(item.url) !== featuredImageKey;
    });


    // Render article body
    const renderArticleBody = (item: ArticleBody, index: number) => {

        if (item.type === 'text') {
            return (
                <p
                    key={index}
                    className="mb-7 text-[17px] leading-[2.1] text-base-content/80 text-justify sm:text-lg"
                >
                    {item.text}
                </p>
            );
        }

        if (item.type === 'subheading') {
            return (
                <h2
                    key={index}
                    className="mt-12 mb-6 border-l-[5px] border-red-500 pl-4 text-xl leading-relaxed font-bold text-base-content sm:text-2xl"
                >
                    {item.text}
                </h2>
            );
        }

        if (item.type === 'image') {
            return (
                <figure key={index} className="my-10">

                    <div className="relative w-full overflow-hidden rounded-2xl bg-base-200">
                        <Image
                            src={item.url}
                            alt={item.altText || news.title}
                            width={item.width}
                            height={item.height}
                            className="h-auto w-full object-cover"
                        />
                    </div>

                    {item.caption && (
                        <figcaption className="mt-3 border-b border-base-300 pb-4 text-center text-sm leading-7 text-base-content/60">
                            {item.caption}
                        </figcaption>
                    )}

                </figure>
            );
        }

        return null;
    };


    return (
        <main className="min-h-screen bg-base-100">

            {/* Main Container */}
            <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

                {/* Breadcrumb Navigation */}
                <nav className="mb-8 flex items-center gap-2 text-sm text-base-content/50">

                    <Link href="/">
                        <div className="mt-auto pt-4">
                            <span className="text-xl text-gray-600 hover:text-red-600">
                                ← হোমে ফিরে যান
                            </span>
                        </div>
                    </Link>

                </nav>


                {/* Article */}
                <article className="mx-auto max-w-4xl">

                    {/* Article Header */}
                    <header>

                        {/* Categories */}
                        <div className="mb-6 flex flex-wrap items-center gap-2">

                            {news.topics.map((topic) => (
                                <span
                                    key={topic.id}
                                    className="rounded-md bg-red-500/10 px-3 py-1.5 text-sm font-semibold text-red-500 transition-colors hover:bg-red-500/20"
                                >
                                    {topic.name}
                                </span>
                            ))}

                        </div>


                        {/* Title */}
                        <h1 className="mb-6 text-3xl leading-normal font-extrabold tracking-tight text-base-content sm:text-4xl sm:leading-[1.45] lg:text-5xl">
                            {news.title}
                        </h1>


                        {/* Description */}
                        {description && (
                            <p className="mb-8 border-l-4 border-base-300 pl-5 text-lg leading-loose text-base-content/65 sm:text-xl">
                                {description}
                            </p>
                        )}


                        {/* Author and Publication Details */}
                        <div className="mb-8 flex flex-col justify-between gap-5 border-y border-base-300 py-5 sm:flex-row sm:items-center">

                            {/* Authors */}
                            <div className="flex flex-col gap-3">

                                {news.byline.map((author, index) => (
                                    <div key={index} className="flex items-center gap-3">

                                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-lg font-bold text-red-500">
                                            {author.name.charAt(0)}
                                        </div>

                                        <div>
                                            <p className="font-bold text-base-content">
                                                {author.name}
                                            </p>

                                            <p className="mt-0.5 text-xs text-base-content/50">
                                                {author.role}
                                            </p>
                                        </div>

                                    </div>
                                ))}

                            </div>


                            {/* Publication Details */}
                            <div className="flex flex-col gap-2 text-sm text-base-content/60 sm:items-end">

                                <p>
                                    <span className="font-semibold text-base-content/80">
                                        প্রকাশিত:
                                    </span>{' '}
                                    {formattedDate}
                                </p>

                                <p>
                                    <span className="font-semibold text-base-content/80">
                                        সংবাদসূত্র:
                                    </span>{' '}
                                    {news.source}
                                </p>

                            </div>

                        </div>

                    </header>


                    {/* Featured Image */}
                    <figure className="mb-10">
                        <div className="relative w-full overflow-hidden rounded-2xl bg-base-200 shadow-sm">

                            {news?.imageUrl ? (
                                <Image
                                    src={news.imageUrl}
                                    alt={news.title}
                                    width={1200}
                                    height={675}
                                    priority
                                    className="h-auto w-full object-cover"
                                />
                            ) : (
                                <div className="flex aspect-video items-center justify-center text-gray-400">
                                    কোনো ছবি পাওয়া যায়নি
                                </div>
                            )}

                        </div>
                    </figure>


                    {/* Article Body */}
                    <div className="article-content">

                        {bodyItems.map((item, index) => renderArticleBody(item, index))}

                    </div>


                    {/* Article Tags */}
                    {news.tags.length > 0 && (
                        <section className="mt-14 border-t border-base-300 pt-8">

                            <h3 className="mb-5 flex items-center gap-2 text-lg font-bold text-base-content">

                                <span className="h-5 w-1 rounded-full bg-red-500"></span>

                                বিষয়বস্তু

                            </h3>

                            <div className="flex flex-wrap gap-2">

                                {news.tags.map((tag, index) => (
                                    <span
                                        key={index}
                                        className="rounded-full border border-base-300 bg-base-200/60 px-4 py-2 text-sm text-base-content/70 transition-all hover:border-red-300 hover:bg-red-500/10 hover:text-red-500"
                                    >
                                        #{tag}
                                    </span>
                                ))}

                            </div>

                        </section>
                    )}


                    {/* Original Source */}
                    <section className="mt-10 rounded-2xl border border-base-300 bg-base-200/40 p-6 sm:p-8">

                        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">

                            <div>

                                <p className="mb-2 text-sm font-medium text-base-content/50">
                                    মূল সংবাদ প্রকাশিত হয়েছে
                                </p>

                                <h3 className="text-xl font-bold text-base-content">
                                    {news.source}
                                </h3>

                                <p className="mt-1 text-sm text-base-content/50">
                                    বিস্তারিত জানতে মূল সংবাদটি পড়ুন।
                                </p>

                            </div>


                            <a
                                href={news.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-red-500 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-red-600 hover:shadow-lg hover:shadow-red-500/20"
                            >
                                মূল সংবাদ পড়ুন

                                <span>↗</span>

                            </a>

                        </div>

                    </section>


                    {/* Back to Home */}
                    <div className="mt-12 border-t border-base-300 pt-8 text-center">

                        <Link
                            href="/"
                            className="inline-flex items-center gap-2 rounded-lg border border-base-300 px-6 py-3 text-sm font-semibold text-base-content/70 transition-all hover:border-red-500 hover:text-red-500"
                        >
                            <span>←</span>

                            হোমপেজে ফিরে যান

                        </Link>

                    </div>

                </article>

            </div>

        </main>
    );
};

export default DetailNews;