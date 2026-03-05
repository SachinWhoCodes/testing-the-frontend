import { Globe2 } from 'lucide-react'
import { coverageAreas } from '@/data/profile';

const CoverageAreas = () => {
    return (
        <section className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
            <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 rounded-xl">
                        <Globe2 className="size-5 text-emerald-700" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Coverage Areas</h2>
                        <p className="text-xs text-gray-500 font-medium">Market scope and opportunities</p>
                    </div>
                </div>
            </div>
            <div className="p-4 sm:p-5 xl:p-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 sm:gap-3 md:gap-4">
                    {coverageAreas.map((area) => (
                        <div key={area.id} className="flex flex-col gap-1 p-4 rounded-md border border-gray-100 hover:bg-emerald-50/30 transition-colors group">
                            <span className="text-[0.625rem] font-bold text-black/60 uppercase tracking-widest">
                                {area.label}
                            </span>
                            <span className="text-sm font-semibold text-black">
                                {area.value}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default CoverageAreas