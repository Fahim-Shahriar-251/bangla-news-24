import { Button } from '@heroui/react';
import Image from 'next/image';
import HeaderDate from './HeaderDate';
import NavLinksPage from './NavLinks';
import { Suspense } from 'react';

const HeaderPage = () => {
    return (
        <div>
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-4 px-4 py-4 sm:grid-cols-[1fr_auto_1fr] sm:px-6 lg:px-8">

                {/* Left Section */}
                <div className="hidden sm:block" />

                {/* Center Section: Logo and Date */}
                <div className="flex items-center justify-center gap-3">
                    <Image
                        src="/logo.webp"
                        alt="Bangla News 24 logo"
                        width={56}
                        height={56}
                        className="h-12 w-12 rounded-full border-2 border-red-100 object-cover shadow-sm sm:h-14 sm:w-14"
                    />

                    <div className="flex flex-col gap-1">
                        <h2 className="text-xl font-extrabold tracking-tight text-red-600 sm:text-2xl">
                            Bangla News <span className="text-gray-900">24</span>
                        </h2>

                        <p className="text-xs text-gray-500 sm:text-sm">
                            <HeaderDate />
                        </p>
                    </div>
                </div>

                {/* Right Section: Authentication Buttons */}
                <div className="flex items-center justify-center gap-3 sm:justify-end">
                    <Button
                        className="rounded-lg bg-red-600 px-5 font-semibold text-white transition-colors hover:bg-red-700"
                    >
                        সাইন ইন
                    </Button>

                    <Button
                        className="rounded-lg border border-red-600 bg-white px-5 font-semibold text-red-600 transition-colors hover:bg-red-50"
                    >
                        সাইন আপ
                    </Button>
                </div>
            </div>
            <Suspense fallback={<div className="flex justify-center gap-5 text-gray-400">হোম</div>}>
                <NavLinksPage />
            </Suspense>
        </div>
    );
};

export default HeaderPage;
