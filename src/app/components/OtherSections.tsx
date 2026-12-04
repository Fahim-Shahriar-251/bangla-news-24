import React from 'react';
import Image from 'next/image';
import { NewsCategory } from '../type';

interface OtherSectionsProps {
  news: NewsCategory | undefined;
}

const OtherSectionsPage = ({ news }: OtherSectionsProps) => {

  return (
    <div>
      {/* Section Header */}
      <h2 className="text-xl font-bold">{news?.title}</h2>
      <div className="h-1 w-full rounded-full bg-red-600"></div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 lg:grid-cols-3">

        {news?.articles.map((article) => (
          news.title === "সামাজিক মাধ্যমে বিবিসি বাংলা" ? (

            /* Social Media Card */
            <div
              key={article.id}
              className="group overflow-hidden rounded-xl border border-base-200 bg-base-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              {/* Header */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-100 text-lg font-bold text-red-700">
                    BBC
                  </div>

                  <div>
                    <h3 className="font-bold text-base-content">
                      BBC News বাংলা
                    </h3>
                    <p className="text-xs text-base-content/50">
                      Social Media
                    </p>
                  </div>
                </div>

                <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-700">
                  Social
                </span>
              </div>

              {/* Image */}
              <div className="overflow-hidden rounded-lg">
                <Image
                  src={article.imageUrl}
                  width={400}
                  height={250}
                  alt={article.imageAlt}
                  className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <div className="mt-4 space-y-3">
                <h2 className="line-clamp-3 text-lg font-bold leading-snug text-base-content transition-colors group-hover:text-red-700">
                  {article.title}
                </h2>

                <p className="line-clamp-3 text-sm leading-6 text-base-content/70">
                  {article.description}
                </p>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-base-200 pt-3">
                  <span className="text-xs font-medium text-base-content/50">
                    BBC Bangla
                  </span>

                  <a
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-red-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-800"
                  >
                    Visit Post →
                  </a>
                </div>
              </div>
            </div>

          ) : (

            /* Regular News Card */
            <div
              key={article.id}
              className="group overflow-hidden rounded-xl border border-base-200 bg-base-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg"
            >
              {/* News Image */}
              <figure className="relative overflow-hidden">
                <Image
                  src={article.imageUrl}
                  width={400}
                  height={300}
                  className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  alt={article.imageAlt}
                />

                <span className="absolute left-3 top-3 rounded bg-red-700 px-3 py-1 text-xs font-semibold text-white shadow">
                  {article.category}
                </span>
              </figure>

              {/* News Content */}
              <div className="card-body gap-3 p-5">
                <h2 className="text-xl font-bold leading-snug text-base-content transition-colors duration-200 group-hover:text-red-700">
                  {article.title}
                </h2>

                <p className="line-clamp-4 text-sm leading-7 text-base-content/70">
                  {article.description}
                </p>

                {/* Read More */}
                <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-red-600 transition-all duration-200 group-hover:gap-2">
                  বিস্তারিত পড়ুন
                  <span>→</span>
                </span>
              </div>
            </div>

          )
        ))}
      </div>
    </div>
  );
};

export default OtherSectionsPage;