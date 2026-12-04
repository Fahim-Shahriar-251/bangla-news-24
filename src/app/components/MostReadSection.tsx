import React from 'react';
import { MostReadArticle } from '../type';
import Link from 'next/link';

const MostReadSectionPage = async () => {

    const rest = await fetch("https://news-api-v2.vercel.app/api/news/most-read");
    const resData = await rest.json();

    const mostReadNews: MostReadArticle[] = resData.data;

    console.log("Most Read News:", mostReadNews);
    return (
        <Link href={`/news/${mostReadNews[0].id}`}>
            <div className="overflow-y-scroll rounded-xl border border-base-300 bg-base-100 p-3 shadow-sm scrollbar-thin scrollbar-thumb-red-300 scrollbar-track-base-200">
                <h2 className="text-xl font-bold text-red-600">সর্বাধিক পঠিত</h2>
                <div className="h-1 w-full rounded-full bg-red-600 mb-5"></div>
                {
                    mostReadNews.map((newsItem, idx) => (
                        <div key={newsItem.id} className="group mb-4 flex items-center w-full shrink-0 gap-3 overflow-hidden rounded-lg border border-base-200 bg-base-200 p-2.5 transition-all duration-300 hover:border-red-200 hover:bg-red-50/30 hover:shadow-md">
                            <h2 className="text-red-600 font-bold text-xl">{idx + 1}.</h2>
                            <h2 className="line-clamp-2 text-sm font-bold leading-relaxed text-base-content transition-colors duration-200 group-hover:text-red-700">
                                {newsItem.title}
                            </h2>
                        </div>
                    ))
                }
            </div>
        </Link>
    );
};

export default MostReadSectionPage;