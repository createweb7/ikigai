import { defineField, defineType } from "sanity";
import { locationOptions, programmeOptions } from "../../content/enquiry";

const categories = [
  { title: "Camping", value: "camping" },
  { title: "Theatre", value: "theatre" },
  { title: "Game-based", value: "game" },
  { title: "Outbound", value: "outbound" },
  { title: "Corporate", value: "corporate" },
  { title: "Other", value: "other" },
];

const statuses = [
  { title: "Upcoming", value: "upcoming" },
  { title: "Postponed", value: "postponed" },
  { title: "Cancelled", value: "cancelled" },
  { title: "Full", value: "full" },
];

/** A dated public programme, shown in "Upcoming programmes" until its last day has passed. */
export const programme = defineType({
  name: "programme",
  title: "Programme",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "As it should appear on the site, e.g. “Aare Base Camp weekend”.",
      validation: (r) => r.required().max(80),
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "string",
      description: "Sets the coloured label and the filter it appears under.",
      options: { list: categories, layout: "radio", direction: "horizontal" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "startDate",
      title: "Start date",
      type: "date",
      options: { dateFormat: "D MMM YYYY" },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "endDate",
      title: "End date",
      type: "date",
      options: { dateFormat: "D MMM YYYY" },
      description: "Leave empty for a one-day programme. The programme disappears from the site after this day.",
      validation: (r) =>
        r.custom((end, ctx) => {
          const start = (ctx.document as { startDate?: string } | undefined)?.startDate;
          return !end || !start || end >= start ? true : "The end date can't be before the start date.";
        }),
    }),
    defineField({
      name: "durationLabel",
      title: "Duration",
      type: "string",
      description: "Short text under the date, e.g. “Sat to Sun”, “Saturday”, “3 days”.",
      validation: (r) => r.max(24),
    }),
    defineField({
      name: "location",
      title: "Location",
      type: "string",
      description: "Town or venue, e.g. “Aare Village” or “Chennai”.",
      validation: (r) => r.required().max(40),
    }),
    defineField({
      name: "locationDetail",
      title: "Location detail",
      type: "string",
      description: "Second line, e.g. “Nagalapuram, AP” or “Venue to be announced”.",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "shortDescription",
      title: "Short description",
      type: "text",
      rows: 3,
      validation: (r) => r.max(200),
    }),
    defineField({
      name: "fee",
      title: "Fee (optional)",
      type: "string",
      description: "Only a confirmed fee, e.g. “₹1,800”, or “Fee on enquiry”. Leave empty if not confirmed.",
      validation: (r) => r.max(30),
    }),
    defineField({
      name: "feeDetail",
      title: "Fee detail",
      type: "string",
      description: "Second line, e.g. “per person” or “Ages 16 and up”.",
      validation: (r) => r.max(40),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: statuses, layout: "radio", direction: "horizontal" },
      initialValue: "upcoming",
      description: "Cancelled programmes stay listed with a label and no Enquire button.",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "image",
      title: "Photo (optional)",
      type: "image",
      description: "A real photo from an IKIGAI session. Never stock or AI images.",
      options: { hotspot: true },
      fields: [
        defineField({
          name: "alt",
          title: "Alt text",
          type: "string",
          description: "Describe what is in the photo, for people who can't see it.",
          validation: (r) =>
            r.custom((alt, ctx) => {
              const parent = ctx.parent as { asset?: unknown } | undefined;
              return !parent?.asset || (alt && alt.trim().length > 0) ? true : "Alt text is required with a photo.";
            }),
        }),
      ],
    }),
    defineField({
      name: "enquiryProgramme",
      title: "Enquiry form: programme",
      type: "string",
      description: "What the form pre-selects when someone taps Enquire on this programme.",
      options: { list: programmeOptions.map((o) => ({ title: o.label, value: o.value })) },
      initialValue: "not-sure",
      validation: (r) => r.required(),
    }),
    defineField({
      name: "enquiryLocation",
      title: "Enquiry form: location",
      type: "string",
      options: { list: locationOptions.map((o) => ({ title: o.label, value: o.value })) },
    }),
  ],
  orderings: [{ title: "Start date", name: "startDateAsc", by: [{ field: "startDate", direction: "asc" }] }],
  preview: {
    select: { title: "title", start: "startDate", status: "status", media: "image" },
    prepare: ({ title, start, status, media }) => ({
      title,
      subtitle: [start, status && status !== "upcoming" ? status.toUpperCase() : null].filter(Boolean).join(" · "),
      media,
    }),
  },
});
