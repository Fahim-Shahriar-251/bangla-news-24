import Link from "next/link";

interface navsType {
    slug: string,
    title: string,
    topicId: null | string,
    url: string,
    scrapable: boolean,
};

const NavLinksPage = async () => {

    const res = await fetch("https://news-api-v2.vercel.app/api/categories");
    if (!res.ok) {
        throw new Error("Failed to fetch categories");
    }

    const data = await res.json();

    const navs: navsType[] = data.data ?? [];
    const filterNavs = navs.filter((n) => n.scrapable);

    return (
        <nav className="sticky top-0 z-40">
            <div className="mx-auto max-w-7xl px-0 sm:px-6 lg:px-8">

                {/* Navigation Links */}
                <div className="scrollbar-hide overflow-x-auto">
                    <div className="flex w-max min-w-full items-center gap-1 px-3 py-2 sm:justify-center sm:gap-2">

                        {/* Home Link */}
                        <Link
                            href="/"
                            className="shrink-0 rounded-md px-3 py-2 font-semibold text-base-content transition-colors duration-200 hover:text-red-500"
                        >
                            হোম
                        </Link>

                        {/* Category Links */}
                        {filterNavs.map((n) => (
                            <Link
                                key={n.slug}
                                href={`/category/${n.slug}`}
                                className="shrink-0 rounded-md px-3 py-2 font-semibold text-base-content transition-colors duration-200 hover:text-red-500"
                            >
                                {n.title}
                            </Link>
                        ))}

                    </div>
                </div>
            </div>
        </nav>
    );
};

export default NavLinksPage;