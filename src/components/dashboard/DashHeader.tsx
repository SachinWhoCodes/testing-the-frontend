import React from 'react'

interface DashHeaderProps {
    title: string;
    description?: string;
}

const DashHeader = ({ title, description }: DashHeaderProps) => {
    return (
        <div>
            <h1 className="text-2xl font-semibold text-black">{title}</h1>
            {description && <p className="text-sm text-black/80">
                {description}
            </p>}
        </div>
    )
}

export default DashHeader   