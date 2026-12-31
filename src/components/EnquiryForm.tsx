"use client";

import { useEffect, useId, useState, type ChangeEvent, type FormEvent } from "react";
import { copy } from "@/lib/copy";
import { CURRENT_YEAR, models, site } from "@/lib/data";
import type { Locale } from "@/lib/types";
import { waEnquiryMessage, waUrl } from "@/lib/whatsapp";
import { CheckIcon, CloseIcon, TrashIcon, UploadIcon, WhatsAppIcon } from "./Icons";

const MAX_PHOTO_BYTES = 10 * 1024 * 1024;
const YEARS = Array.from({ length: CURRENT_YEAR - 2006 + 1 }, (_, index) => String(CURRENT_YEAR - index));

export interface EnquiryInitial {
  model?: string;
  year?: string;
  part?: string;
  partNumber?: string;
}

interface EnquiryFormProps {
  locale: Locale;
  initial?: EnquiryInitial;
}

interface FormValues {
  name: string;
  phone: string;
  model: string;
  year: string;
  part: string;
  partNumber: string;
  message: string;
}

export default function EnquiryForm({ locale, initial }: EnquiryFormProps) {
  const t = copy[locale];
  const uid = useId();
  const [values, setValues] = useState<FormValues>({
    name: "",
    phone: "",
    model: initial?.model ?? "",
    year: initial?.year ?? "",
    part: initial?.part ?? "",
    partNumber: initial?.partNumber ?? "",
    message: "",
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ url: string } | null>(null);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  function updateField(field: keyof FormValues) {
    return (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setValues((current) => ({ ...current, [field]: event.target.value }));
    };
  }

  function handlePhoto(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;
    if (!file) return;
    if (file.size > MAX_PHOTO_BYTES) {
      setError(t.form.photoTooBig);
      setPhoto(null);
      setPreview(null);
      event.target.value = "";
      return;
    }
    setError(null);
    setPhoto(file);
    setPreview(URL.createObjectURL(file));
  }

  function removePhoto() {
    setPhoto(null);
    setPreview(null);
    const input = document.getElementById(`${uid}-photo`) as HTMLInputElement | null;
    if (input) input.value = "";
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const required: Array<[keyof FormValues, string]> = [
      ["name", "name"],
      ["phone", "phone"],
      ["model", "model"],
      ["year", "year"],
      ["part", "part"],
    ];
    const missing = required.find(([field]) => !values[field].trim());
    if (missing) {
      setError(t.form.error);
      const el = document.getElementById(`${uid}-${missing[1]}`) as HTMLElement | null;
      el?.focus();
      return;
    }

    setError(null);
    const message = waEnquiryMessage({ ...values, hasPhoto: Boolean(photo) }, locale);
    const url = waUrl(message);

    if (photo && typeof navigator !== "undefined") {
      const shareNavigator = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
        share?: (data: ShareData) => Promise<void>;
      };
      try {
        const file = new File([photo], photo.name || "jeep-part.jpg", {
          type: photo.type || "image/jpeg",
        });
        const shareData: ShareData = {
          files: [file],
          text: message,
          title: locale === "ar" ? `استفسار عن قطعة — ${site.brand.ar}` : `${site.brand.en} part enquiry`,
        };
        if (shareNavigator.share && shareNavigator.canShare?.(shareData)) {
          await shareNavigator.share(shareData);
          setResult({ url });
          return;
        }
      } catch (shareError) {
        if (shareError instanceof DOMException && shareError.name === "AbortError") return;
      }
    }

    window.open(url, "_blank", "noopener,noreferrer");
    setResult({ url });
  }

  if (result) {
    return (
      <div className="form-success" role="status" aria-live="polite">
        <span className="form-success-icon" aria-hidden="true">
          <CheckIcon />
        </span>
        <h4>{t.form.successTitle}</h4>
        <p>{t.form.successBody}</p>
        {photo && <p className="form-success-note">{t.form.successPhoto}</p>}
        <p className="form-success-note">{t.form.whatsappNotOpened}</p>
        <div className="form-success-actions">
          <a href={result.url} target="_blank" rel="noopener noreferrer" className="btn btn-dark">
            <WhatsAppIcon />
            {t.form.openWhatsApp}
          </a>
          <button type="button" className="btn-link" onClick={() => setResult(null)}>
            {t.form.successAgain}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="enquiry-form" onSubmit={handleSubmit} noValidate>
      <div className="field-row">
        <div className="field">
          <label htmlFor={`${uid}-name`}>{t.form.name}</label>
          <input
            id={`${uid}-name`}
            name="name"
            type="text"
            autoComplete="name"
            placeholder={t.form.namePh}
            value={values.name}
            onChange={updateField("name")}
            aria-required="true"
            required
          />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-phone`}>{t.form.phone}</label>
          <input
            id={`${uid}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className="ltr-input"
            placeholder={t.form.phonePh}
            value={values.phone}
            onChange={updateField("phone")}
            aria-required="true"
            required
          />
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${uid}-model`}>{t.form.model}</label>
          <div className="select-wrap">
            <select
              id={`${uid}-model`}
              name="model"
              value={values.model}
              onChange={updateField("model")}
              aria-required="true"
              required
            >
              <option value="">{t.form.modelPh}</option>
              {models.map((model) => (
                <option key={model.id} value={model.id}>
                  {model.name[locale]}
                </option>
              ))}
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor={`${uid}-year`}>{t.form.year}</label>
          <div className="select-wrap">
            <select
              id={`${uid}-year`}
              name="year"
              value={values.year}
              onChange={updateField("year")}
              aria-required="true"
              required
            >
              <option value="">{t.form.yearPh}</option>
              {YEARS.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="field-row">
        <div className="field">
          <label htmlFor={`${uid}-part`}>{t.form.part}</label>
          <input
            id={`${uid}-part`}
            name="part"
            type="text"
            placeholder={t.form.partPh}
            value={values.part}
            onChange={updateField("part")}
            aria-required="true"
            required
          />
        </div>
        <div className="field">
          <label htmlFor={`${uid}-partNumber`}>
            {t.form.partNumber} <span className="field-optional">{locale === "ar" ? "اختياري" : "optional"}</span>
          </label>
          <input
            id={`${uid}-partNumber`}
            name="partNumber"
            type="text"
            className="ltr-input"
            placeholder={t.form.partNumberPh}
            value={values.partNumber}
            onChange={updateField("partNumber")}
          />
        </div>
      </div>

      <div className="field field--full">
        <label htmlFor={`${uid}-message`}>
          {t.form.message} <span className="field-optional">{locale === "ar" ? "اختياري" : "optional"}</span>
        </label>
        <textarea
          id={`${uid}-message`}
          name="message"
          rows={3}
          placeholder={t.form.messagePh}
          value={values.message}
          onChange={updateField("message")}
        />
      </div>

      <div className="field field--full">
        <span className="field-label" id={`${uid}-photo-label`}>
          {t.form.photo}
        </span>
        <div className="photo-field">
          {preview ? (
            <div className="photo-preview">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={preview} alt={locale === "ar" ? "معاينة صورة القطعة" : "Selected part photo preview"} />
              <div className="photo-preview-info">
                <strong>{photo?.name}</strong>
                <span dir="ltr" style={{ width: "fit-content" }}>
                  {photo ? `${(photo.size / 1024 / 1024).toFixed(1)} MB` : ""}
                </span>
                <div className="photo-preview-actions">
                  <label htmlFor={`${uid}-photo`} className="upload-btn upload-btn--small">
                    <UploadIcon />
                    {t.form.photoChange}
                  </label>
                  <button type="button" className="upload-remove" onClick={removePhoto}>
                    <TrashIcon />
                    {t.form.photoRemove}
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <label htmlFor={`${uid}-photo`} className="upload-empty">
              <span className="upload-icon" aria-hidden="true">
                <UploadIcon />
              </span>
              <span>
                <strong>{t.form.photoChoose}</strong>
                <small>{t.form.photoHint}</small>
              </span>
            </label>
          )}
          <input
            id={`${uid}-photo`}
            name="photo"
            type="file"
            accept="image/*"
            className="sr-only"
            aria-labelledby={`${uid}-photo-label`}
            onChange={handlePhoto}
          />
        </div>
        <p className="field-hint">{t.form.photoNote}</p>
      </div>

      {error && (
        <p className="form-error" role="alert">
          <CloseIcon />
          {error}
        </p>
      )}

      <div className="form-submit-row">
        <button type="submit" className="btn btn-orange btn-lg form-submit">
          <WhatsAppIcon />
          {t.form.submit}
        </button>
        <p className="form-privacy">{t.form.privacy}</p>
      </div>
    </form>
  );
}
