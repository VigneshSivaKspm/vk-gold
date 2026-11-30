import { useEffect } from "react";
import { X } from "lucide-react";
import { getDictionary } from "@/i18n";
import { useConsultationModal } from "@/components/providers/AppProviders";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import type { Locale } from "@/types";

export function ConsultationModal({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { isOpen, closeModal, preselectedService, prefilledNotes } =
    useConsultationModal();

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };
    document.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  return (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="vk-consultation-modal-title"
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 sm:p-6"
        >
          {/* Backdrop */}
          <div
            onClick={closeModal}
            className="anim-fade absolute inset-0 bg-[#201C1A]/55"
          />

          {/* Modal Card */}
          <div className="anim-pop relative z-10 max-h-[90vh] w-full max-w-xl overflow-y-auto overscroll-contain rounded-3xl border border-[#C49A45]/45 bg-[#FFFCF5] p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#C49A45]/25 pb-4">
              <div>
                <h2
                  id="vk-consultation-modal-title"
                  className="font-serif text-2xl font-semibold text-[#420F1D]"
                >
                  {dict.enquiry.modalTitle}
                </h2>
                <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
                  {dict.enquiry.modalSubtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={closeModal}
                aria-label={dict.enquiry.closeModal}
                className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/40 bg-[#F8F2E7] text-[#420F1D] transition-colors hover:bg-[#E7D1A2]/45"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <EnquiryForm
                locale={locale}
                defaultService={preselectedService}
                defaultMessage={prefilledNotes}
              />
            </div>
          </div>
        </div>
  );
}
