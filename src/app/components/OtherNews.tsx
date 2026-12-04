import Image from "next/image";
import { Article } from "../type";
import Link from "next/link";

interface MainNewsProps {
    news: Article[];
}

const OhterNewsPage = ({ news }: MainNewsProps) => {

    const otherNews: Article[] = news.slice(1);

    return (
        <Link href={`/news/${otherNews[0].id}`}>
            <div className="h-121.25 overflow-y-scroll rounded-xl border border-base-300 bg-base-100 p-3 shadow-sm scrollbar-thin scrollbar-thumb-red-300 scrollbar-track-base-200">

                {/* News List */}
                <div className="flex flex-col gap-3">

                    {otherNews.map((otherNewsItem) => (
                        <article
                            key={otherNewsItem.id}
                            className="group flex w-full shrink-0 gap-3 overflow-hidden rounded-lg border border-base-200 bg-base-100 p-2.5 transition-all duration-300 hover:border-red-200 hover:bg-red-50/30 hover:shadow-md"
                        >

                            {/* News Image */}
                            <figure className="relative h-24 w-24 shrink-0 overflow-hidden rounded-md bg-base-200 sm:h-28 sm:w-28">
                                <Image
                                    src={otherNewsItem.imageUrl}
                                    width={200}
                                    height={200}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    alt={otherNewsItem.imageAlt}
                                />
                            </figure>

                            {/* News Details */}
                            <div className="flex min-w-0 flex-1 flex-col justify-center gap-1.5 py-1">

                                {/* Category */}
                                <span className="w-fit border-l-2 border-red-600 pl-2 text-[10px] font-extrabold uppercase tracking-wider text-red-600">
                                    {otherNewsItem.category}
                                </span>

                                {/* Title */}
                                <h3 className="line-clamp-2 text-sm font-bold leading-relaxed text-base-content transition-colors duration-200 group-hover:text-red-700">
                                    {otherNewsItem.title}
                                </h3>

                                {/* Description */}
                                <p className="line-clamp-2 text-xs leading-relaxed text-base-content/60">
                                    {otherNewsItem.description}
                                </p>

                                {/* Read More */}
                                <span className="mt-1 inline-flex items-center gap-1 text-xs font-bold text-red-600 transition-all duration-200 group-hover:gap-2">
                                    বিস্তারিত পড়ুন
                                    <span>→</span>
                                </span>

                            </div>
                        </article>
                    ))}

                </div>
            </div>
        </Link>
    );
};

export default OhterNewsPage;