import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { EnquiryServiceType } from "@/types";

interface ConsultationOpenOptions {
  preselectedService?: EnquiryServiceType;
  prefilledNotes?: string;
}

interface ConsultationContextValue {
  isOpen: boolean;
  openModal: (options?: ConsultationOpenOptions) => void;
  closeModal: () => void;
  preselectedService: EnquiryServiceType;
  prefilledNotes: string;
}

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export interface ToastMessage {
  id: string;
  tone: "success" | "info" | "warning";
  title: string;
  description?: string;
}

interface ToastContextValue {
  toasts: ToastMessage[];
  pushToast: (toast: Omit<ToastMessage, "id">) => void;
  dismissToast: (id: string) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useConsultationModal(): ConsultationContextValue {
  const ctx = useContext(ConsultationContext);
  if (!ctx) {
    throw new Error("useConsultationModal must be used inside AppProviders");
  }
  return ctx;
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used inside AppProviders");
  }
  return ctx;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [preselectedService, setPreselectedService] =
    useState<EnquiryServiceType>("general_consultation");
  const [prefilledNotes, setPrefilledNotes] = useState("");
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const openModal = useCallback((options?: ConsultationOpenOptions) => {
    if (options?.preselectedService) {
      setPreselectedService(options.preselectedService);
    }
    if (options?.prefilledNotes !== undefined) {
      setPrefilledNotes(options.prefilledNotes);
    }
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const pushToast = useCallback(
    (toast: Omit<ToastMessage, "id">) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
      window.setTimeout(() => {
        dismissToast(id);
      }, 6000);
    },
    [dismissToast],
  );

  const consultationValue = useMemo(
    () => ({ isOpen, openModal, closeModal, preselectedService, prefilledNotes }),
    [isOpen, openModal, closeModal, preselectedService, prefilledNotes],
  );

  const toastValue = useMemo(
    () => ({ toasts, pushToast, dismissToast }),
    [toasts, pushToast, dismissToast],
  );

  return (
    <ToastContext.Provider value={toastValue}>
      <ConsultationContext.Provider value={consultationValue}>
        {children}
      </ConsultationContext.Provider>
    </ToastContext.Provider>
  );
}
