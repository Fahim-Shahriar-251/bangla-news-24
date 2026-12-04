import MainNewsPage from "./components/MainNews";
import MostReadSectionPage from "./components/MostReadSection";
import OhterNewsPage from "./components/OtherNews";
import OtherSectionsPage from "./components/OtherSections";
import { NewsCategory } from "./type";


export default async function Home() {

	const res = await fetch("https://news-api-v2.vercel.app/api/news/sections");
	const resData = await res.json();

	const sections: NewsCategory[] = resData.data;

	const mainNews = sections[0].articles;

	const ohterSections: NewsCategory[] = sections.slice(1);

	const selectedNews = ohterSections.find((item) => item.title === "নির্বাচিত খবর");
	const bangladeshNews = ohterSections.find((item) => item.title === "বাংলাদেশ");
	const indianNews = ohterSections.find((item) => item.title === "ভারত");
	const internationalNews = ohterSections.find((item) => item.title === "বিশ্ব");
	const healthNews = ohterSections.find((item) => item.title === "স্বাস্থ্য");
	const videoNews = ohterSections.find((item) => item.title === "ভিডিও");
	const otherNews = ohterSections.find((item) => item.title === "অন্যান্য খবর");
	const socialHandles = ohterSections.find((item) => item.title === "সামাজিক মাধ্যমে বিবিসি বাংলা");

	return (
		<div className="mx-auto max-w-7xl px-3 py-4 sm:px-6 sm:py-6 lg:px-8">

			<div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:gap-7">

				{/* News Section */}
				<div className="min-w-0 lg:col-span-2">

					{/* Main News */}
					<div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

						<div className="min-w-0">
							<MainNewsPage news={mainNews} />
						</div>

						<div className="min-w-0">
							<OhterNewsPage news={mainNews} />
						</div>

					</div>

					{/* Other News Sections */}
					<div className="mt-6 space-y-7 sm:mt-8 sm:space-y-9">

						<OtherSectionsPage news={selectedNews} />

						<OtherSectionsPage news={bangladeshNews} />

						<OtherSectionsPage news={indianNews} />

						<OtherSectionsPage news={internationalNews} />

						<OtherSectionsPage news={healthNews} />

						<OtherSectionsPage news={videoNews} />

						<OtherSectionsPage news={otherNews} />

						<OtherSectionsPage news={socialHandles} />

					</div>

				</div>

				{/* Most Read Section */}
				<aside className="min-w-0 lg:col-span-1">
					<MostReadSectionPage />
				</aside>

			</div>

		</div>
	);
}
