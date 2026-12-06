"use client";

import { useState, useRef, useEffect, useId, useMemo } from "react";
import { ArrowRight, CheckCircle2, ChevronDown, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { servicesCatalog } from "@/data/servicesCatalog";

export interface CustomSelectOption {
  value: string;
  label: string;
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
        aria-activedescendant={
          isOpen && highlightedIndex >= 0 ? `${listboxId}-opt-${highlightedIndex}` : undefined
        }
        onClick={toggleDropdown}
        onKeyDown={handleKeyDown}
        className={`w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 bg-white text-left flex items-center justify-between cursor-pointer outline-none transition-all focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 ${
          selectedOption ? "text-[#0D2547] font-medium" : "text-slate-500"
        }`}
      >
        <span className="truncate pr-3">{selectedOption ? selectedOption.label : placeholder}</span>
        <ChevronDown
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
                className={`px-4 py-3 min-h-[44px] cursor-pointer transition-colors text-base sm:text-sm flex items-center justify-between gap-2 ${
                  isSelected
                    ? "bg-[#0768C7] text-white font-semibold"
                    : isHighlighted
                    ? "bg-[#E8F2FC] text-[#0D2547] font-medium"
                    : "text-[#0D2547] hover:bg-[#E8F2FC]"
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && <Check className="w-4 h-4 shrink-0" />}
              </li>
            );
          })}
        </ul>
      )}
      <input type="hidden" name={name} value={value} />
    </div>
  );
}

export function ServiceRequestForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [categorySlug, setCategorySlug] = useState("");
  const [subServiceSlug, setSubServiceSlug] = useState("");
  const [categoryError, setCategoryError] = useState(false);

  const categoryOptions: CustomSelectOption[] = useMemo(
    () => [
      ...servicesCatalog.map((cat) => ({
        value: cat.slug,
        label: `${cat.categoryNumber}. ${cat.title}${cat.comingSoon ? " (Coming Soon)" : ""}`,
      })),
      { value: "not-sure", label: "Not Sure - Help Me Choose the Right Service" },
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
    const handlePreselect = (e: Event) => {
      const customEvent = e as CustomEvent<{ categorySlug?: string; subServiceSlug?: string }>;
      if (customEvent.detail?.categorySlug) {
        setCategorySlug(customEvent.detail.categorySlug);
        setSubServiceSlug(customEvent.detail.subServiceSlug || "");
        setCategoryError(false);
      }
    };
    window.addEventListener("book:select-service", handlePreselect);
    return () => window.removeEventListener("book:select-service", handlePreselect);
  }, []);

  const handleCategoryChange = (nextSlug: string) => {
    setCategorySlug(nextSlug);
    setSubServiceSlug("");
    setCategoryError(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!categorySlug) {
      setCategoryError(true);
      document.getElementById("service-category")?.focus();
      return;
    }
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <section id="service-form" className="py-12 md:py-20 lg:py-28 relative bg-[#F4F7FB] scroll-mt-24 border-y border-slate-200/80">
        <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-center">
          <div className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200">
            <div className="w-20 h-20 bg-[#E8F2FC] text-[#0768C7] rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle2 className="w-10 h-10" />
            </div>
            <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#0D2547] mb-4">Request Submitted</h2>
            <p className="text-slate-600 mb-8 text-base sm:text-lg">
              Thank you for reaching out. Your service request has been securely submitted, and our team will get in touch with you shortly.
            </p>
            <Button
              type="button"
              onClick={() => {
                setIsSubmitted(false);
                setCategorySlug("");
                setSubServiceSlug("");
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
          
          <form onSubmit={handleSubmit} autoComplete="off" className="space-y-8 sm:space-y-10">
            {/* Section 1: Your Information */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">1</span>
                Your Information
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="text-sm font-semibold text-[#0D2547]">Full Name*</label>
                  <input required type="text" id="fullName" placeholder="Enter your full name" autoComplete="off" spellCheck={false} className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] placeholder:text-slate-400 bg-white" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-semibold text-[#0D2547]">Business Email*</label>
                  <input required type="email" id="email" placeholder="Enter your business email" autoComplete="off" spellCheck={false} className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] placeholder:text-slate-400 bg-white" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="text-sm font-semibold text-[#0D2547]">Phone Number*</label>
                  <input required type="tel" id="phone" placeholder="Enter your phone number" autoComplete="off" spellCheck={false} className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] placeholder:text-slate-400 bg-white" />
                </div>
                <div className="space-y-2">
                  <label htmlFor="company" className="text-sm font-semibold text-[#0D2547]">Company Name</label>
                  <input type="text" id="company" placeholder="Enter your company name" autoComplete="off" spellCheck={false} className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] placeholder:text-slate-400 bg-white" />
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
                    <CustomSelect
                      id="service-category"
                      labelId="service-category-label"
                      name="serviceCategory"
                      options={categoryOptions}
                      value={categorySlug}
                      onChange={handleCategoryChange}
                      placeholder="Select a service category"
                      required
                    />
                    {categoryError && (
                      <p className="text-xs font-medium text-red-600">
                        Please select a service category before submitting.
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
                        onChange={setSubServiceSlug}
                        placeholder="All / General inquiry for this category"
                      />
                    ) : (
                      <div className="w-full min-h-[48px] flex items-center px-4 py-3 rounded-xl border border-slate-200 bg-[#F4F7FB] text-slate-500 text-base sm:text-sm">
                        Select a category first to filter specific services
                      </div>
                    )}
                  </div>
                </div>

                <div className="space-y-2">
                  <label htmlFor="requirement" className="text-sm font-semibold text-[#0D2547]">Tell Us About Your Requirement*</label>
                  <textarea required id="requirement" rows={4} placeholder="Describe the issue you're experiencing or the service you need. Include any relevant details that may help us understand your requirement." className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all resize-none text-[#0D2547] placeholder:text-slate-400 bg-white"></textarea>
                </div>
              </div>
            </div>

            {/* Section 3: Support Preference */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">3</span>
                Support Preference
              </h3>
              <div className="space-y-4">
                <label className="text-sm font-semibold text-[#0D2547] block">How would you prefer to receive support?</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                  {["Remote Support", "On-site Support", "Consultation", "Not Sure"].map((opt) => (
                    <label key={opt} className="min-h-[48px] flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200 cursor-pointer hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/40 transition-colors">
                      <input type="radio" name="preference" value={opt} className="w-4 h-4 accent-[#0768C7]" />
                      <span className="text-sm font-medium text-[#0D2547]">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Section 4: Preferred Contact & Time */}
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-[#0D2547] mb-5 sm:mb-6 flex items-center gap-3">
                <span className="w-8 h-8 rounded-full bg-[#0D2547] text-white flex items-center justify-center text-sm font-bold shrink-0">4</span>
                Scheduling
              </h3>
              <div className="space-y-6">
                <div className="space-y-3">
                  <label className="text-sm font-semibold text-[#0D2547] block">Preferred Contact Method</label>
                  <div className="grid grid-cols-1 sm:flex sm:flex-wrap gap-3 sm:gap-4">
                    {["Email", "Phone", "Either"].map((opt) => (
                      <label key={opt} className="min-h-[48px] flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-slate-200 cursor-pointer hover:bg-[#E8F2FC]/60 hover:border-[#0768C7]/40 transition-colors">
                        <input type="radio" name="contactMethod" value={opt} className="w-4 h-4 accent-[#0768C7]" defaultChecked={opt === "Either"} />
                        <span className="text-sm font-medium text-[#0D2547]">{opt}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                  <div className="space-y-2">
                    <label htmlFor="date" className="text-sm font-semibold text-[#0D2547]">Preferred Date:</label>
                    <input type="date" id="date" className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] bg-white" />
                  </div>
                  <div className="space-y-2">
                    <label htmlFor="time" className="text-sm font-semibold text-[#0D2547]">Preferred Time:</label>
                    <input type="time" id="time" className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all text-[#0D2547] bg-white" />
                  </div>
                </div>
                <p className="text-xs text-slate-500 italic">Preferred date and time are subject to availability and confirmation.</p>
              </div>
            </div>

            {/* Section 5: Additional Info */}
            <div>
              <div className="space-y-2">
                <label htmlFor="additional" className="text-sm font-semibold text-[#0D2547]">Additional Information</label>
                <textarea id="additional" rows={3} placeholder="Anything else we should know? Add any additional details..." className="w-full min-h-[48px] px-4 py-3 text-base sm:text-sm rounded-xl border border-slate-200 focus:border-[#0768C7] focus:ring-2 focus:ring-[#0768C7]/20 outline-none transition-all resize-none text-[#0D2547] placeholder:text-slate-400 bg-white"></textarea>
              </div>
            </div>

            {/* Submit */}
            <div className="pt-6 border-t border-slate-200 flex flex-col items-center">
              <Button type="submit" size="lg" className="w-full sm:w-auto min-h-[48px] px-10 py-3.5 rounded-full font-bold text-base bg-[#0768C7] hover:bg-[#0553A1] text-white transition-colors mb-4 cursor-pointer">
                Submit Service Request <ArrowRight className="ml-2 w-5 h-5" />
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
