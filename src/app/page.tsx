import MainNewsPage from "./components/MainNews";
import MarqueePage from "./components/Marquee";
import OhterNewsPage from "./components/OtherNews";
import { NewsCategory } from "./type";


export default async function Home() {

	const res = await fetch("https://news-api-v2.vercel.app/api/news/sections");
	const resData = await res.json();

	const sections: NewsCategory[] = resData.data;
	const mainNews = sections[0].articles;

	return (
		<div>
			<MarqueePage></MarqueePage>

			<div className="grid grid-cols-3 mx-auto max-w-7xl gap-4 px-4 py-6 sm:px-6 lg:px-8">
				{/* News Section */}
				<div className="col-span-2 grid grid-cols-2 gap-4">

					<div>
						<MainNewsPage news={mainNews} />
					</div>

					<div>
						<OhterNewsPage news={mainNews} />
					</div>
				</div>

				{/* Most Read Section */}
				<div className="col-span-1">

				</div>
			</div>

		</div>
	);
}
