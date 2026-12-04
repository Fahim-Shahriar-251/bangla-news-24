import Image from "next/image";
import { Article } from "../type";
import Link from "next/link";

interface MainNewsProps {
    news: Article[];
}

const MainNewsPage = ({ news }: MainNewsProps) => {

    const firstNews = news[0];

    const otherNews = news.slice(1);
    console.log("Other News:", otherNews);
    return (
        <Link href={`/news/${firstNews.id}`}>
            <div>
                <div className="group overflow-hidden rounded-xl border border-base-200 bg-base-100 p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-red-200 hover:shadow-lg">

                    {/* News Image */}
                    <figure className="relative overflow-hidden">
                        <Image
                            src={firstNews.imageUrl}
                            width={400}
                            height={300}
                            className="h-56 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            alt={firstNews.imageAlt}
                        />

                        <span className="absolute left-3 top-3 rounded bg-red-700 px-3 py-1 text-xs font-semibold text-white shadow">
                            প্রধান খবর
                        </span>
                    </figure>

                    {/* News Content */}
                    <div className="card-body gap-3 p-5">

                        <h2 className="text-xl font-bold leading-snug text-base-content transition-colors duration-200 group-hover:text-red-700">
                            {firstNews.title}
                        </h2>

                        <p className="line-clamp-4 text-sm leading-7 text-base-content/70">
                            {firstNews.description}
                        </p>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default MainNewsPage;