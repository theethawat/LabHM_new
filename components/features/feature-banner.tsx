export default function FeatureBanner() {
  return (
    <section className="bg-slate-50 py-12 md:py-16">
      <div className="container">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-950 via-slate-900 to-indigo-950 px-6 py-10 text-white shadow-xl md:px-12 md:py-14">
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex rounded-full border border-blue-200/30 bg-blue-300/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-100">
                A significant success
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-4xl">
                VTCD2026 8th International Conference on Smart Vehicular
                Technology, Transportation, Communication and Applications
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">
                The conference has successfully concluded. Visit the feature
                page to revisit this important milestone.
              </p>
            </div>
            <a
              href="https://www.cc.miyazaki-u.ac.jp/imagelab/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-blue-950 transition-colors hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              View conference highlights
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
