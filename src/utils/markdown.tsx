import React from 'react';

interface MarkdownRendererProps {
    content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
    if (!content) return null;

    // Split content into blocks by double newlines (paragraphs)
    const blocks = content.split(/\n\s*\n/);

    return (
        <div className="flex flex-col gap-y-3">
            {blocks.map((block, index) => {
                const lines = block.trim().split('\n');

                // Handle Markdown Headers (## Heading)
                if (lines.length === 1 && /^#{1,6}\s/.test(lines[0])) {
                    const match = lines[0].match(/^(#{1,6})\s+(.*)/);
                    if (match) {
                        const level = match[1].length;
                        const text = match[2];
                        let headingClass = "font-bold text-black";

                        if (level === 1) headingClass += " text-2xl pt-2 pb-1";
                        if (level === 2) headingClass += " text-xl pt-2 pb-1 border-b border-gray-100";
                        if (level >= 3) headingClass += " text-lg pt-1 pb-1";

                        const Tag = `h${level}` as React.ElementType;
                        return (
                            <Tag key={index} className={headingClass}>
                                {parseInline(text)}
                            </Tag>
                        );
                    }
                }

                // Handle Blockquotes (starting with >)
                if (lines.every(line => line.trim().startsWith('>'))) {
                    return (
                        <blockquote key={index} className="border-l-4 border-purple-500 bg-purple-50/50 pl-4 py-3 my-2 text-black/80 italic rounded-r-lg">
                            {lines.map((line, lIdx) => (
                                <React.Fragment key={lIdx}>
                                    {parseInline(line.replace(/^>\s?/, '').trim())}
                                    {lIdx < lines.length - 1 && <br />}
                                </React.Fragment>
                            ))}
                        </blockquote>
                    );
                }

                // Handle Lists (starting with -)
                if (lines.length > 0 && lines[0].trim().startsWith('-')) {
                    return (
                        <ul key={index} className="list-disc list-outside space-y-1 ml-5 text-black/70">
                            {lines.map((line, lIdx) => {
                                const cleanLine = line.replace(/^-/, '').trim();
                                if (!cleanLine) return null;
                                return (
                                    <li key={lIdx} className="leading-relaxed">
                                        {parseInline(cleanLine)}
                                    </li>
                                );
                            })}
                        </ul>
                    );
                }

                // Handle Old Specific Headers (simple detection: ending with ':')
                if (lines.length === 1 && lines[0].trim().endsWith(':')) {
                    return (
                        <h3 key={index} className="text-xl font-semibold text-black mt-4 mb-1">
                            {parseInline(lines[0])}
                        </h3>
                    );
                }

                // Default: Paragraphs
                return (
                    <p key={index} className="text-black/70 leading-relaxed m-0 p-0">
                        {lines.map((line, lIdx) => (
                            <React.Fragment key={lIdx}>
                                {parseInline(line)}
                                {lIdx < lines.length - 1 && <br />}
                            </React.Fragment>
                        ))}
                    </p>
                );
            })}
        </div>
    );
};

/**
 * Simple helper to handle basic inline bolding (**text**)
 */
function parseInline(text: string) {
    const parts = text.split(/(\*\*.*?\*\*)/);
    return parts.map((part, i) => {
        if (part.startsWith('**') && part.endsWith('**')) {
            return (
                <strong key={i} className="font-semibold text-black">
                    {part.slice(2, -2)}
                </strong>
            );
        }
        return part;
    });
}
