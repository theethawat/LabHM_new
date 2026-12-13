import { highlightTranslations, homeTranslations } from "../../translations";
import { useLanguage } from "@/contexts/language-context";

export default function FeatureBanner() {
  const { language } = useLanguage();
  const ht = homeTranslations[language];
  const hlt = highlightTranslations[language];
  return (
    <section className="bg-slate-50 py-12 md:py-16">
      <div className="container">
        <h2 className="text-3xl font-bold mb-8 pb-2 border-b border-gray-200 flex items-center">
          Highlight{" "}
          <span className="ml-4 text-lg font-normal">
            {language === "en" ? "" : ht.highlight}
          </span>
        </h2>
        <div
          className="relative overflow-hidden bg-cover bg-center bg-position-[center_top_1rem] px-6 py-10 text-white md:px-12 md:py-14 "
          style={{
            backgroundImage:
              "linear-gradient(110deg, rgba(2, 6, 23, 0.68), rgba(30, 27, 75, 0.53)), url('/images/vtca2026/VTCA2026_main_morning.webp')",
          }}
        >
          <div
            aria-hidden="true"
            className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          />
          <div className="relative grid gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
            <div className="max-w-3xl">
              <p className="mb-5 inline-flex rounded-md border border-blue-200/30 bg-blue-300/10 px-4 py-1.5 text-sm font-semibold tracking-wide text-blue-100">
                {hlt.vtca2026.internationalCollab}
              </p>
              <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">
                VTCA 2026
              </h2>
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">
                The 8th International Conference on Smart Vehicular Technology,
                Transportation, Communication and Applications.
              </p>
              <hr className="my-5 border-blue-100/30" />
              <p className="mt-5 max-w-2xl text-lg leading-relaxed text-blue-100">
                {hlt.vtca2026.description}
              </p>
            </div>
            <a
              href="/news/detail/vtca2026"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 py-3 font-semibold text-blue-950 transition-colors hover:bg-blue-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {hlt.vtca2026.clickButton}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
