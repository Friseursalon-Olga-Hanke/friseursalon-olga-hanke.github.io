import { z } from 'astro/zod';
import contact from './contact.json';
import design from './design.json';
import gallery from './gallery.json';
import hours from './hours.json';
import news from './news.json';
import services from './services.json';
import team from './team.json';

// Invalid data throws here, which fails the build and keeps the last good version live.

// Everything that depends on the date is decided at build time, so it only changes with the next
// build (see nightly.yml). The build server runs in UTC, hence the explicit time zone.
export const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Berlin' }).format(new Date());

// Meteorological seasons, they start on the first of March, June, September and December
const seasons = ['winter', 'spring', 'summer', 'autumn'] as const;
const currentSeason = seasons[Math.floor((Number(today.slice(5, 7)) % 12) / 3)];

// Accepts 8, 8:30, 8.30 and 08:30, and turns all of them into the form 08:30
const time = z
  .string()
  .regex(/^([01]?\d|2[0-3])([:.][0-5]\d)?$/, 'Time must look like 8 or 8:30')
  .transform((value) => {
    const [hours, minutes = '00'] = value.split(/[:.]/);
    return `${hours.padStart(2, '0')}:${minutes}`;
  });

const timeRange = z
  .object({ from: time, to: time })
  .refine(({ from, to }) => from < to, '"from" must be before "to"');

// An empty list means closed. The CMS may save an empty list as null or drop the key.
const timeRanges = z
  .array(timeRange)
  .max(1, 'Only one time range per day is supported')
  .nullish()
  .transform((ranges) => ranges ?? []);

const optional = <T extends z.ZodType>(schema: T) =>
  z.preprocess((value) => (value === '' || value === null ? undefined : value), schema.optional());

const schema = z.strictObject({
  news: z
    .array(
      z.strictObject({
        title: z.string().trim().min(1),
        text: z.string().trim().min(1),
        image: optional(z.string().trim()),
        showUntil: optional(z.iso.date()),
      }),
    )
    .nullish()
    .transform((entries) => entries ?? []),
  gallery: z
    .array(z.strictObject({ image: z.string().trim().min(1), description: z.string().trim().min(1) }))
    .nullish()
    .transform((entries) => entries ?? []),
  contact: z.strictObject({
    owner: z.string().trim().min(1),
    street: z.string().trim().min(1),
    postalCode: z.string().regex(/^\d{5}$/, 'Postal code must have 5 digits'),
    city: z.string().trim().min(1),
    phone: z.string().regex(/^\+?[\d\s/()-]{5,}$/, 'Phone number contains invalid characters'),
    email: optional(z.email()),
    vatId: optional(z.string().regex(/^DE\d{9}$/, 'VAT ID must look like DE123456789')),
  }),
  hours: z.strictObject({
    monday: timeRanges,
    tuesday: timeRanges,
    wednesday: timeRanges,
    thursday: timeRanges,
    friday: timeRanges,
    saturday: timeRanges,
    sunday: timeRanges,
  }),
  specialHours: z
    .array(
      z
        .strictObject({
          label: z.string().trim().min(1),
          firstDay: z.iso.date(),
          lastDay: optional(z.iso.date()),
          showFrom: optional(z.iso.date()),
          hours: timeRanges,
        })
        .refine(
          ({ firstDay, lastDay }) => !lastDay || firstDay <= lastDay,
          '"lastDay" must not be before "firstDay"',
        )
        .refine(
          ({ firstDay, lastDay, showFrom }) => !showFrom || showFrom <= (lastDay ?? firstDay),
          '"showFrom" must not be after the last day',
        ),
    )
    .nullish()
    .transform((entries) => entries ?? []),
  team: z
    .array(z.strictObject({ name: z.string().trim().min(1), role: optional(z.string().trim()) }))
    .nullish()
    .transform((entries) => entries ?? []),
  services: z
    .array(z.strictObject({ name: z.string().trim().min(1) }))
    .nullish()
    .transform((entries) => entries ?? []),
  theme: z
    .enum(['auto', ...seasons, 'original'])
    .transform((theme) => (theme === 'auto' ? currentSeason : theme)),
  font: z.enum(['modern', 'classic', 'playful', 'original']),
});

export type Theme = z.infer<typeof schema>['theme'];
export type Font = z.infer<typeof schema>['font'];
export type TimeRange = z.infer<typeof timeRange>;

// One file per CMS menu entry, so saving one entry never conflicts with another
const result = schema.safeParse({
  ...contact,
  ...news,
  ...gallery,
  ...hours,
  ...team,
  ...services,
  ...design,
});
if (!result.success) {
  throw new Error(`Invalid data in src/data:\n${z.prettifyError(result.error)}`);
}

export const salon = result.data;

// Current and upcoming special hours, the next one first
export const specialHours = salon.specialHours
  .filter(({ showFrom }) => !showFrom || showFrom <= today)
  .filter(({ firstDay, lastDay }) => (lastDay ?? firstDay) >= today)
  .sort((a, b) => a.firstDay.localeCompare(b.firstDay));
