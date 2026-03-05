import { teamMembers } from '@/data/profile'
import { Users } from 'lucide-react'
import Image from 'next/image'
import React from 'react'

const TeamMembers = () => {
    const avatarUrl = "https://avatars.githubusercontent.com/u/124599";
    return (
        <div className="bg-white rounded-lg border border-gray-200/60 overflow-hidden">
            <div className="p-4 sm:p-5 xl:p-6 border-b border-gray-100 bg-gray-50/50">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary-blue/10 rounded-xl">
                        <Users className="size-5 text-primary-blue" />
                    </div>
                    <div>
                        <h2 className="text-lg font-bold text-gray-900 tracking-tight">Team Members</h2>
                        <p className="text-xs text-gray-500 font-medium">Key executives and leadership</p>
                    </div>
                </div>
            </div>
            <div className="p-4 sm:p-5 xl:p-6">
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-2 sm:gap-3 md:gap-4">
                    {teamMembers.map((member) => (
                        <div
                            key={member.id}
                            className="flex flex-col items-center text-center p-4 rounded-md border border-gray-100 hover:border-primary-blue/20 hover:bg-primary-blue/5 transition-all group gap-3"
                        >
                            <div className="size-16 rounded-full overflow-hidden border border-gray-100 shadow-sm shrink-0 relative bg-gray-50">
                                <Image
                                    src={avatarUrl}
                                    alt={member.name}
                                    fill
                                    className="object-cover"
                                    sizes="64px"
                                />
                            </div>
                            <div className="min-w-0 flex flex-col items-center">
                                <h3 className="font-bold text-gray-900 group-hover:text-primary-blue transition-colors text-xs sm:text-sm line-clamp-1">
                                    {member.name}
                                </h3>
                                <p className="text-[0.625rem] font-bold text-black/60 mt-1 uppercase tracking-wider line-clamp-1">{member.role}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default TeamMembers