import React from 'react';
import Image from 'next/image';
import { NewsCategory } from '../type';
import Link from 'next/link';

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
            <Link
              key={article.id}
              href={`/news/${news?.curationId}`}
              className="block"
            >
              {/* Regular News Card */}
              <article
                className="group flex h-125 flex-col overflow-hidden rounded-2xl border border-base-200/80 bg-base-100 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-red-500/30 hover:shadow-xl hover:shadow-red-950/5"
              >
                {/* News Image */}
                <figure className="relative aspect-16/10 w-full shrink-0 overflow-hidden bg-base-200">
                  <Image
                    src={article.imageUrl}
                    width={400}
                    height={300}
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    alt={article.imageAlt}
                  />

                  <span className="absolute left-3.5 top-3.5 rounded-full bg-red-600/95 px-3 py-1 text-[11px] font-semibold tracking-wide text-white shadow-sm backdrop-blur-sm">
                    {article.category}
                  </span>
                </figure>

                {/* News Content */}
                <div className="flex flex-1 flex-col p-6">
                  <h2 className="line-clamp-2 text-lg font-bold leading-snug text-base-content transition-colors duration-200 group-hover:text-red-600">
                    {article.title}
                  </h2>

                  <p className="mt-2.5 line-clamp-6 text-sm leading-relaxed text-base-content/70">
                    {article.description}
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
          )
          ))}
    </div>
      </div >
  );
};

export default OtherSectionsPage;