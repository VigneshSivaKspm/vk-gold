import { useState } from "react";
import { ArrowUp, MessageCircle, Phone, PhoneCall, X } from "lucide-react";
import { getPhoneHref, getWhatsappUrl } from "@/config/brand";
import { getDictionary } from "@/i18n";
import { useScrollFrame } from "@/hooks/useScrollFrame";
import { prefersReducedMotionNow } from "@/hooks/useReducedMotionPreference";
import { useConsultationModal, useToast } from "@/components/providers/AppProviders";
import type { Locale } from "@/types";

export function FloatingActions({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { isOpen, openModal } = useConsultationModal();
  const [showBackToTop, setShowBackToTop] = useState(false);

  const whatsappUrl = getWhatsappUrl(locale);
  const phoneHref = getPhoneHref();

  useScrollFrame(() => setShowBackToTop(window.scrollY > 460));

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotionNow() ? "auto" : "smooth" });
  };

  if (isOpen) return null;

  return (
    <>
      {/* Desktop & Tablet Floating Controls (bottom-right, clear of primary content) */}
      <div className="fixed bottom-6 right-5 z-40 hidden flex-col items-end gap-3 md:flex">
        {showBackToTop && (
          <button
            type="button"
            onClick={scrollToTop}
            aria-label={dict.floating.backToTopLabel}
            className="anim-pop inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/55 bg-[#FFFCF5] text-[#420F1D] shadow-lg transition-colors hover:bg-[#F8F2E7]"
          >
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
        )}

        {whatsappUrl && (
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dict.floating.whatsappTooltip}
            className="group inline-flex items-center gap-2 rounded-full border border-[#126E47]/35 bg-[#FFFCF5] px-4 py-2.5 text-xs font-semibold text-[#126E47] shadow-lg transition-colors hover:bg-[#126E47] hover:text-[#FFFCF5]"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        )}

        <button
          type="button"
          onClick={() => openModal({ preselectedService: "general_consultation" })}
          className="group relative inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C49A45]/60 bg-[#420F1D] px-4 py-3 text-xs font-semibold text-[#FFFCF5] shadow-[0_14px_30px_-10px_rgba(66,15,29,0.55)] transition-colors hover:bg-[#300B15]"
        >
          <span className="btn-sheen-overlay" aria-hidden="true" />
          <PhoneCall className="relative z-10 h-4 w-4 text-[#E7D1A2]" aria-hidden="true" />
          <span className="relative z-10">{dict.floating.callbackLabel}</span>
        </button>
      </div>

      {/* Mobile Bottom Contact Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#C49A45]/35 bg-[#FFFCF5] px-3 py-2.5 shadow-[0_-10px_28px_-14px_rgba(66,15,29,0.2)] md:hidden">
        <div className="mx-auto flex max-w-md items-center gap-2">
          {phoneHref && (
            <a
              href={phoneHref}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#C49A45]/50 bg-[#F8F2E7] px-3 py-2.5 text-xs font-semibold text-[#420F1D]"
            >
              <Phone className="h-3.5 w-3.5 text-[#855E13]" aria-hidden="true" />
              <span>{dict.floating.callLabel}</span>
            </a>
          )}

          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#126E47]/35 bg-[#FFFCF5] px-3 py-2.5 text-xs font-semibold text-[#126E47]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          )}

          <button
            type="button"
            onClick={() => openModal({ preselectedService: "general_consultation" })}
            className="inline-flex flex-[1.4] cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#420F1D] px-4 py-2.5 text-xs font-semibold text-[#FFFCF5] shadow-md"
          >
            <PhoneCall className="h-3.5 w-3.5 text-[#E7D1A2]" aria-hidden="true" />
            <span>{dict.floating.callbackLabel}</span>
          </button>

          {showBackToTop && (
            <button
              type="button"
              onClick={scrollToTop}
              aria-label={dict.floating.backToTopLabel}
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#C49A45]/45 bg-[#F8F2E7] text-[#420F1D]"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}

export function ToastViewport() {
  const { toasts, dismissToast } = useToast();

  return (
    <div
      aria-live="polite"
      className="pointer-events-none fixed right-4 top-20 z-[70] flex w-full max-w-sm flex-col gap-2.5 px-2 sm:px-0"
    >
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`anim-slide-in pointer-events-auto flex items-start justify-between gap-3 rounded-2xl border p-4 shadow-xl ${
              toast.tone === "success"
                ? "border-[#126E47]/35 bg-[#FFFCF5] text-[#126E47]"
                : toast.tone === "warning"
                  ? "border-[#9A3412]/35 bg-[#FFFCF5] text-[#9A3412]"
                  : "border-[#C49A45]/45 bg-[#FFFCF5] text-[#420F1D]"
            }`}
          >
            <div>
              <div className="text-sm font-semibold">{toast.title}</div>
              {toast.description && (
                <p className="mt-1 text-xs leading-relaxed text-[#5E5751]">
                  {toast.description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="cursor-pointer rounded-full p-1 text-[#5E5751] hover:bg-[#F8F2E7] hover:text-[#201C1A]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
    </div>
  );
}
