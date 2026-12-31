import { getModel, site } from "./data";
import type { Locale, Part } from "./types";
import { formatYearRange, pick } from "./i18n";

export function waUrl(message: string): string {
  const number = site.whatsapp.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function waGeneralMessage(locale: Locale): string {
  return locale === "ar"
    ? `مرحبًا ${site.brand.ar}، محتاج مساعدة في قطعة غيار لجيب. ممكن تساعدوني؟`
    : `Hello ${site.brand.en}, I need help finding a part for my Jeep. Can you help?`;
}

export function waPartMessage(
  part: Part,
  locale: Locale,
  options: { modelId?: string; year?: string; categoryName?: string } = {},
): string {
  const model = getModel(options.modelId);
  const modelName = model ? pick(model.name, locale) : null;
  const year = options.year && options.year !== "all" ? options.year : null;

  if (locale === "ar") {
    return [
      `مرحبًا ${site.brand.ar}،`,
      `محتاج قطعة: ${part.name.ar}`,
      `رقم القطعة: ${part.partNumber}`,
      `الموديل: ${modelName ?? "مش محدد — محتاج مساعدة في تحديد الموديل المناسب"}`,
      `السنة: ${year ?? "مش محددة — محتاج مساعدة في تحديد السنة المناسبة"}`,
      "ممكن تأكدولي التوفر والسعر؟",
    ].join("\n");
  }

  return [
    `Hello ${site.brand.en},`,
    `I need this part: ${part.name.en}`,
    `Part number: ${part.partNumber}`,
    `Car model: ${modelName ?? "Not selected — please help me confirm the right model"}`,
    `Year: ${year ?? "Not selected — please help me confirm the right year"}`,
    "Please confirm availability and price.",
  ].join("\n");
}

export function waModelMessage(modelId: string, year: string, locale: Locale): string {
  const model = getModel(modelId);
  const modelName = model ? pick(model.name, locale) : modelId;
  if (locale === "ar") {
    return `مرحبًا ${site.brand.ar}، عندي جيب ${modelName} موديل ${year || "غير محدد"} ومحتاج أسأل عن قطع غيار.`;
  }
  return `Hello ${site.brand.en}, I have a Jeep ${modelName} ${year || "(year not selected)"} and I need to ask about spare parts.`;
}

export interface EnquiryData {
  name: string;
  phone: string;
  model: string;
  year: string;
  part: string;
  partNumber: string;
  message: string;
  hasPhoto: boolean;
}

export function waEnquiryMessage(data: EnquiryData, locale: Locale): string {
  const model = getModel(data.model);
  const modelName = model ? pick(model.name, locale) : data.model;

  if (locale === "ar") {
    return [
      `مرحبًا ${site.brand.ar}،`,
      "عايز أستفسر عن قطعة غيار:",
      `الاسم: ${data.name}`,
      `رقم التليفون: ${data.phone}`,
      `الموديل: ${modelName || "غير محدد"}`,
      `السنة: ${data.year || "غير محددة"}`,
      `القطعة المطلوبة: ${data.part}${data.partNumber ? ` (رقم القطعة: ${data.partNumber})` : ""}`,
      data.message ? `ملاحظات: ${data.message}` : "",
      data.hasPhoto ? "عندي صورة للقطعة أو رقم الشاسيه وهبعهالك هنا في الشات." : "",
    ]
      .filter(Boolean)
      .join("\n");
  }

  return [
    `Hello ${site.brand.en},`,
    "I would like to ask about a part:",
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Model: ${modelName || "Not selected"}`,
    `Year: ${data.year || "Not selected"}`,
    `Part needed: ${data.part}${data.partNumber ? ` (part number: ${data.partNumber})` : ""}`,
    data.message ? `Notes: ${data.message}` : "",
    data.hasPhoto ? "I have a photo of the part or VIN to send here in the chat." : "",
  ]
    .filter(Boolean)
    .join("\n");
}

export function yearsLabelForModel(modelId: string, locale: Locale): string {
  const model = getModel(modelId);
  return model ? formatYearRange(model.years, locale) : "";
}
