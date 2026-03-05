
interface SectionHeaderProps {
  tagline?: string;
  title: string;
  description: string;
  subDescription?: string;
}

const SectionHeader = (props: SectionHeaderProps) => {
  const { tagline, title, description, subDescription } = props;
  return (
    <div className="text-center max-w-4xl mx-auto">
      {tagline && (
        <span className="inline-block bg-slate-100 text-slate-600 text-xs font-medium px-4 py-2 rounded-full mb-4 sm:mb-5 lg:mb-6 uppercase">
          {tagline}
        </span>
      )}
      <h2 className="text-2xl sm:text-3xl md:text-4xl font-semibold mb-4 sm:mb-5 lg:mb-6">{title}</h2>
      <div className="space-y-3 md:px-8 text-sm sm:text-base">
        <p>
            {description}
        </p>
        {subDescription && <p>{subDescription}</p>}
      </div>
    </div>
  );
};

export default SectionHeader;
