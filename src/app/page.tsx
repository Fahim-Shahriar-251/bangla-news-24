import MainNewsPage from "./components/MainNews";
import MarqueePage from "./components/Marquee";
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
		<div>
			<MarqueePage></MarqueePage>

			<div className="grid grid-cols-3 mx-auto max-w-7xl gap-7 px-4 py-6 sm:px-6 lg:px-8">

				{/* News Section */}
				<div className="col-span-2 grid grid-cols-2 gap-4">

					<div>
						<MainNewsPage news={mainNews} />
					</div>

					<div>
						<OhterNewsPage news={mainNews} />
					</div>

					{/* Ohter sections */}
					<div className="col-span-2">
						<OtherSectionsPage news={selectedNews}></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={bangladeshNews}></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={indianNews}></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={internationalNews} ></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={healthNews} ></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={videoNews} ></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={otherNews} ></OtherSectionsPage>
					</div>
					<div className="col-span-2">
						<OtherSectionsPage news={socialHandles} ></OtherSectionsPage>
					</div>
					
				</div>

				{/* Most Read Section */}
				<div className="col-span-1">
					<MostReadSectionPage></MostReadSectionPage>
				</div>

			</div>


		</div>
	);
}
