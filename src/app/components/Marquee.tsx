import MarqueeText from "react-marquee-text"
import "react-marquee-text/dist/styles.css"

export interface NewsResponse {
    success: boolean;
    count: number;
    cachedAt: string;
    total: number;
    limit: number;
    offset: number;
    data: NewsArticle[];
}

export interface NewsArticle {
    id: string;
    title: string;
    description: string;
    link: string;
    imageUrl: string;
    imageAlt: string;
    category: string;
    type: string;
    isLive: boolean;
    firstPublished: string;
    lastPublished: string;
    source: string;
}

const MarqueePage = async () => {

    const res = await fetch("https://news-api-v2.vercel.app/api/news?limit=10");
    const resData: NewsResponse = await res.json();

    const headlines = resData.data;
    console.log(headlines);

    return (
        <div className="w-full bg-red-700 shadow-sm">
            <div className="mx-auto flex w-full max-w-7xl items-center overflow-hidden text-white">

                {/* Latest News Badge */}
                <div className="relative z-10 flex shrink-0 items-center gap-2 bg-red-950 px-5 py-2.5 shadow-md">

                    <span className="relative flex h-2 w-2">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-300"></span>
                    </span>

                    <span className="text-sm font-extrabold tracking-wide text-white">
                        সর্বশেষ
                    </span>

                    <span className="ml-1 h-4 w-px bg-red-500/60"></span>
                </div>

                {/* Headlines Marquee */}
                <MarqueeText
                    direction="right"
                    duration={18}
                    className="flex items-center text-sm font-bold"
                >
                    {headlines.map((h) => (
                        <span
                            key={h.id}
                            className="mx-5 inline-flex items-center gap-4 whitespace-nowrap"
                        >
                            <span>{h.title}</span>
                            <span className="text-red-200">◆</span>
                        </span>
                    ))}
                </MarqueeText>

            </div>
        </div>
    );
};

export default MarqueePage;