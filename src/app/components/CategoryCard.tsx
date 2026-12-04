import Image from 'next/image';
import React from 'react';
import { Article } from '@/app/type';
import Link from 'next/link';
interface CategoryCardProps {
    news: Article;
}

const CategoryCardPage = ({ news }: CategoryCardProps) => {
    return (
        <Link href={`/news/${news.id}`}>
            <article className="group flex h-full w-full flex-col overflow-hidden rounded-xl border border-base-200 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg">

                {/* News Image */}
                <figure className="relative h-48 w-full overflow-hidden bg-base-200">
                    <Image
                        src={news.imageUrl}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        alt={news.imageAlt || news.title}
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-linear-to-t from-black/30 to-transparent opacity-60 transition-opacity duration-300 group-hover:opacity-100"></div>
                </figure>

                {/* News Content */}
                <div className="flex flex-1 flex-col p-4">

                    {/* Category */}
                    <span className="mb-2 w-fit rounded-full bg-red-50 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-red-600">
                        {news.category}
                    </span>

                    {/* Title */}
                    <h2 className="mb-2 text-base font-bold leading-snug text-base-content transition-colors duration-300 group-hover:text-red-600">
                        {news.title}
                    </h2>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-base-content/65">
                        {news.description}
                    </p>

                    {/* Read More */}
                    <div className="mt-auto pt-4">
                        <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wide text-red-600 transition-colors group-hover:text-red-700">
                            বিস্তারিত পড়ুন
                            <span className="transition-transform duration-200 group-hover:translate-x-1">
                                →
                            </span>
                        </span>
                    </div>

                </div>
            </article>
        </Link>
    );
};

export default CategoryCardPage;