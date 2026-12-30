import { NepaliDate, monthName } from "nepdate-core";
import type { InvitationEvent } from "./event";
import { WEDDING_TARGET } from "./constants";

const AD_FORMATTER = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "long",
  day: "numeric",
});

export function formatAdDate(date: Date): string {
  return AD_FORMATTER.format(date);
}

export function formatBsDate(date: Date): string {
  const bs = NepaliDate.fromGregorian({
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    day: date.getDate(),
  });
  const month = monthName(bs.month);
  return `${month} ${bs.day}, ${bs.year}`;
}

export function eventTarget(event: InvitationEvent | null | undefined): number {
  if (!event) return WEDDING_TARGET;
  const base = new Date(event.date);
  if (event.time) {
    const parts = event.time.split(":");
    if (parts.length >= 2) {
      base.setHours(parseInt(parts[0], 10) || 0, parseInt(parts[1], 10) || 0, 0, 0);
    }
  }
  return base.getTime();
}
