'use client'

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { cormorant, raleway } from "../app/font";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BedDouble,
  CalendarIcon,
  Check,
  CheckCircle2,
  Loader2,
  Moon,
  Users,
  X,
} from "lucide-react";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Controller, useForm } from "react-hook-form";
import * as z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Step1Data } from "./HeroSection";

const steps = ["Guest Details", "Stay Summary", "Confirmation"];

const formatDate = (d: string | number | Date | undefined) =>
  d
    ? new Date(d).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : "—";

const formSchema = z.object({
  name: z
    .string()
    .min(4, "Full name must be at least 4 characters.")
    .max(32, "Full name must be at most 32 characters."),
  phone: z
    .string()
    .min(9, "Phone number must be at least 9 characters.")
    .max(15, "Phone number must be at most 15 characters."),
  email: z
    .union([z.string().email("Invalid email address"), z.literal("")])
    .optional(),
  note: z
    .union([
      z.string().min(5, "Note must be at least 5 characters.").max(250),
      z.literal(""),
    ])
    .optional(),
});

interface BookingValues extends Step1Data {
  name?: string;
  email?: string;
  phone?: string;
  note?: string;
  totalPrice?: number;
}

export default function HotelBooking({
  data,
  onClose,
}: {
  data: Step1Data;
  onClose?: () => void;
}) {
  const [step, setStep] = useState(0);
  const [agreed, setAgreed] = useState(false);
  const [done, setDone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [values, setValues] = useState<BookingValues>({ ...data });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !isSubmitting) {
        onClose?.();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSubmitting, onClose]);

  const nights =
    data?.dateRange.from && data.dateRange.to
      ? Math.max(
          1,
          Math.ceil(
            (data.dateRange.to.getTime() - data.dateRange.from.getTime()) /
              86400000
          )
        )
      : 1;

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: "",
      phone: "",
      email: "",
      note: "",
    },
  });

  const next = async () => {
    if (step === 0) {
      const valid = await form.trigger();
      if (!valid) return;
      setValues({ ...values, ...form.getValues() });
    }
    setSubmitError(null);
    setStep((s) => s + 1);
  };

  const confirm = async () => {
    if (!agreed || isSubmitting) return;
    setIsSubmitting(true);
    setSubmitError(null);

    const payload = {
      typeRoom: data.roomType,
      name: values.name,
      email: values.email,
      phone: values.phone,
      note: values.note,
      checkIn: formatDate(data.dateRange.from),
      checkOut: formatDate(data.dateRange.to),
      nights,
      nbRooms: data.nbRooms,
      nbPrsn: data.nbPrsn,
    };

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => null);
        setSubmitError(
          err?.message || "Unable to complete your reservation. Please try again."
        );
        return;
      }
      setDone(true);
    } catch {
      setSubmitError(
        "A network error occurred. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const modalContent = (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reservation-modal-title"
      onClick={() => {
        if (!isSubmitting) onClose?.();
      }}
      className={`${raleway.className} fixed inset-0 z-1000 flex items-center justify-center bg-[#0d0b08]/65 p-4 backdrop-blur-sm`}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden bg-white border border-[#C9A96E]/55 shadow-2xl"
      >
        {/* Header Band */}
        <div className="relative bg-[#0d0b08] px-6 sm:px-8 py-6 border-b border-[#C9A96E]/35 shrink-0">
          <button
            type="button"
            aria-label="Close reservation modal"
            onClick={() => {
              if (!isSubmitting) onClose?.();
            }}
            className="absolute top-5 right-5 w-9 h-9 rounded-full border border-white/15 flex items-center justify-center text-stone-300 hover:text-[#e6c77c] hover:border-[#C9A96E]/60 transition-colors cursor-pointer"
          >
            <X size={16} />
          </button>

          <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#e6c77c]">
            Online Reservation
          </p>
          <h2
            id="reservation-modal-title"
            className={`${cormorant.className} text-2xl sm:text-3xl font-semibold text-[#f5edd6] mt-1 pr-10 leading-tight`}
          >
            {values.roomType || "Your Stay"}
          </h2>

          {/* Quick Stay Metadata */}
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-stone-300">
            <span className="inline-flex items-center gap-1.5">
              <CalendarIcon size={13} className="text-[#e6c77c]" />
              {formatDate(data.dateRange.from)} → {formatDate(data.dateRange.to)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Moon size={13} className="text-[#e6c77c]" />
              {nights} {nights === 1 ? "Night" : "Nights"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Users size={13} className="text-[#e6c77c]" />
              {data.nbPrsn} {Number(data.nbPrsn) === 1 ? "Guest" : "Guests"}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BedDouble size={13} className="text-[#e6c77c]" />
              {data.nbRooms} {Number(data.nbRooms) === 1 ? "Room" : "Rooms"}
            </span>
          </div>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 sm:py-7">
          {!done ? (
            <>
              {/* Step Indicator */}
              <div className="flex items-start justify-between mb-8">
                {steps.map((label, i) => {
                  const isCompleted = i < step;
                  const isCurrent = i === step;
                  return (
                    <div
                      key={label}
                      className={`flex items-center ${
                        i < steps.length - 1 ? "flex-1" : ""
                      }`}
                    >
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                            isCompleted
                              ? "bg-[#C9A96E] text-[#0d0b08] border border-[#C9A96E]"
                              : isCurrent
                              ? "bg-[#0d0b08] text-[#e6c77c] border-2 border-[#C9A96E] shadow-sm"
                              : "bg-stone-100 text-stone-400 border border-stone-200"
                          }`}
                        >
                          {isCompleted ? <Check size={14} strokeWidth={2.5} /> : i + 1}
                        </div>
                        <span
                          className={`text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap ${
                            isCurrent
                              ? "text-[#a8823c]"
                              : isCompleted
                              ? "text-stone-700"
                              : "text-stone-400"
                          }`}
                        >
                          {label}
                        </span>
                      </div>

                      {i < steps.length - 1 && (
                        <div className="flex-1 mx-2 sm:mx-4 mt-4">
                          <div
                            className={`h-px w-full transition-colors duration-300 ${
                              isCompleted ? "bg-[#C9A96E]" : "bg-stone-200"
                            }`}
                          />
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* STEP 0: Guest Details */}
              {step === 0 && (
                <div>
                  <div className="mb-5">
                    <h3
                      className={`${cormorant.className} text-2xl sm:text-3xl font-semibold text-stone-900`}
                    >
                      Guest Details
                    </h3>
                    <p className="text-sm text-stone-600 mt-1">
                      Please provide your contact information for your reservation.
                    </p>
                  </div>

                  <form id="form-rhf-booking" className="flex flex-col gap-4">
                    <FieldGroup>
                      <Controller
                        name="name"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="form-rhf-name"
                              className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600"
                            >
                              Full Name *
                            </FieldLabel>
                            <Input
                              {...field}
                              id="form-rhf-name"
                              aria-invalid={fieldState.invalid}
                              placeholder="John Doe"
                              autoComplete="name"
                              className="w-full h-11 bg-white border border-stone-300 focus-visible:border-[#C9A96E] focus-visible:ring-[#C9A96E]/25 rounded-sm px-3.5 text-stone-900 placeholder:text-stone-400 text-sm outline-none"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <Controller
                          name="phone"
                          control={form.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel
                                htmlFor="form-rhf-phone"
                                className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600"
                              >
                                Phone Number *
                              </FieldLabel>
                              <Input
                                {...field}
                                id="form-rhf-phone"
                                aria-invalid={fieldState.invalid}
                                placeholder="+213 555 00 00 00"
                                autoComplete="tel"
                                className="w-full h-11 bg-white border border-stone-300 focus-visible:border-[#C9A96E] focus-visible:ring-[#C9A96E]/25 rounded-sm px-3.5 text-stone-900 placeholder:text-stone-400 text-sm outline-none"
                              />
                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />

                        <Controller
                          name="email"
                          control={form.control}
                          render={({ field, fieldState }) => (
                            <Field data-invalid={fieldState.invalid}>
                              <FieldLabel
                                htmlFor="form-rhf-email"
                                className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600"
                              >
                                Email Address
                              </FieldLabel>
                              <Input
                                {...field}
                                id="form-rhf-email"
                                aria-invalid={fieldState.invalid}
                                placeholder="john@example.com"
                                autoComplete="email"
                                className="w-full h-11 bg-white border border-stone-300 focus-visible:border-[#C9A96E] focus-visible:ring-[#C9A96E]/25 rounded-sm px-3.5 text-stone-900 placeholder:text-stone-400 text-sm outline-none"
                              />
                              {fieldState.invalid && (
                                <FieldError errors={[fieldState.error]} />
                              )}
                            </Field>
                          )}
                        />
                      </div>

                      <Controller
                        name="note"
                        control={form.control}
                        render={({ field, fieldState }) => (
                          <Field data-invalid={fieldState.invalid}>
                            <FieldLabel
                              htmlFor="form-rhf-note"
                              className="text-xs font-semibold uppercase tracking-[0.18em] text-stone-600"
                            >
                              Special Requests (Optional)
                            </FieldLabel>
                            <textarea
                              {...field}
                              id="form-rhf-note"
                              aria-invalid={fieldState.invalid}
                              placeholder="Airport transfer, early check-in, dietary preferences..."
                              rows={3}
                              className="w-full bg-white border border-stone-300 focus:border-[#C9A96E] focus:ring-2 focus:ring-[#C9A96E]/25 rounded-sm py-2.5 px-3.5 text-stone-900 placeholder:text-stone-400 text-sm outline-none resize-none transition-colors"
                            />
                            {fieldState.invalid && (
                              <FieldError errors={[fieldState.error]} />
                            )}
                          </Field>
                        )}
                      />
                    </FieldGroup>
                  </form>
                </div>
              )}

              {/* STEP 1: Stay Summary */}
              {step === 1 && (
                <div>
                  <div className="mb-5">
                    <h3
                      className={`${cormorant.className} text-2xl sm:text-3xl font-semibold text-stone-900`}
                    >
                      Booking Summary
                    </h3>
                    <p className="text-sm text-stone-600 mt-1">
                      Please review your reservation details before proceeding.
                    </p>
                  </div>

                  <div className="bg-[#faf8f4] border border-[#C9A96E]/45 p-5 sm:p-6">
                    <div className="divide-y divide-stone-200">
                      {[
                        ["Guest", values.name],
                        ["Phone", values.phone],
                        ["Email", values.email || "—"],
                        ["Room Type", data?.roomType],
                        ["Check-in", formatDate(data.dateRange.from)],
                        ["Check-out", formatDate(data.dateRange.to)],
                        ["Duration", `${nights} ${nights === 1 ? "night" : "nights"}`],
                        ["Rooms", data?.nbRooms],
                        ["Guests", data?.nbPrsn],
                      ].map(([label, value]) => (
                        <div
                          key={label}
                          className="flex items-center justify-between gap-4 py-2.5 text-sm"
                        >
                          <span className="text-xs font-semibold uppercase tracking-[0.16em] text-stone-500">
                            {label}
                          </span>
                          <span className="font-semibold text-stone-900 text-right">
                            {value}
                          </span>
                        </div>
                      ))}
                    </div>

                    {values.note && (
                      <div className="mt-3 pt-3 border-t border-stone-200 text-sm">
                        <span className="block text-xs font-semibold uppercase tracking-[0.16em] text-stone-500 mb-1">
                          Special Requests
                        </span>
                        <p className="text-stone-700 leading-relaxed">
                          {values.note}
                        </p>
                      </div>
                    )}

                    <div className="mt-4 pt-4 border-t border-[#C9A96E]/45 flex items-baseline justify-between gap-4">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a8823c]">
                        Estimated Total
                      </span>
                      <span
                        className={`${cormorant.className} text-2xl sm:text-3xl font-bold text-stone-900`}
                      >
                        {(values.totalPrice ?? 0).toLocaleString("fr-DZ")} DZD
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Terms & Confirmation */}
              {step === 2 && (
                <div>
                  <div className="mb-5">
                    <h3
                      className={`${cormorant.className} text-2xl sm:text-3xl font-semibold text-stone-900`}
                    >
                      Terms &amp; Conditions
                    </h3>
                    <p className="text-sm text-stone-600 mt-1">
                      Please review and accept our policies to confirm your booking.
                    </p>
                  </div>

                  <div className="bg-[#faf8f4] border border-stone-200 p-5 h-48 overflow-y-auto mb-5 text-xs sm:text-sm text-stone-700 leading-relaxed space-y-3">
                    <p>
                      <strong className="text-stone-900">Cancellation Policy:</strong>{" "}
                      Free cancellation up to 48 hours before check-in. Cancellations
                      within 48 hours will be charged one night&apos;s stay.
                    </p>
                    <p>
                      <strong className="text-stone-900">Check-in / Check-out:</strong>{" "}
                      Check-in from 3:00 PM, check-out by 12:00 PM. Early or late
                      arrangements are subject to availability.
                    </p>
                    <p>
                      <strong className="text-stone-900">Payment:</strong> Full
                      payment is due at check-in. We accept all major credit cards.
                    </p>
                    <p>
                      <strong className="text-stone-900">Guest Conduct:</strong>{" "}
                      Hotel Golden Hills reserves the right to refuse service to
                      guests who violate our code of conduct.
                    </p>
                    <p>
                      <strong className="text-stone-900">Liability:</strong> The
                      hotel is not responsible for loss or damage to guest property
                      unless stored in the hotel safe.
                    </p>
                  </div>

                  <label className="flex items-start gap-3 cursor-pointer select-none p-3.5 border border-stone-200 hover:border-[#C9A96E]/60 bg-white transition-colors">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(e) => setAgreed(e.target.checked)}
                      className="mt-0.5 w-4 h-4 accent-[#C9A96E] cursor-pointer shrink-0"
                    />
                    <span className="text-xs sm:text-sm text-stone-700 leading-snug">
                      I have read and agree to the Hotel Golden Hills Terms &amp;
                      Conditions.
                    </span>
                  </label>

                  {submitError && (
                    <div
                      role="alert"
                      className="mt-4 flex items-center gap-2.5 border border-red-300 bg-red-50 px-4 py-3 text-xs sm:text-sm text-red-800"
                    >
                      <AlertCircle size={16} className="shrink-0 text-red-600" />
                      <span>{submitError}</span>
                    </div>
                  )}
                </div>
              )}

              {/* Footer Navigation */}
              <div className="flex items-center justify-between gap-4 mt-8 pt-5 border-t border-stone-200">
                {step > 0 ? (
                  <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={() => {
                      setSubmitError(null);
                      setStep((s) => s - 1);
                    }}
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 hover:border-[#1a1612] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-stone-700 hover:text-stone-900 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <ArrowLeft size={14} />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 2 ? (
                  <button
                    type="button"
                    onClick={next}
                    className="group inline-flex items-center gap-2.5 rounded-full bg-[#C9A96E] hover:bg-[#b8924a] px-8 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#0d0b08] transition-all duration-300 cursor-pointer shadow-sm"
                  >
                    <span>Continue</span>
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={confirm}
                    disabled={!agreed || isSubmitting}
                    className="inline-flex items-center gap-2.5 rounded-full bg-[#C9A96E] hover:bg-[#b8924a] px-8 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#0d0b08] transition-all duration-300 cursor-pointer shadow-sm disabled:opacity-45 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin" />
                        <span>Confirming...</span>
                      </>
                    ) : (
                      <>
                        <span>Confirm Booking</span>
                        <Check size={14} />
                      </>
                    )}
                  </button>
                )}
              </div>
            </>
          ) : (
            /* SUCCESS STATE */
            <div className="py-10 px-4 text-center flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-[#C9A96E]/15 border border-[#C9A96E] flex items-center justify-center mb-5 text-[#a8823c]">
                <CheckCircle2 size={30} strokeWidth={1.75} />
              </div>

              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#a8823c]">
                Reservation Received
              </span>
              <h3
                className={`${cormorant.className} text-3xl sm:text-4xl font-semibold text-stone-900 mt-1`}
              >
                Booking Confirmed
              </h3>
              <div className="w-14 h-px bg-[#C9A96E] my-4" />

              <p className="text-sm sm:text-base text-stone-600 max-w-md leading-relaxed">
                Thank you,{" "}
                <strong className="font-semibold text-stone-900">
                  {values.name}
                </strong>
                . Your reservation details have been sent to{" "}
                <strong className="font-semibold text-[#a8823c]">
                  {values.email ? values.email : values.phone}
                </strong>
                .
              </p>

              <div className="mt-6 bg-[#faf8f4] border border-[#C9A96E]/45 px-6 py-4 text-xs sm:text-sm text-stone-700 flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
                <span className="font-semibold text-stone-900">
                  {data.roomType}
                </span>
                <span className="text-[#a8823c]">·</span>
                <span>
                  {formatDate(data.dateRange.from)} →{" "}
                  {formatDate(data.dateRange.to)}
                </span>
                <span className="text-[#a8823c]">·</span>
                <span>
                  {nights} {nights === 1 ? "night" : "nights"}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onClose?.()}
                className="mt-8 rounded-full bg-[#C9A96E] hover:bg-[#b8924a] px-9 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#0d0b08] transition-all duration-300 cursor-pointer shadow-sm"
              >
                Done
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  if (typeof document === "undefined") return null;
  return createPortal(modalContent, document.body);
}
