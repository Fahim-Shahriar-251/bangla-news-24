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
    const data = await res.json();

    const navs: navsType[] = data.data;
    const filterNavs = navs.filter(n => n.scrapable);
    
    return (
        <div className="flex gap-5 justify-center">
            <Link href={"/"} className="hover:text-red-500">হোম</Link>
            {
                filterNavs.map((n, i) => <Link className="hover:text-red-500" key={i} href={`/category/${n.slug}`}>{n.title}</Link>)
            }
        </div>
    );
};

export default NavLinksPage;