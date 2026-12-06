"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import {
  X,
  CheckCircle2,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock,
} from "lucide-react";
import type { NestedServiceItem } from "@/data/servicesCatalog";
import { Button } from "@/components/ui/Button";

interface ServiceDetailDialogProps {
  open: boolean;
  onClose: () => void;
  categoryTitle: string;
  categoryNumber: string;
  categorySlug: string;
  services: NestedServiceItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
}

export function ServiceDetailDialog({
  open,
  onClose,
  categoryTitle,
  categoryNumber,
  categorySlug,
  services,
  activeIndex,
  onSelectIndex,
}: ServiceDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const activeService = services[activeIndex] ?? null;

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && activeService) {
      if (!dialog.open) {
        dialog.showModal();
        closeButtonRef.current?.focus();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open, activeService]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onClose();
    };

    dialog.addEventListener("close", handleClose);
    return () => dialog.removeEventListener("close", handleClose);
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside = isOutside(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (pressedOutside && isOutside(event) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);
    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, []);

  if (!activeService) return null;

  const hasMultiple = services.length > 1;
  const prevIndex = (activeIndex - 1 + services.length) % services.length;
  const nextIndex = (activeIndex + 1) % services.length;

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="service-dialog-title"
      className="service-detail-dialog m-auto w-[calc(100vw-1rem)] sm:w-[min(680px,calc(100vw-2rem))] max-h-[90dvh] rounded-2xl border border-slate-200 bg-white p-0 text-[#0D2547] shadow-2xl overflow-hidden"
    >
      <div className="flex flex-col max-h-[90dvh]">
        {/* Header */}
        <div className="sticky top-0 z-10 shrink-0 flex items-start justify-between gap-3 sm:gap-4 p-4 sm:p-6 border-b border-slate-200 bg-[#F4F7FB]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0768C7]">
                Category {categoryNumber} | {categoryTitle}
              </span>
              {activeService.comingSoon && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-bold uppercase tracking-wide bg-[#E8F2FC] text-[#0768C7] border border-[#0768C7]/25">
                  <Clock className="w-3 h-3" />
                  Coming Soon
                </span>
              )}
            </div>
            <h1
              id="service-dialog-title"
              className="text-lg sm:text-2xl font-bold text-[#0D2547] leading-snug"
            >
              {activeService.title}
            </h1>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close service details"
            className="min-w-[44px] min-h-[44px] w-11 h-11 rounded-lg border border-slate-200 bg-white text-slate-600 hover:text-[#0D2547] hover:border-slate-300 flex items-center justify-center shrink-0 transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6">
          <div>
            <p className="text-sm sm:text-base font-medium text-[#0768C7] mb-2">
              {activeService.shortDesc}
            </p>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              {activeService.detailedOverview}
            </p>
          </div>

          <div>
            <p className="text-sm font-bold text-[#0D2547] mb-3">
              Key Deliverables
            </p>
            <ul className="space-y-2">
              {activeService.keyDeliverables.map((deliverable, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#0768C7] shrink-0 mt-0.5" />
                  <span>{deliverable}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-bold text-[#0D2547] mb-2.5">
              Ideal For
            </p>
            <div className="flex flex-wrap gap-2">
              {activeService.idealFor.map((tag, idx) => (
                <span
                  key={idx}
                  className="inline-block px-3 py-1 rounded-md text-xs font-medium bg-[#F4F7FB] border border-slate-200 text-[#0D2547]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="sticky bottom-0 z-10 shrink-0 p-4 sm:px-6 sm:py-4 border-t border-slate-200 bg-[#F4F7FB] flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-3">
          {hasMultiple ? (
            <div className="flex items-center justify-between sm:justify-start gap-2 w-full sm:w-auto">
              <button
                type="button"
                onClick={() => onSelectIndex(prevIndex)}
                className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>
              <span className="text-xs font-medium text-slate-500 px-1.5 tabular-nums shrink-0">
                {activeIndex + 1} / {services.length}
              </span>
              <button
                type="button"
                onClick={() => onSelectIndex(nextIndex)}
                className="min-h-[44px] flex-1 sm:flex-initial inline-flex items-center justify-center gap-1 px-3.5 py-2 rounded-lg border border-slate-200 bg-white text-xs font-semibold text-[#0D2547] hover:border-[#0768C7] hover:text-[#0768C7] transition-colors cursor-pointer"
              >
                Next
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="hidden sm:block" />
          )}

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => dialogRef.current?.close()}
              className="min-h-[44px] h-auto py-2 px-4 shrink-0 rounded-full border-slate-300 bg-white text-[#0D2547] hover:bg-slate-50"
            >
              Close
            </Button>
            <Button
              size="sm"
              className="min-h-[44px] h-auto py-2 px-4 sm:px-5 flex-1 sm:flex-initial rounded-full bg-[#0768C7] hover:bg-[#0553A1] text-white whitespace-normal text-center"
              asChild
            >
              <Link
                href={
                  activeService.comingSoon
                    ? "/contact"
                    : `/book?category=${categorySlug}&service=${activeService.slug}`
                }
                onClick={() => dialogRef.current?.close()}
                className="inline-flex items-center justify-center gap-1.5"
              >
                {activeService.comingSoon
                  ? "Register Interest"
                  : "Request This Service"}
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </dialog>
  );
}
