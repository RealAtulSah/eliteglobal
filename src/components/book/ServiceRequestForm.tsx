"use client";

import { useState, useRef, useEffect, useId, useMemo, useSyncExternalStore } from "react";
import { useForm, useWatch } from "react-hook-form";
import { ArrowRight, CheckCircle2, ChevronDown, Check, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { servicesCatalog } from "@/data/servicesCatalog";

export interface CustomSelectOption {
  value: string;
  label: string;
}

const TALK_TO_EXPERT_SLUG = "talk-to-expert";

const PREFERRED_TIME_SLOTS = [
  "10:00 AM - 02:00 PM IST",
  "02:00 PM - 06:00 PM IST",
  "06:00 PM - 10:00 PM IST",
  "10:00 PM - 02:00 AM IST",
  "02:00 AM - 06:00 AM IST",
  "06:00 AM - 10:00 AM IST",
] as const;

const SUPPORT_PREFERENCES = [
  "Remote Support",
  "On-site Support",
  "Consultation",
  "Talk to Expert",
] as const;

const CONTACT_METHODS = ["Email", "Phone", "Either"] as const;

interface ServiceRequestFormValues {
  fullName: string;
  email: string;
  phone: string;
  company: string;
  serviceCategory: string;
  subService: string;
  requirement: string;
  preference: string;
  contactMethod: string;
  preferredDate: string;
  preferredTime: string;
  additional: string;
}

function getLocalDateString(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function normalizeCategorySlug(slug: string): string {
  if (!slug) return "";
  if (slug === "not-sure" || slug === TALK_TO_EXPERT_SLUG) {
    return TALK_TO_EXPERT_SLUG;
  }
  return servicesCatalog.some((cat) => cat.slug === slug) ? slug : "";
}

interface CustomSelectProps {
  id: string;
  labelId: string;
  name: string;
  options: CustomSelectOption[];
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  required?: boolean;
  ariaInvalid?: boolean;
  ariaDescribedBy?: string;
}

function CustomSelect({
  id,
  labelId,
  name,
  options,
  value,
  onChange,
  placeholder,
  required = false,
  ariaInvalid = false,
  ariaDescribedBy,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState<number>(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const listboxRef = useRef<HTMLUListElement>(null);
  const reactId = useId();
  const listboxId = `${id}-listbox-${reactId}`;

  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && highlightedIndex >= 0 && listboxRef.current) {
      const activeEl = listboxRef.current.children[highlightedIndex] as HTMLElement | undefined;
      activeEl?.scrollIntoView({ block: "nearest" });
    }
  }, [isOpen, highlightedIndex]);

  const openDropdown = () => {
    const currentIdx = options.findIndex((opt) => opt.value === value);
    setHighlightedIndex(currentIdx >= 0 ? currentIdx : 0);
    setIsOpen(true);
  };

  const toggleDropdown = () => {
    if (isOpen) {
      setIsOpen(false);
    } else {
      openDropdown();
    }
  };

  const selectOption = (optValue: string) => {
    onChange(optValue);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (options.length === 0) return;

    switch (e.key) {
      case "ArrowDown": {
        e.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          setHighlightedIndex((prev) => (prev + 1) % options.length);
        }
        break;
      }
      case "ArrowUp": {
        e.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else {
          setHighlightedIndex((prev) => (prev - 1 + options.length) % options.length);
        }
        break;
      }
      case "Home": {
        if (isOpen) {
          e.preventDefault();
          setHighlightedIndex(0);
        }
        break;
      }
      case "End": {
        if (isOpen) {
          e.preventDefault();
          setHighlightedIndex(options.length - 1);
        }
        break;
      }
      case "Enter":
      case " ": {
        e.preventDefault();
        if (!isOpen) {
          openDropdown();
        } else if (highlightedIndex >= 0 && highlightedIndex < options.length) {
          selectOption(options[highlightedIndex].value);
        }
        break;
      }
      case "Escape": {
        if (isOpen) {
          e.preventDefault();
          setIsOpen(false);
          buttonRef.current?.focus();
        }
        break;
      }
      case "Tab": {
        if (isOpen) {
          setIsOpen(false);
        }
        break;
      }
      default:
        break;
    }
  };

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={buttonRef}
        id={id}
        type="button"
        role="combobox"
        aria-expanded={isOpen}
        aria-haspopup="listbox"
        aria-controls={listboxId}
        aria-labelledby={labelId}
        aria-required={required}
        aria-invalid={ariaInvalid}
        aria-describedby={ariaDescribedBy}
        aria-activedescendant={
          isOpen && highlightedIndex >= 0 ? `${listboxId}-opt-${highlightedIndex}` : undefined
        }
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-white text-left flex items-center justify-between cursor-pointer outline-none transition-all focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 ${
          ariaInvalid ? "border-red-500" : "border-slate-200"
        } ${selectedOption ? "text-[#0D2547] font-medium" : "text-slate-500"}`}
      >
        <span className="truncate pr-3">{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
          aria-hidden="true"
          className={`w-4 h-4 text-[#0768C7] shrink-0 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <ul
          ref={listboxRef}
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          tabIndex={-1}
          onKeyDown={handleKeyDown}
          className="absolute z-50 top-full left-0 right-0 mt-1.5 max-h-72 overflow-y-auto bg-white border border-slate-200 rounded-xl shadow-md py-1 focus:outline-none"
        >
          {options.map((opt, idx) => {
            const isSelected = opt.value === value;
            const isHighlighted = idx === highlightedIndex;
            return (
              <li
                key={opt.value || "__empty"}
                id={`${listboxId}-opt-${idx}`}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setHighlightedIndex(idx)}
                onClick={() => selectOption(opt.value)}
                className={`px-4 py-3 min-h-[48px] cursor-pointer transition-colors text-base flex items-center justify-between gap-2 ${
                  isSelected
                    ? "bg-[#0768C7] text-white font-semibold"
                    : isHighlighted
                    ? "bg-[#E8F2FC] text-[#0D2547] font-medium"
                    : "text-[#0D2547] hover:bg-[#E8F2FC]"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
              </li>
            );
          })}
        </ul>
      )}
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

const inputBaseClass =
  "w-full min-h-[48px] px-4 py-3 text-base rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] placeholder:text-slate-400 bg-white";

const emptySubscribe = () => () => {};
const getClientMinDate = () => getLocalDateString(new Date());
const getServerMinDate = () => "";

export function ServiceRequestForm() {
  const [submittedData, setSubmittedData] = useState<ServiceRequestFormValues | null>(null);
  const minDateStr = useSyncExternalStore(emptySubscribe, getClientMinDate, getServerMinDate);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    reset,
    formState: { errors },
  } = useForm<ServiceRequestFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      company: "",
      serviceCategory: "",
      subService: "",
      requirement: "",
      preference: "",
      contactMethod: "Either",
      preferredDate: "",
      preferredTime: "",
      additional: "",
    },
  });

  const categorySlug = useWatch({ control, name: "serviceCategory" });
  const subServiceSlug = useWatch({ control, name: "subService" });

  const categoryOptions: CustomSelectOption[] = useMemo(
    () => [
      ...servicesCatalog.map((cat) => ({
        value: cat.slug,
        label: `${cat.categoryNumber}. ${cat.title}${cat.comingSoon ? " (Coming Soon)" : ""}`,
      })),
      { value: TALK_TO_EXPERT_SLUG, label: "Talk to Expert - Help Me Choose the Right Service" },
    ],
    []
  );

  const selectedCategory = useMemo(
    () => servicesCatalog.find((cat) => cat.slug === categorySlug),
    [categorySlug]
  );

  const subServiceOptions: CustomSelectOption[] = useMemo(() => {
    if (!selectedCategory || selectedCategory.subServices.length === 0) {
      return [];
    }
    return [
      { value: "", label: "All / General inquiry for this category" },
      ...selectedCategory.subServices.map((sub) => ({
        value: sub.slug,
        label: `${sub.title}${sub.comingSoon ? " (Coming Soon)" : ""}`,
      })),
    ];
  }, [selectedCategory]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("category");
    const serviceParam = params.get("service");
    const preferenceParam = params.get("preference");

    if (categoryParam) {
      const normalized = normalizeCategorySlug(categoryParam);
      if (normalized) {
        setValue("serviceCategory", normalized, { shouldValidate: true });
        if (serviceParam && normalized !== TALK_TO_EXPERT_SLUG) {
          const matchedCat = servicesCatalog.find((cat) => cat.slug === normalized);
          if (matchedCat?.subServices.some((sub) => sub.slug === serviceParam)) {
            setValue("subService", serviceParam);
          }
        }
      }
    }

    if (preferenceParam) {
      const lowerPref = preferenceParam.toLowerCase();
      if (lowerPref === "not-sure" || lowerPref === TALK_TO_EXPERT_SLUG || lowerPref === "talk to expert") {
        setValue("preference", "Talk to Expert");
      } else {
        const matchedPref = SUPPORT_PREFERENCES.find((p) => p.toLowerCase() === lowerPref);
        if (matchedPref) {
          setValue("preference", matchedPref);
        }
      }
    }
  }, [setValue]);

  useEffect(() => {
    const handlePreselect = (e: Event) => {
      const customEvent = e as CustomEvent<{ categorySlug?: string; subServiceSlug?: string }>;
      if (customEvent.detail?.categorySlug) {
        const normalized = normalizeCategorySlug(customEvent.detail.categorySlug);
        if (normalized) {
          setSubmittedData(null);
          setValue("serviceCategory", normalized, { shouldValidate: true });
          setValue("subService", customEvent.detail.subServiceSlug || "");
        }
      }
    };
    window.addEventListener("book:select-service", handlePreselect);
    return () => window.removeEventListener("book:select-service", handlePreselect);
  }, [setValue]);

  const handleCategoryChange = (nextSlug: string) => {
    setValue("serviceCategory", nextSlug, { shouldValidate: true });
    setValue("subService", "");
  };

  const onSubmit = (data: ServiceRequestFormValues) => {
    setSubmittedData(data);
  };

  const onError = (formErrors: typeof errors) => {
    if (formErrors.serviceCategory && !formErrors.fullName && !formErrors.email && !formErrors.phone) {
      document.getElementById("service-category")?.focus();
    }
  };

  if (submittedData) {
    const isTalkToExpert =
      submittedData.serviceCategory === TALK_TO_EXPERT_SLUG ||
      submittedData.preference === "Talk to Expert";
    const submittedCategoryLabel =
      categoryOptions.find((opt) => opt.value === submittedData.serviceCategory)?.label ||
      submittedData.serviceCategory;

    return (
      <section id="service-form" className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB] scroll-mt-24 border-y border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-center">
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200">
            <div className="w-20 h-20 bg-[#E8F2FC] text-[#0768C7] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" aria-hidden="true" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D2547] mb-4">Request Submitted</h2>
            <p className="text-slate-600 mb-6 text-base sm:text-lg">
              {isTalkToExpert
                ? "Thank you for reaching out. Our team has received your Talk to Expert request and will connect with you shortly to recommend the right IT services."
                : "Thank you for reaching out. Your service request has been securely submitted, and our team will get in touch with you shortly."}
            </p>
            <div className="bg-[#F4F7FB] border border-slate-200 rounded-2xl p-4 sm:p-5 text-left text-sm text-[#0D2547] space-y-1.5 mb-8">
              <p>
                <span className="font-semibold">Service Category:</span> {submittedCategoryLabel}
              </p>
              {submittedData.preference && (
                <p>
                  <span className="font-semibold">Support Preference:</span> {submittedData.preference}
                </p>
              )}
              {submittedData.preferredDate && (
                <p>
                  <span className="font-semibold">Preferred Date:</span> {submittedData.preferredDate}
                </p>
              )}
              {submittedData.preferredTime && (
                <p>
                  <span className="font-semibold">Preferred Time:</span> {submittedData.preferredTime}
                </p>
              )}
            </div>
            <Button
              type="button"
              onClick={() => {
                reset();
                setSubmittedData(null);
              }}
              className="w-full sm:w-auto min-h-[48px] px-8 py-3.5 rounded-full font-bold bg-[#0768C7] hover:bg-[#0553A1] text-white cursor-pointer"
            >
              Submit Another Request
            </Button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="service-form" className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB] scroll-mt-24 border-y border-slate-200/80">
      <div className="mx-auto px-4 sm:px-6 max-w-6xl">
        <div className="bg-white rounded-3xl p-5 sm:p-8 md:p-12 border border-slate-200">
          <div className="mb-8 sm:mb-10 border-b border-slate-200 pb-5 sm:pb-6">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2547] tracking-tight">Request Your Service</h2>
            <p className="text-slate-600 text-sm mt-2">
              Complete the form below to book support across any of our 12 service categories.
            </p>
          </div>

          <form noValidate onSubmit={handleSubmit(onSubmit, onError)} autoComplete="off" className="space-y-8 sm:space-y-10">
            {/* Section 1: Your Information */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">1</span>
                Your Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-semibold text-[#0D2547] block">Full Name*</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="Enter your full name"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    className={`${inputBaseClass} ${errors.fullName ? "border-red-500" : ""}`}
                    {...register("fullName", { required: "Please enter your full name." })}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" role="alert" className="text-xs font-medium text-red-600">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-[#0D2547] block">Business Email*</label>
                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your business email"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className={`${inputBaseClass} ${errors.email ? "border-red-500" : ""}`}
                    {...register("email", {
                      required: "Please enter your business email.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Please enter a valid email address.",
                      },
                    })}
                  />
                  {errors.email && (
                    <p id="email-error" role="alert" className="text-xs font-medium text-red-600">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-[#0D2547] block">Phone Number*</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="Enter your phone number"
                    autoComplete="off"
                    spellCheck={false}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    className={`${inputBaseClass} ${errors.phone ? "border-red-500" : ""}`}
                    {...register("phone", { required: "Please enter your phone number." })}
                  />
                  {errors.phone && (
                    <p id="phone-error" role="alert" className="text-xs font-medium text-red-600">
                      {errors.phone.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-[#0D2547] block">Company Name</label>
                  <input
                    type="text"
                    id="company"
                    placeholder="Enter your company name"
                    autoComplete="off"
                    spellCheck={false}
                    className={inputBaseClass}
                    {...register("company")}
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Service Details */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">2</span>
                Service Details
              </h3>
              <div className="space-y-5 sm:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2">
                    <label id="service-category-label" htmlFor="service-category" className="text-sm font-semibold text-[#0D2547] block">
                      Service Category*
                    </label>
                    <input
                      type="hidden"
                      {...register("serviceCategory", {
                        required: "Please select a service category before submitting.",
                      })}
                    />
                    <CustomSelect
                      id="service-category"
                      labelId="service-category-label"
                      name="serviceCategory"
                      options={categoryOptions}
                      value={categorySlug}
                      onChange={handleCategoryChange}
                      placeholder="Select a service category"
                      required
                      ariaInvalid={Boolean(errors.serviceCategory)}
                      ariaDescribedBy={errors.serviceCategory ? "service-category-error" : undefined}
                    />
                    {errors.serviceCategory && (
                      <p id="service-category-error" role="alert" className="text-xs font-medium text-red-600">
                        {errors.serviceCategory.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label id="sub-service-label" htmlFor="sub-service" className="text-sm font-semibold text-[#0D2547] block">
                      Specific Nested Service (Optional)
                    </label>
                    {subServiceOptions.length > 0 ? (
                      <CustomSelect
                        id="sub-service"
                        labelId="sub-service-label"
                        name="subService"
                        options={subServiceOptions}
                        value={subServiceSlug}
                        onChange={(nextSub) => setValue("subService", nextSub)}
                        placeholder="All / General inquiry for this category"
                      />
                    ) : (
                      <div className="w-full min-h-[48px] flex items-center px-4 py-3 rounded-xl border border-slate-200 bg-[#F4F7FB] text-slate-500 text-base">
                        Select a category first to filter specific services
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="requirement" className="text-sm font-semibold text-[#0D2547] block">Tell Us About Your Requirement*</label>
                  <textarea
                    id="requirement"
                    rows={4}
                    placeholder="Describe the issue you're experiencing or the service you need. Include any relevant details that may help us understand your requirement."
                    aria-invalid={Boolean(errors.requirement)}
                    aria-describedby={errors.requirement ? "requirement-error" : undefined}
                    className={`${inputBaseClass} resize-none ${errors.requirement ? "border-red-500" : ""}`}
                    {...register("requirement", { required: "Please describe your requirement." })}
                  />
                  {errors.requirement && (
                    <p id="requirement-error" role="alert" className="text-xs font-medium text-red-600">
                      {errors.requirement.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Section 3: Support Preference */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">3</span>
                Support Preference
              </h3>
              <fieldset className="space-y-4">
                <legend className="text-sm font-semibold text-[#0D2547] block">
                  How would you prefer to receive support?
                </legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  {SUPPORT_PREFERENCES.map((opt) => {
                    const isExpertOption = opt === "Talk to Expert";
                    return (
                      <label
                        key={opt}
                        className="min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/40 transition-colors"
                      >
                        <input
                          type="radio"
                          value={opt}
                          aria-label={opt}
                          className="w-5 h-5 accent-[#0768C7] shrink-0"
                          {...register("preference")}
                        />
                        {isExpertOption && (
                          <MessageSquare className="w-4 h-4 text-[#0768C7] shrink-0" aria-hidden="true" />
                        )}
                        <span className="text-base sm:text-sm font-medium text-[#0D2547]">{opt}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>

            {/* Section 4: Preferred Contact & Time */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">4</span>
                Scheduling
              </h3>
              <div className="space-y-6">
                <fieldset className="space-y-3">
                  <legend className="text-sm font-semibold text-[#0D2547] block">Preferred Contact Method</legend>
                  <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 sm:gap-4">
                    {CONTACT_METHODS.map((opt) => (
                      <label
                        key={opt}
                        className="min-h-[48px] flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/40 transition-colors"
                      >
                        <input
                          type="radio"
                          value={opt}
                          aria-label={opt}
                          className="w-5 h-5 accent-[#0768C7] shrink-0"
                          {...register("contactMethod")}
                        />
                        <span className="text-base sm:text-sm font-medium text-[#0D2547]">{opt}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-semibold text-[#0D2547] block">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      id="date"
                      min={minDateStr || undefined}
                      aria-invalid={Boolean(errors.preferredDate)}
                      aria-describedby={errors.preferredDate ? "date-error" : undefined}
                      className={`${inputBaseClass} ${errors.preferredDate ? "border-red-500" : ""}`}
                      {...register("preferredDate", {
                        validate: (value) => {
                          if (!value) return true;
                          const parts = value.split("-").map(Number);
                          if (parts.length !== 3 || parts.some(Number.isNaN)) {
                            return "Please select today or a future date";
                          }
                          const [year, month, day] = parts;
                          const selectedDate = new Date(year, month - 1, day);
                          const today = new Date();
                          const todayDate = new Date(today.getFullYear(), today.getMonth(), today.getDate());
                          return selectedDate >= todayDate || "Please select today or a future date";
                        },
                      })}
                    />
                    {errors.preferredDate && (
                      <p id="date-error" role="alert" className="text-xs font-medium text-red-600">
                        {errors.preferredDate.message}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm font-semibold text-[#0D2547] block">
                      Preferred Time
                    </label>
                    <div className="relative">
                      <select
                        id="time"
                        aria-describedby="time-helper"
                        className="w-full min-h-[48px] px-4 py-3 pr-10 text-base rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] bg-white appearance-none cursor-pointer"
                        {...register("preferredTime")}
                      >
                        <option value="">Select a preferred time slot</option>
                        {PREFERRED_TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        aria-hidden="true"
                        className="w-4 h-4 text-[#0768C7] pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
                      />
                    </div>
                    <p id="time-helper" className="text-xs text-slate-500">
                      Times are in Indian Standard Time (IST)
                    </p>
                  </div>
                </div>
                <p className="text-xs text-slate-500 italic">
                  Preferred date and time are subject to availability and confirmation.
                </p>
              </div>
            </div>

            {/* Section 5: Additional Info */}
            <div>
              <div className="space-y-2">
                <label htmlFor="additional" className="text-sm font-semibold text-[#0D2547] block">Additional Information</label>
                <textarea
                  id="additional"
                  rows={3}
                  placeholder="Anything else we should know? Add any additional details..."
                  className={`${inputBaseClass} resize-none`}
                  {...register("additional")}
                />
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-slate-200 flex flex-col items-center">
              <Button type="submit" size="lg" className="w-full sm:w-auto min-h-[48px] px-10 py-3.5 rounded-full font-bold text-base bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors mb-4 cursor-pointer">
                Submit Service Request <ArrowRight className="ml-2 w-5 h-5" aria-hidden="true" />
              </Button>
              <p className="text-xs text-slate-500 text-center">
                By submitting this form, you agree to be contacted regarding your service request.
              </p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
