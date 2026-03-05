import { competitors } from '@/data/profile'
import { Building2 } from 'lucide-react'
import Image from 'next/image'

const Competitors = () => {
    const avatarUrl = "https://avatars.githubusercontent.com/u/124599";
    return (
        <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
            <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-100 rounded-xl">
                        <Building2 className="size-5 text-blue-700" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Competitors</h2>
                        <p className="text-xs text-gray-500 font-medium">Market landscape and alternatives</p>
                    </div>
                </div>
            </div>
            <div className="p-4 sm:p-5 xl:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                    {competitors.map((competitor) => (
                        <div key={competitor.id} className="p-4 rounded-md border border-gray-100 hover:bg-blue-50/30 transition-colors group flex flex-col gap-3">
                            <div className="flex items-center gap-3">
                                <div className="size-10 rounded-lg overflow-hidden border border-gray-100 shrink-0 bg-white relative">
                                    <Image
                                        src={avatarUrl}
                                        alt={competitor.name}
                                        fill
                                        className="object-cover"
                                        sizes="40px"
                                    />
                                </div>
                                <div className="min-w-0">
                                    <h3 className="font-bold text-gray-900 text-sm truncate">{competitor.name}</h3>
                                    <p className="text-[0.625rem] font-bold text-black/60 mt-0.5 tracking-wider uppercase">Competitor</p>
                                </div>
                            </div>
                            {competitor.alternatives && (
                                <div className="pt-2 border-t border-gray-50">
                                    <p className="text-[0.625rem] font-bold text-black/40 uppercase tracking-widest mb-1.5">Alternatives</p>
                                    <div className="flex flex-wrap gap-1">
                                        {competitor.alternatives.split(",").map((alt, i) => (
                                            <span key={i} className="px-2 py-0.5 rounded-md bg-gray-50 text-gray-600 font-bold text-[10px] uppercase border border-gray-100">
                                                {alt.trim()}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default Competitors