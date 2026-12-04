import Link from "next/link";

const Footer = () => {
    return (
        <footer className="bg-red-700 text-neutral-content">
            <div className="mx-auto max-w-7xl px-5 py-12">

                {/* Footer Main Content */}
                <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

                    {/* Brand Information */}
                    <div>
                        <Link href="/" className="text-2xl font-bold tracking-tight">
                            Bangla News 24
                        </Link>
                        <div className="border-2 rounded-2xl w-20 border-white mb-5"></div>
                        <p className="mt-4 text-sm leading-7">
                            দেশের সর্বশেষ সংবাদ, জাতীয় ও আন্তর্জাতিক খবর, খেলাধুলা,
                            বিনোদনসহ সব ধরনের সংবাদ একসাথে।
                        </p>

                        {/* Social Links */}
                        <div className="mt-5 flex items-center gap-3">
                            <a
                                href="#"
                                aria-label="Facebook"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors cursor-pointer"
                            >
                                f
                            </a>

                            <a
                                href="#"
                                aria-label="YouTube"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors cursor-pointer"
                            >
                                ▶
                            </a>

                            <a
                                href="#"
                                aria-label="X"
                                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 transition-colors cursor-pointer"
                            >
                                𝕏
                            </a>
                        </div>
                    </div>

                    {/* Important Links */}
                    <div>
                        <h3 className="text-lg font-bold text-white">
                            গুরুত্বপূর্ণ লিংক
                        </h3>
                        <div className="border-t border-red-300 mb-5"></div>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/about" className="cusor-pointer">
                                    আমাদের সম্পর্কে
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="cursor-pointer">
                                    যোগাযোগ
                                </Link>
                            </li>
                            <li>
                                <Link href="/privacy-policy" className="cursor-pointer">
                                    গোপনীয়তা নীতি
                                </Link>
                            </li>
                            <li>
                                <Link href="/terms" className="cursor-pointer">
                                    ব্যবহারের শর্তাবলি
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* News Categories */}
                    <div>
                        <h3 className="text-lg font-bold text-white">
                            সংবাদ বিভাগ
                        </h3>
                        <div className="border-t border-red-300 mb-5"></div>
                        <ul className="space-y-3 text-sm">
                            <li>
                                <Link href="/category/national" className="cursor-pointer">
                                    জাতীয়
                                </Link>
                            </li>
                            <li>
                                <Link href="/category/international" className="cursor-pointer">
                                    আন্তর্জাতিক
                                </Link>
                            </li>
                            <li>
                                <Link href="/category/sports" className="cursor-pointer">
                                    খেলাধুলা
                                </Link>
                            </li>
                            <li>
                                <Link href="/category/entertainment" className="cursor-pointer">
                                    বিনোদন
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact Information */}
                    <div>
                        <h3 className="text-lg font-bold text-white">
                            যোগাযোগ
                        </h3>
                        <div className="border-t border-red-300 mb-5"></div>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <span className="text-lg">📍</span>
                                <span>ঢাকা, বাংলাদেশ</span>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="text-lg">📧</span>
                                <a href="mailto:info@banglanews24.com" className="cursor-pointer">
                                    info@banglanews24.com
                                </a>
                            </li>

                            <li className="flex items-start gap-3">
                                <span className="text-lg">☎</span>
                                <a href="tel:+8801XXXXXXXXX" className="cursor-pointer">
                                    +880 1XXX-XXXXXX
                                </a>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Footer Bottom */}
                <div className="mt-12 border-t border-red-300 pt-6">
                    <div className="flex flex-col items-center justify-between gap-3 text-center text-sm text-neutral-content/60 sm:flex-row">

                        <p>
                            © {new Date().getFullYear()}{" "}
                            <span className="font-semibold text-white">Bangla News 24</span>.
                            সর্বস্বত্ব সংরক্ষিত।
                        </p>

                        <p>
                            সর্বশেষ সংবাদ জানতে আমাদের সাথেই থাকুন।
                        </p>

                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;