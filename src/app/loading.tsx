const Loading = () => {
    return (
        <div className="flex min-h-[70vh] flex-col items-center justify-center gap-5">

            {/* Spinner */}
            <div className="relative flex h-16 w-16 items-center justify-center">
                <div className="absolute h-full w-full animate-spin rounded-full border-4 border-base-300 border-t-red-600"></div>
                <div className="h-3 w-3 rounded-full bg-red-600"></div>
            </div>

            {/* Loading Text */}
            <div className="text-center">
                <h2 className="text-xl font-bold text-base-content">
                    সংবাদ লোড হচ্ছে
                </h2>

                <p className="mt-1 text-sm text-base-content/60">
                    সর্বশেষ সংবাদ পেতে অনুগ্রহ করে অপেক্ষা করুন...
                </p>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-48 overflow-hidden rounded-full bg-base-300">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-red-600"></div>
            </div>

        </div>
    );
};

export default Loading;