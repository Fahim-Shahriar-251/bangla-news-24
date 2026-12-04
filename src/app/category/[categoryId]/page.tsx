import CategoryCardPage from '@/app/components/CategoryCard';
import { Article, CategoryNewsResponse } from '@/app/type';
import React from 'react';

const CategoryNews = async ({ params }: { params: Promise<{ categoryId: string }> }) => {

    const { categoryId } = await params;
    console.log("Category ID:", categoryId);
    const resData = await fetch(`https://news-api-v2.vercel.app/api/category/${categoryId}`);
    const data: CategoryNewsResponse = await resData.json();
    const categoryNews: Article[] = data.data;

    return (
        <div className="min-h-screen max-w-7xl gap-7 px-4 py-6 sm:px-6 lg:px-8">
            <h2 className="text-xl font-bold">{data.title}</h2>
            <div className="border mb-5 border-red-700"></div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                {
                    categoryNews.map((newsItem, idx) => (
                        <div
                            key={idx}
                        >
                            <CategoryCardPage key={newsItem.id} news={newsItem} />
                        </div>
                    ))
                }
            </div>
        </div>
    );
};

export default CategoryNews;