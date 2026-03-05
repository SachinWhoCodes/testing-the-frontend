import Link from "next/link";
import { Home } from "lucide-react";

const Page = () => {
    return (
        <main className="relative min-h-screen w-full bg-primary-blue overflow-hidden flex flex-col items-center justify-center py-20 px-4">
            <div className="absolute inset-0 w-full h-full pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white/10 rounded-full blur-[120px] mix-blend-overlay" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white/10 rounded-full blur-[120px] mix-blend-overlay" />
            </div>

            <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <div className="flex items-center gap-4 mb-8 select-none">
                    <span className="text-6xl md:text-8xl font-bold text-white tracking-tighter drop-shadow-lg">4</span>
                    <div className="w-16 h-16 md:w-24 md:h-24 rounded-full border-4 md:border-8 border-white/20 flex items-center justify-center shadow-inner relative overflow-hidden">
                        <div className="absolute inset-0 bg-white/5" />
                        <div className="w-8 h-8 md:w-12 md:h-12 bg-white rounded-full animate-pulse shadow-[0_0_30px_rgba(255,255,255,0.6)]" />
                    </div>
                    <span className="text-6xl md:text-8xl font-bold text-white tracking-tighter drop-shadow-lg">4</span>
                </div>

                <h1 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
                    Oops! Page Not Found.
                </h1>

                <p className="text-base md:text-lg text-white/80 max-w-md mx-auto leading-relaxed mb-10">
                    The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you back on track.
                </p>

                <div className="flex items-center justify-center w-full">
                    <Link
                        href="/"
                        className="rounded-full bg-white text-primary-blue hover:bg-zinc-100 h-12 px-8 font-semibold transition-all duration-300 flex items-center gap-2 shadow-xl shadow-black/20"
                    >
                        <Home className="size-4" /> Back to Home
                    </Link>
                </div>
            </div>

            <div className="absolute bottom-8 text-white/40 text-sm font-medium tracking-wide">
                TALKFEVER GLOBAL
            </div>
        </main>
    )
}

export default Page