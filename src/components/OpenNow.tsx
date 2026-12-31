"use client";

import { useEffect, useState } from "react";
import { copy } from "@/lib/copy";
import { site } from "@/lib/data";
import { fill } from "@/lib/i18n";
import type { Locale } from "@/lib/types";

interface OpenStatus {
  open: boolean;
  text: string;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const DAY_NAMES: Record<Locale, string[]> = {
  ar: ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"],
  en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
};
const HOUR_MS = 60 * 60 * 1000;
const DAY_MS = 24 * HOUR_MS;

function lastWeekdayOfMonth(year: number, monthIndex: number, weekday: number): number {
  const lastDay = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const lastWeekday = new Date(Date.UTC(year, monthIndex, lastDay)).getUTCDay();
  return lastDay - ((lastWeekday - weekday + 7) % 7);
}

// Egypt uses UTC+2, and UTC+3 during daylight saving time
// (last Friday of April until the end of the last Thursday of October).
function egyptOffsetHours(instant: Date): number {
  const base = new Date(instant.getTime() + 2 * HOUR_MS);
  const year = base.getUTCFullYear();
  const month = base.getUTCMonth();
  const day = base.getUTCDate();
  if (month > 3 && month < 9) return 3;
  if (month === 3) return day >= lastWeekdayOfMonth(year, 3, 5) ? 3 : 2;
  if (month === 9) return day <= lastWeekdayOfMonth(year, 9, 4) ? 3 : 2;
  return 2;
}

function cairoDate(now: Date): Date {
  return new Date(now.getTime() + egyptOffsetHours(now) * HOUR_MS);
}

function cairoClock(now: Date): { weekday: number; minutes: number } {
  // Prefer the browser's Asia/Cairo data. Fall back to the fixed Egypt rule
  // when the browser/ICU build does not include time-zone data.
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone: site.hoursSchedule.timeZone,
      weekday: "short",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    }).formatToParts(now);
    const get = (type: string) => parts.find((part) => part.type === type)?.value ?? "";
    const weekday = WEEKDAYS.indexOf(get("weekday") as (typeof WEEKDAYS)[number]);
    if (weekday >= 0) {
      return { weekday, minutes: Number(get("hour")) * 60 + Number(get("minute")) };
    }
  } catch {
    // Fall through to the manual Cairo calculation.
  }
  const local = cairoDate(now);
  return { weekday: local.getUTCDay(), minutes: local.getUTCHours() * 60 + local.getUTCMinutes() };
}

function dayName(now: Date, offsetDays: number, locale: Locale): string {
  const target = new Date(now.getTime() + offsetDays * DAY_MS);
  try {
    return new Intl.DateTimeFormat(locale === "ar" ? "ar-EG" : "en-GB", {
      timeZone: site.hoursSchedule.timeZone,
      weekday: "long",
    }).format(target);
  } catch {
    return DAY_NAMES[locale][cairoDate(target).getUTCDay()];
  }
}

function parseMinutes(value: string): number {
  const [hours, minutes] = value.split(":").map(Number);
  return hours * 60 + (minutes || 0);
}

export function getOpenStatus(now: Date, locale: Locale): OpenStatus {
  const t = copy[locale];
  const { weekday, minutes } = cairoClock(now);
  const opens = parseMinutes(site.hoursSchedule.opens);
  const closes = parseMinutes(site.hoursSchedule.closes);
  const closedWeekday = 5; // Friday in Asia/Cairo

  // Friday is closed all day. The next open day is Saturday.
  if (weekday === closedWeekday) {
    return { open: false, text: fill(t.contact.closedOpens, { day: dayName(now, 1, locale) }) };
  }

  if (minutes < opens) {
    return { open: false, text: fill(t.contact.closedOpens, { day: dayName(now, 0, locale) }) };
  }

  if (minutes < closes) {
    return { open: true, text: t.contact.openNow };
  }

  // Closed for today. If tomorrow is Friday, skip to Saturday.
  const offset = (weekday + 1) % 7 === closedWeekday ? 2 : 1;
  return { open: false, text: fill(t.contact.closedOpens, { day: dayName(now, offset, locale) }) };
}

export default function OpenNow({ locale }: { locale: Locale }) {
  const [status, setStatus] = useState<OpenStatus | null>(null);

  useEffect(() => {
    const update = () => {
      try {
        setStatus(getOpenStatus(new Date(), locale));
      } catch {
        setStatus(null);
      }
    };
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, [locale]);

  if (!status) return null;

  return (
    <span className={`open-status ${status.open ? "is-open" : "is-closed"}`}>
      <i aria-hidden="true" />
      {status.text}
    </span>
  );
}
