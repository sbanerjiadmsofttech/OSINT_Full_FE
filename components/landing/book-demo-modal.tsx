"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type DemoFormData = {
  name: string;
  email: string;
  phone: string;
  company: string;
};

type DemoFormErrors = Partial<Record<keyof DemoFormData, string>>;

const PUBLIC_EMAIL_DOMAINS = new Set([
  "gmail.com",
  "googlemail.com",
  "yahoo.com",
  "ymail.com",
  "rocketmail.com",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "msn.com",
  "aol.com",
  "icloud.com",
  "me.com",
  "mac.com",
  "proton.me",
  "protonmail.com",
  "pm.me",
  "mail.com",
  "gmx.com",
  "zoho.com",
  "yandex.com",
  "qq.com",
  "163.com",
  "rediffmail.com",
]);

export const BOOK_DEMO_EVENT = "landing:open-book-demo";

export function openBookDemoForm() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(BOOK_DEMO_EVENT));
  }
}

export function BookDemoModal() {
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [formData, setFormData] = useState<DemoFormData>({
    name: "",
    email: "",
    phone: "",
    company: "",
  });
  const [errors, setErrors] = useState<DemoFormErrors>({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isFormValid = useMemo(() => {
    return (
      formData.name.trim() &&
      formData.email.trim() &&
      formData.phone.trim() &&
      formData.company.trim()
    );
  }, [formData]);

  useEffect(() => {
    const handleOpen = () => {
      setIsDemoModalOpen(true);
      setIsSubmitted(false);
    };

    window.addEventListener(BOOK_DEMO_EVENT, handleOpen);
    return () => window.removeEventListener(BOOK_DEMO_EVENT, handleOpen);
  }, []);

  const closeDemoModal = () => {
    setIsDemoModalOpen(false);
    setErrors({});
  };

  const getEmailError = (emailValue: string) => {
    const email = emailValue.trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return "Enter a valid email address.";
    }

    const domain = email.split("@")[1];
    if (PUBLIC_EMAIL_DOMAINS.has(domain)) {
      return "Please use your company email domain.";
    }

    return "";
  };

  const validateForm = () => {
    const nextErrors: DemoFormErrors = {};

    if (!formData.name.trim()) {
      nextErrors.name = "Name is required.";
    }

    if (!formData.email.trim()) {
      nextErrors.email = "Email is required.";
    } else {
      const emailError = getEmailError(formData.email);
      if (emailError) nextErrors.email = emailError;
    }

    if (!formData.phone.trim()) {
      nextErrors.phone = "Phone number is required.";
    } else {
      const digitsOnly = formData.phone.replace(/\D/g, "");
      if (digitsOnly.length < 8) {
        nextErrors.phone = "Enter a valid phone number.";
      }
    }

    if (!formData.company.trim()) {
      nextErrors.company = "Company name is required.";
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (field: keyof DemoFormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateForm()) return;

    setIsSubmitted(true);
    setFormData({
      name: "",
      email: "",
      phone: "",
      company: "",
    });
    setErrors({});
  };

  if (!isDemoModalOpen) return null;

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center px-4 py-6 bg-[var(--modal-overlay-bg)] backdrop-blur-sm">
      <div className="w-full max-w-xl rounded-2xl border border-[var(--table-border)] bg-[var(--theme-card-bg)] p-6 sm:p-8 shadow-[0_12px_40px_rgba(0,0,0,0.35)]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-[var(--theme-text)]">
              Book a Demo
            </h2>
            <p className="mt-2 text-sm text-[var(--theme-text-secondary)]">
              Share your details and our team will contact you shortly.
            </p>
          </div>
          <button
            type="button"
            onClick={closeDemoModal}
            className="h-9 w-9 rounded-full border border-[var(--table-border)] text-[var(--theme-text)] hover:bg-[var(--action-btn-bg)] transition-colors"
            aria-label="Close form"
          >
            X
          </button>
        </div>

        {isSubmitted ? (
          <div className="mt-6 rounded-xl border border-[var(--theme-color)] bg-[var(--action-btn-bg)] p-4 text-sm text-[var(--theme-text)]">
            Thanks. We received your details and will get back to you soon.
          </div>
        ) : (
          <form className="mt-6 space-y-4" onSubmit={handleSubmit} noValidate>
            <div>
              <label
                htmlFor="demo-name"
                className="mb-1.5 block text-sm font-medium text-[var(--theme-text)]"
              >
                Full Name *
              </label>
              <input
                id="demo-name"
                type="text"
                value={formData.name}
                onChange={(event) => handleChange("name", event.target.value)}
                placeholder="Your full name"
                className="w-full rounded-xl border border-[var(--table-border)] bg-[var(--theme-bg)] px-4 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-label)] focus:border-[var(--theme-color)]"
              />
              {errors.name && (
                <p className="mt-1 text-xs text-[var(--Error600)]">{errors.name}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="demo-email"
                className="mb-1.5 block text-sm font-medium text-[var(--theme-text)]"
              >
                Work Email *
              </label>
              <input
                id="demo-email"
                type="email"
                value={formData.email}
                onChange={(event) => handleChange("email", event.target.value)}
                placeholder="name@company.com"
                className="w-full rounded-xl border border-[var(--table-border)] bg-[var(--theme-bg)] px-4 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-label)] focus:border-[var(--theme-color)]"
              />
              {errors.email && (
                <p className="mt-1 text-xs text-[var(--Error600)]">{errors.email}</p>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="demo-phone"
                  className="mb-1.5 block text-sm font-medium text-[var(--theme-text)]"
                >
                  Phone Number *
                </label>
                <input
                  id="demo-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(event) => handleChange("phone", event.target.value)}
                  placeholder="+1 234 567 890"
                  className="w-full rounded-xl border border-[var(--table-border)] bg-[var(--theme-bg)] px-4 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-label)] focus:border-[var(--theme-color)]"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs text-[var(--Error600)]">{errors.phone}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="demo-company"
                  className="mb-1.5 block text-sm font-medium text-[var(--theme-text)]"
                >
                  Company Name *
                </label>
                <input
                  id="demo-company"
                  type="text"
                  value={formData.company}
                  onChange={(event) => handleChange("company", event.target.value)}
                  placeholder="Your company"
                  className="w-full rounded-xl border border-[var(--table-border)] bg-[var(--theme-bg)] px-4 py-2.5 text-sm text-[var(--theme-text)] placeholder:text-[var(--theme-text-label)] focus:border-[var(--theme-color)]"
                />
                {errors.company && (
                  <p className="mt-1 text-xs text-[var(--Error600)]">{errors.company}</p>
                )}
              </div>
            </div>

            <div className="pt-2 flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
              <button
                type="button"
                onClick={closeDemoModal}
                className="rounded-xl border border-[var(--table-border)] px-5 py-2.5 text-sm font-semibold text-[var(--theme-text)] hover:bg-[var(--action-btn-bg)] transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={!isFormValid}
                className="rounded-xl bg-[var(--theme-color)] px-5 py-2.5 text-sm font-semibold text-white disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 transition"
              >
                Submit Demo Request
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
