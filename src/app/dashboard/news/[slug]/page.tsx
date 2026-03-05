"use client";

import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { profileNews } from "@/data/profile";
import { ArrowLeft, Calendar, User, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { MarkdownRenderer } from "@/utils/markdown";

const NewsDetailPage = () => {
    const params = useParams();
    const router = useRouter();
    const slug = params.slug as string;

    const news = profileNews.find((n) => n.slug === slug);

    if (!news) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
                <h2 className="text-2xl font-bold text-black">Article Not Found</h2>
                <p className="text-gray-500">The news article you are looking for does not exist.</p>
                <Button onClick={() => router.back()} variant="outline">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                </Button>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-5 max-w-4xl mx-auto w-full pb-12 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    className="gap-2 text-gray-500 hover:text-black -ml-2"
                >
                    <ArrowLeft className="size-4" />
                    Back to Profile
                </Button>

                <Button variant="outline" size="sm" className="gap-2 h-8">
                    <Share2 className="size-3.5" />
                    Share
                </Button>
            </div>

            <header className="space-y-4">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-semibold text-black leading-tight tracking-tight">
                    {news.title}
                </h1>
                <div className="flex flex-wrap items-center gap-4 md:gap-6 text-sm font-bold text-gray-500 border-y border-gray-100 py-4">
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-gray-100 rounded-full text-black/70">
                            <User className="size-4" />
                        </div>
                        <span className="text-black">{news.source}</span>
                    </div>
                    <div className="w-1 h-1 rounded-full bg-gray-300 hidden md:block" />
                    <div className="flex items-center gap-2">
                        <div className="p-1.5 bg-gray-100 rounded-full text-black/70">
                            <Calendar className="size-4" />
                        </div>
                        <span>Published {news.date}</span>
                    </div>
                </div>
            </header>

            <div className="relative w-full aspect-video md:aspect-21/9 rounded-lg overflow-hidden border border-gray-200 shadow-sm">
                <Image
                    src={news.image}
                    alt={news.title}
                    fill
                    priority
                    className="object-cover"
                />
            </div>

            <article className="max-w-none">
                <MarkdownRenderer content={news.content} />
            </article>
        </div>
    );
};

export default NewsDetailPage;