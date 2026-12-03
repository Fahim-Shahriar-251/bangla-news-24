const MarqueePage = async () => {

    const res = await fetch("https://news-api-v2.vercel.app/api/news?limit=10");
    const resData = await res.json();

    const marquee = resData.data;

    return (
        <div>
            
        </div>
    );
};

export default MarqueePage;