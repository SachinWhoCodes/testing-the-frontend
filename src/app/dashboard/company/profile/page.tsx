import { sectors, companyDetails, aboutTalkfeverContent } from "@/data/profile";
import { Info, LayoutGrid, Building } from "lucide-react";
import { MarkdownRenderer } from "@/utils/markdown";
import DashHeader from "@/components/dashboard/DashHeader";
import CoverageAreas from "./_component/CoverageAreas";
import Competitors from "./_component/Competitors";
import TeamMembers from "./_component/TeamMembers";

const AboutTab = () => {

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-2 duration-500 pb-10">
      <DashHeader
        title="Profile"
        description="View detailed information and documents"
      />

      <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
        <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-50 text-primary-blue rounded-xl">
              <Info className="size-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900 tracking-tight">About Talkfever Social Media Limited</h2>
              <p className="text-xs text-gray-500 font-medium">Company overview and mission</p>
            </div>
          </div>
        </div>
        <div className="p-4 sm:p-5 xl:p-6 max-w-none">
          <MarkdownRenderer content={aboutTalkfeverContent} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-purple-50 text-primary-blue rounded-xl">
                <LayoutGrid className="size-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 tracking-tight">Sectors</h2>
                <p className="text-xs text-gray-500 font-medium">Industry focus areas</p>
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-5 xl:p-6 flex-1">
            <div className="flex flex-wrap gap-2">
              {sectors.map((sector, i) => (
                <span key={i} className="px-3 py-1.5 rounded-lg bg-gray-50 text-gray-700 font-bold text-[10px] sm:text-xs uppercase border border-gray-100/60 hover:border-primary-blue/30 hover:bg-white transition-all">
                  {sector}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden flex flex-col">
          <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-orange-50 text-orange-600 rounded-xl">
                <Building className="size-5" />
              </div>
              <div>
                <h2 className="text-lg font-bold text-gray-900 tracking-tight">Company Details</h2>
                <p className="text-xs text-gray-500 font-medium">Key registration and contact info</p>
              </div>
            </div>
          </div>
          <div className="p-4 sm:p-5 xl:p-6 flex-1">
            <div className="space-y-4">
              {companyDetails.map((detail, i) => (
                <div key={i} className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 border-b border-gray-50 pb-3 last:border-0 last:pb-0">
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{detail.label}</span>
                  <span className={`text-sm font-semibold ${detail.isLink ? "text-primary-blue" : "text-black"}`}>
                    {detail.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <CoverageAreas />

      <Competitors />

      <TeamMembers />
    </div>
  );
};

export default AboutTab;