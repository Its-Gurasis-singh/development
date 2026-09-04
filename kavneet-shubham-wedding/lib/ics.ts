import type { WeddingEvent } from './wedding-data';
import { couple } from './wedding-data';

/** 2027-01-22T19:00:00+05:30 -> 20270122T133000Z */
function toICSUtc(date: Date): string {
  return date.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
}

/** RFC 5545 text escaping. */
function esc(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** Folds long lines at 75 octets, as required by RFC 5545. */
function fold(line: string): string {
  if (line.length <= 74) return line;
  const chunks: string[] = [];
  let rest = line;
  chunks.push(rest.slice(0, 74));
  rest = rest.slice(74);
  while (rest.length > 73) {
    chunks.push(' ' + rest.slice(0, 73));
    rest = rest.slice(73);
  }
  if (rest.length) chunks.push(' ' + rest);
  return chunks.join('\r\n');
}

export function buildICS(event: WeddingEvent): string {
  const start = new Date(event.startISO);
  const end = new Date(start.getTime() + event.durationMinutes * 60_000);
  const stamp = toICSUtc(new Date());
  const summary = `${event.name} — ${couple.bride} & ${couple.groom}`;
  const description = [
    event.tagline,
    `Dress code: ${event.dressCode} (${event.dressNote})`,
    couple.hashtag,
  ].join('\n');

  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//KavneetSHUBHhogyi//Wedding Invite//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'BEGIN:VEVENT',
    `UID:${event.id}-${start.getTime()}@kavneet-shubham.wedding`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${toICSUtc(start)}`,
    `DTEND:${toICSUtc(end)}`,
    `SUMMARY:${esc(summary)}`,
    `DESCRIPTION:${esc(description)}`,
    `LOCATION:${esc(`${event.venue}, ${event.address}`)}`,
    'STATUS:CONFIRMED',
    'TRANSP:OPAQUE',
    'BEGIN:VALARM',
    'TRIGGER:-P1D',
    'ACTION:DISPLAY',
    `DESCRIPTION:${esc(summary)} is tomorrow`,
    'END:VALARM',
    'END:VEVENT',
    'END:VCALENDAR',
  ];

  return lines.map(fold).join('\r\n') + '\r\n';
}

/** Client-side download — no server, no API route. */
export function downloadICS(event: WeddingEvent): void {
  const blob = new Blob([buildICS(event)], {
    type: 'text/calendar;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${event.id}-kavneet-shubham.ics`;
  link.rel = 'noopener';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  // Give Safari a beat before revoking, otherwise the download can be dropped.
  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
}
