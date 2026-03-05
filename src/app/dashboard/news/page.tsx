"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { profileNews, type NewsItem } from "@/data/profile";
import { Calendar, User } from "lucide-react";
import DashHeader from "@/components/dashboard/DashHeader";

const Page = () => {
    return (
        <section className="space-y-4 animate-in fade-in duration-500">
            <DashHeader
                title="Latest News"
                description="Stay updated with company news and announcements."
            />

            <div className="grid gap-4 gap-y-6 2xl:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 3xl:grid-cols-5">
                {profileNews.map((news) => (
                    <NewsCard key={news.id} news={news} />
                ))}
            </div>
        </section>
    );
};

const NewsCard = ({ news }: { news: NewsItem }) => {
    const router = useRouter();

    return (
        <div
            className="group bg-white rounded-xl border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-md hover:border-purple-200 flex flex-col cursor-pointer active:scale-[0.985]"
            onClick={() => router.push(`/dashboard/news/${news.slug}`)}
        >
            <div className="relative overflow-hidden bg-gray-100 shrink-0 w-full h-48">
                <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    className="object-cover"
                />
                <div className="absolute top-3 left-3">
                    <span className="px-2 py-1 bg-white/90 backdrop-blur-sm rounded text-[10px] font-black uppercase tracking-widest text-black shadow-sm border border-gray-100">
                        {news.category}
                    </span>
                </div>
            </div>

            <div className="p-5 flex flex-col justify-between flex-1">
                <div>
                    <div className="flex items-center gap-3 text-gray-400 text-[10px] font-bold uppercase tracking-wider mb-3">
                        <span className="flex items-center gap-1.5">
                            <User className="size-3" />
                            {news.source}
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1.5">
                            <Calendar className="size-3" />
                            {news.date}
                        </span>
                    </div>
                    <h4 className="text-base font-bold text-black leading-tight mb-2 group-hover:text-primary-blue transition-colors line-clamp-2">
                        {news.title}
                    </h4>
                </div>
            </div>
        </div>
    );
};

export default Page;