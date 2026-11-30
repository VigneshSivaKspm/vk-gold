import { Link } from "react-router";
import { getDictionary } from "@/i18n";
import { VkGoldLogo } from "@/components/ui/VkGoldLogo";

export function NotFoundPage() {
  const en = getDictionary("en");
  const ta = getDictionary("ta");

  return (
    <div className="flex min-h-screen flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl rounded-[2rem] border border-[#C49A45]/45 bg-gradient-to-br from-[#FFFCF5] to-[#F8F2E7] p-8 text-center shadow-[0_24px_60px_-24px_rgba(66,15,29,0.2)] sm:p-12">
        <div className="flex justify-center">
          <VkGoldLogo locale="en" showTamilSub={true} size="lg" />
        </div>

        <div className="mt-8 inline-flex rounded-full border border-[#C49A45]/50 bg-[#FFFCF5] px-4 py-1 font-serif text-sm font-bold tracking-widest text-[#855E13]">
          404 · PAGE NOT FOUND
        </div>

        <h1 className="mt-4 font-serif text-3xl font-semibold text-[#420F1D] sm:text-4xl">
          {en.pages.notFound.title}
        </h1>
        <p className="mt-2 text-base font-medium text-[#420F1D]/85">{ta.pages.notFound.title}</p>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-[#5E5751]">
          {en.pages.notFound.description}
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#420F1D] px-6 py-2.5 text-sm font-semibold text-[#FFFCF5] shadow-md transition-colors hover:bg-[#300B15]"
          >
            {en.pages.notFound.backHome}
          </Link>
          <Link
            to="/ta"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#C49A45]/60 bg-[#FFFCF5] px-6 py-2.5 text-sm font-semibold text-[#420F1D] transition-colors hover:bg-[#F8F2E7]"
          >
            {ta.pages.notFound.backHome} (தமிழ்)
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#C49A45]/45 px-5 py-2.5 text-sm font-semibold text-[#420F1D] transition-colors hover:bg-[#F8F2E7]"
          >
            {en.pages.notFound.exploreServices}
          </Link>
        </div>
      </div>
    </div>
  );
}
