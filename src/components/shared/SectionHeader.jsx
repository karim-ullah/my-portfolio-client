const SectionHeader = ({ eyebrow, title, accent, description }) => {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p className="inline-flex rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm font-medium text-sky-200">
        {eyebrow}
      </p>
      <h2 className="mt-5 text-3xl font-bold tracking-normal text-white sm:text-4xl">
        {title} <span className="text-sky-400">{accent}</span>
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
      ) : null}
    </div>
  );
};

export default SectionHeader;
