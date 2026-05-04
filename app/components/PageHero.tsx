type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
};

export default function PageHero({ eyebrow, title, copy }: PageHeroProps) {
  return (
    <section className="px-4 py-10 sm:px-6 lg:py-14">
      <div className="mx-auto max-w-7xl">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-stone-500">
          {eyebrow}
        </p>
        <h1 className="mt-3 max-w-4xl text-4xl font-semibold tracking-[-0.06em] text-stone-950 sm:text-6xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-stone-700 sm:text-lg sm:leading-8">{copy}</p>
      </div>
    </section>
  );
}
