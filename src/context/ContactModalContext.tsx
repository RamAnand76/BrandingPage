"use client";

import React, { createContext, useContext, useEffect, useState, ReactNode } from "react";
import dynamic from "next/dynamic";

// The form stack (react-hook-form, zod, dialog) only loads the first time the modal is opened.
const ContactModal = dynamic(() => import("@/components/ContactModal").then((m) => m.ContactModal), { ssr: false });

interface ContactModalContextType {
  isContactModalOpen: boolean;
  setContactModalOpen: (open: boolean) => void;
  /** Open the form with a service already chosen (Solutions quote buttons). */
  openContactFor: (service: string) => void;
}

const ContactModalContext = createContext<ContactModalContextType | undefined>(undefined);

export const ContactModalProvider = ({ children }: { children: ReactNode }) => {
  const [isContactModalOpen, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const [service, setService] = useState<string | undefined>();
  // A plain open starts with no service chosen, so a preset from an earlier quote button doesn't stick.
  const setContactModalOpen = (open: boolean) => {
    if (open) setService(undefined);
    setOpen(open);
  };
  const openContactFor = (s: string) => {
    setService(s);
    setOpen(true);
  };
  useEffect(() => {
    if (isContactModalOpen) setEverOpened(true);
  }, [isContactModalOpen]);

  return (
    <ContactModalContext.Provider value={{ isContactModalOpen, setContactModalOpen, openContactFor }}>
      {children}
      {everOpened && <ContactModal isOpen={isContactModalOpen} onOpenChange={setOpen} service={service} />}
    </ContactModalContext.Provider>
  );
};

export const useContactModal = () => {
  const context = useContext(ContactModalContext);
  if (context === undefined) {
    throw new Error("useContactModal must be used within a ContactModalProvider");
  }
  return context;
};
