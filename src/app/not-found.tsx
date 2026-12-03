import Link from "next/link";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-xl w-full text-center">

                {/* News Logo */}
                <div className="mb-6">
                    <span className="text-3xl font-bold text-red-600">
                        Bangla News <span className="text-gray-900">24</span>
                    </span>
                </div>

                {/* 404 Number */}
                <h1 className="text-9xl font-extrabold text-red-600">
                    404
                </h1>

                {/* Error Message */}
                <h2 className="text-3xl font-bold text-gray-900 mt-4">
                    পৃষ্ঠাটি খুঁজে পাওয়া যায়নি!
                </h2>

                <p className="text-gray-600 mt-4 text-lg">
                    দুঃখিত, আপনি যে সংবাদটি খুঁজছেন তা এখানে পাওয়া যাচ্ছে না।
                    পৃষ্ঠাটি সরানো হয়েছে অথবা লিংকটি ভুল হতে পারে।
                </p>

                {/* Divider */}
                <div className="w-24 h-1 bg-red-600 mx-auto my-8 rounded-full"></div>

                {/* Home Button */}
                <Link
                    href="/"
                    className="inline-block bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-3 rounded-lg transition duration-300"
                >
                    ← হোম পেজে ফিরে যান
                </Link>

                {/* Additional Message */}
                <p className="text-sm text-gray-500 mt-8">
                    সর্বশেষ সংবাদ জানতে আমাদের হোম পেজে ফিরে যান।
                </p>

            </div>
        </div>
    );
}