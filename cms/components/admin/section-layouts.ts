/**
 * Optional admin layouts that arrange a section's fields the way the section looks on the website:
 * the same blocks, top-to-bottom and left-to-right in the same order.
 *
 * Keyed by the field group name in content.generated.json ("g__<ComponentFile>"). This file is
 * written by hand, so `npm run registry` never overwrites it. A field that is not listed here (for
 * example one added to the component later) still shows, under "Other fields".
 * Sections without a layout use the normal list.
 *
 * Only the admin form changes: field names and saved content stay exactly the same.
 */

/** One styled piece of a heading. accent = its colour on the website, br = the website breaks the line after it. */
export type JoinPart = { name: string; accent?: "teal" | "gold"; br?: boolean };

export type SingleField = {
  name: string;
  label?: string;
  /** Share a row with the next half-width field. */
  half?: boolean;
  /** The generated type is "text" although it is an image path. */
  as?: "image";
  /** Logos and icons: keep the preview small. */
  smallPreview?: boolean;
  /** Other fields that must always hold the same value (e.g. the mobile copy of a link). */
  also?: string[];
};
/** Several keys that are one heading on the website, edited in a single box (one line per piece). */
export type JoinedField = { label: string; join: JoinPart[] };
export type LayoutField = SingleField | JoinedField;

/** note: a short how-to shown under the card title. */
export type LayoutCard = { title: string; note?: string; fields: LayoutField[] };
/** columns: grid classes used once the editor is wide enough (container query); empty = full width. */
export type LayoutRow = { columns?: string; cards: LayoutCard[] };
export type SectionLayout = {
  rows: LayoutRow[];
  /** Code-only values that are not website content; never shown, never changed. */
  hidden?: string[];
  /** Whole inner field groups that have no effect on this page. */
  dropGroups?: string[];
};

const TWO = "@5xl:grid-cols-2";
const THREE = "@5xl:grid-cols-3";
const HALF = { half: true };

/** Helpers that prefix every key with the component name. */
function keys(component: string) {
  const key = (n: string) => `${component}__${n}`;
  return {
    key,
    f: (n: string, label?: string, extra: Omit<SingleField, "name" | "label" | "also"> & { also?: string[] } = {}): SingleField => ({
      ...extra,
      name: key(n),
      label,
      also: extra.also?.map(key),
    }),
    /** parts: "t2" | ["t2", "accent br"] (accent = teal) | ["t3", "gold"] */
    heading: (label: string, ...parts: (string | [string, string])[]): JoinedField => ({
      label,
      join: parts.map((p) => {
        const [n, flags = ""] = typeof p === "string" ? [p] : p;
        const accent = flags.includes("gold") ? "gold" : flags.includes("accent") ? "teal" : undefined;
        return { name: key(n), accent, br: flags.includes("br") };
      }),
    }),
  };
}

/* frontend/app/components/home/AboutBento.tsx */
function aboutBento(): SectionLayout {
  const { f, heading } = keys("AboutBento");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t21", "Small badge"), heading("Heading", "t22", ["t23", "accent"])] }] },
      {
        columns: "@5xl:grid-cols-[1fr_2fr]",
        cards: [
          { title: "CSAT card", fields: [f("t1", "Title"), f("t2", "Description"), f("RATING_LABELS", "Rating words (one per line, one for each emoji)")] },
          { title: "Strategy slider", fields: [f("strategySlides", "Slides")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Discuss your project card", fields: [f("t3", "Title"), f("t4"), f("t5", "Button"), f("t6", "Text below the button"), f("collaborators", "Team photos")] },
          { title: "SEO & performance card", fields: [f("t7", "Title"), f("t8", "Description"), f("t9", "1st circle (99%)", HALF), f("t10", "2nd circle (100%)", HALF), f("t11", "3rd circle (98%)", HALF)] },
        ],
      },
      {
        columns: THREE,
        cards: [
          { title: "Case study card", fields: [f("t13", "Title"), f("t14", "Result line"), f("t15", "Image"), f("t16"), f("t12", "Opens when the card is clicked")] },
          { title: "Industries card", fields: [f("t17", "Title"), f("industries", "Scrolling list (one per line)")] },
          { title: "Team video card", fields: [f("t18", "Background video", { smallPreview: true }), f("t19", "Name"), f("t20", "Designation")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/location/LocationHero.tsx */
function locationHero(): SectionLayout {
  const { f, heading } = keys("LocationHero");
  const logo = { smallPreview: true };
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          {
            title: "Left side: heading, text and buttons",
            fields: [
              f("t1", "Location badge"),
              heading("Main heading (H1)", ["t2", "br"], ["t3", "accent"], ["t4", "br"], "t5"),
              f("t6", "Description"),
              f("trustPoints", "Trust points"),
              f("t7"),
              f("t8", "First button"),
              f("t9"),
              f("t10", "Second button"),
            ],
          },
          {
            title: "Right side: photo and consultation form",
            fields: [
              f("t11", "Photo"),
              f("t12"),
              f("t13", "Form: small title"),
              f("t14", "Form: heading"),
              f("t15", "Form: description"),
              f("t16", "Form: privacy line"),
              f("t17", "Response box: text", HALF),
              f("t18", "Response box: time", HALF),
            ],
          },
        ],
      },
      {
        columns: THREE,
        cards: [
          { title: "Bottom strip: Google rating", fields: [f("t19", "Google logo", logo), f("t20"), f("t21", "Rating"), f("t22", "Reviews line")] },
          { title: "Bottom strip: Clutch rating", fields: [f("t23", "Clutch logo", logo), f("t24"), f("t25", "Rating"), f("t26", "Reviews line")] },
          { title: "Bottom strip: numbers", fields: [f("statHighlights", "Numbers")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/location/LocationServices.tsx */
function locationServices(): SectionLayout {
  const { f, heading } = keys("LocationServices");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Top left: intro", fields: [f("t1", "Small label"), heading("Heading", ["t2", "br"], "t3", ["t4", "accent"]), f("t5", "Description")] },
          { title: "Top right: highlight boxes", fields: [f("digitalServiceHighlights", "Highlights")] },
        ],
      },
      {
        cards: [{ title: "WordPress section: heading", fields: [f("t6", "Badge on the border"), heading("Heading", "t7", ["t8", "accent"]), f("t9", "Description")] }],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "WordPress section: left card",
            fields: [
              f("t10", "Vertical side label"),
              f("t11", "WordPress logo", { smallPreview: true }),
              f("t12"),
              heading("Title", ["t13", "br"], ["t14", "accent"]),
              f("wpChecklist", "Checklist (one per line)"),
              f("t15"),
              f("t16", "First button"),
              f("t17"),
              f("t18", "Second button"),
            ],
          },
          { title: "WordPress section: service cards", fields: [f("wpServiceCards", "Cards")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "Bottom strip: photo and text",
            fields: [
              f("t19", "Photo", { as: "image", smallPreview: true }),
              f("t20"),
              f("t21", "Small label"),
              heading("Heading", "t22", ["t23", "accent"]),
              f("t24", "Description"),
            ],
          },
          { title: "Bottom strip: areas", fields: [f("noidaLocations", "Areas")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/location/IndustriesWeEmpower.tsx */
function industries(): SectionLayout {
  const { f, heading, key } = keys("IndustriesWeEmpower");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "Small label"), heading("Heading", ["t2", "br"], "t3", ["t4", "accent"]), f("t5", "Description")] },
          { title: "Industry cards (slider)", fields: [f("industries", "Cards")] },
        ],
      },
    ],
    hidden: [key("t6")], // the slider's CSS, not content
  };
}

/* frontend/app/components/location/RecentSuccessStories.tsx */
function successStories(): SectionLayout {
  const { f, heading } = keys("RecentSuccessStories");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t22", "Small label"), heading("Heading", ["t23", "br"], "t24", ["t25", "accent"], "t26")] },
          // the website has a second copy of this link for mobile: both are updated together
          { title: "Top right link (desktop and mobile)", fields: [f("t27", undefined, { also: ["t31"] }), f("t28", "Link", { also: ["t32"] })] },
        ],
      },
      {
        cards: [
          {
            title: "Success story cards (auto slider)",
            note: 'Use "Add card" at the bottom for a new story. A new card appears on the website once it has a name or an image. Desktop shows 3 at a time and slides automatically.',
            fields: [f("stories", "Cards")],
          },
        ],
      },
    ],
  };
}

/* ---------------- Website Development page (frontend/app/web-software/website-development) ---------------- */

/** ["t4", "t5", ...] -> one line per piece, each on its own website line. */
const lines = (...names: string[]) => names.map((n, i): [string, string] => [n, i < names.length - 1 ? "br" : ""]);

function webDevHero(): SectionLayout {
  const { f, heading } = keys("WebsiteDevHero");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and text", fields: [f("t1", "Small label"), heading("Main heading (H1)", ["t2", "br"], ["t3", "br"], ["t4", "accent br"], ["t5", "accent"]), f("t6", "Description")] },
          {
            title: "Buttons and trust line",
            fields: [f("t7"), f("t8", "First button"), f("t9"), f("t10", "Second link (play icon)"), f("t11", "Round photos", { smallPreview: true }), f("t12"), f("t13", "Number in the circle"), heading("Text beside the photos", ...lines("t14", "t15"))],
          },
        ],
      },
    ],
  };
}

function webDevHeroVisual(): SectionLayout {
  const { f, heading } = keys("WebsiteDevHeroVisual");
  const small = { smallPreview: true };
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Browser mock-up: top bar", fields: [f("t3", "Brand name"), heading("Menu links (one per line)", "t4", "t5", "t6", "t7", "t8"), f("t9", "Top button")] },
          {
            title: "Browser mock-up: content",
            fields: [heading("Heading", ["t10", "br"], ["t11", "br"], ["t12", "br"], ["t13", "accent"]), f("t14", "Description"), f("t15", "Button"), f("t16", "Picture", small), f("t17")],
          },
        ],
      },
      {
        columns: THREE,
        cards: [
          { title: "Bottom left: code panel", fields: [f("t18", "Title")] },
          { title: "Bottom: base platform", fields: [f("t1", "Platform picture", small), f("t2")] },
          { title: "Bottom right: mobile panel", fields: [f("t19", "Title"), heading("Points (one per line)", ...lines("t20", "t21", "t22", "t23"))] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Floating card: site score", fields: [f("t24", "Title"), f("t28", "Score in the circle (e.g. 98%)"), f("t25", "Text below the circle")] },
          { title: "Floating card: conversion", fields: [f("t26", "Title"), f("t27", "Number")] },
        ],
      },
    ],
  };
}

function webDevTransformations(): SectionLayout {
  const { f, heading } = keys("WebsiteDevTransformations");
  const small = { smallPreview: true };
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Top centre", fields: [f("t1", "Badge"), heading("Heading", ["t2", "br"], ["t3", "gold"]), f("t4", "Description"), f("t5", "Handwritten line")] },
          {
            title: "Top right: call card",
            fields: [f("t6", "Title"), f("t7", "Text"), f("t8"), f("t9", "Button"), f("t10", "Round photos", small), f("t11"), heading("Text beside the photos", ...lines("t12", "t13"))],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "Bottom banner: client quote",
            note: "The before / after projects above this banner are edited under Global (all pages) > Before / after showcase.",
            fields: [f("t14", "Quote"), f("t15", "Client photo", small), f("t16"), f("t17", "Name"), f("t18", "Role")],
          },
          { title: "Bottom banner: right side", fields: [f("t19", "Heading"), f("t20", "Text"), f("t21"), f("t22", "Button"), f("t23", "Small line under the button")] },
        ],
      },
    ],
    // the slider's own texts come from the global Before / after section, so these did nothing here
    dropGroups: ["g__BeforeAfterSlider"],
  };
}

function webDevApproach(): SectionLayout {
  const { f, heading } = keys("WebsiteDevApproach");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and text", fields: [f("t1", "Small label"), heading("Heading", "t2", ["t3", "br"], ["t4", "accent"], ["t5", "accent"]), f("t6", "Description")] },
          { title: "Buttons", fields: [f("t7"), f("t8", "Button"), f("t9"), f("t10", "Second link (play icon)")] },
        ],
      },
      // the website has a second copy of this label for phones: both are updated together
      { cards: [{ title: "5-step process", fields: [f("t11", "Label above the steps", { also: ["t12"] }), f("STEPS", "Steps")] }] },
    ],
  };
}

function webDevGrowthJourney(): SectionLayout {
  const { f } = keys("WebsiteDevGrowthJourney");
  return {
    rows: [
      {
        columns: "@5xl:grid-cols-[2fr_1fr]",
        cards: [
          { title: "Feature strip", fields: [f("FEATURES", "Features")] },
          { title: "Quote box (right end)", fields: [f("t1", "Quote")] },
        ],
      },
    ],
  };
}

function webDevGrowthPlan(): SectionLayout {
  const { f, heading } = keys("WebsiteDevGrowthPlan");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t1", "Small label"), f("t2", "Heading"), f("t3", "Description")] }] },
      {
        columns: "@5xl:grid-cols-[1fr_1.4fr]",
        cards: [
          {
            title: "Left card: core focus",
            fields: [
              f("t4", "Vertical side label"),
              heading("Title", ["t5", "br"], ["t6", "br"], ["t7", "accent br"], ["t8", "accent"]),
              f("FEATURES", "Checklist (one per line)"),
              f("t9"),
              f("t10", "Button"),
              f("t11"),
              f("t12", "Second link"),
            ],
          },
          { title: "Right side: plan cards", fields: [f("PLANS", "Plans"), f("t13"), f("t14", "Link on every plan card")] },
        ],
      },
      { cards: [{ title: "Bottom strip: numbers", fields: [f("STATS", "Numbers")] }] },
    ],
  };
}

/* also used on the App Development page */
function webDevStrategyCta(): SectionLayout {
  const { f, heading } = keys("WebsiteDevStrategyCta");
  const small = { smallPreview: true };
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          {
            title: "Left side",
            fields: [
              f("t15", "Small label"),
              heading("Heading", ["t16", "br"], ["t17", "br"], ["t18", "gold"]),
              heading("Text below the heading", ...lines("t19", "t20")),
              f("FEATURES", "Points"),
              heading("Handwritten lines", ["t21", "accent br"], ["t22", "gold"]),
            ],
          },
          {
            title: "Right side: booking card",
            fields: [f("t23", "Small label"), heading("Heading", ...lines("t24", "t25")), f("t26", "Description"), f("BENEFITS", "Checklist (one per line)"), f("t27"), f("t28", "Main button"), f("t29"), f("t30", "Call link")],
          },
        ],
      },
      {
        columns: "@5xl:grid-cols-[1fr_1.35fr_1fr]",
        cards: [
          { title: "Bottom strip: client quote", fields: [f("t1", "Quote"), f("t2", "Client photo", small), f("t3"), f("t4", "Name"), f("t5", "Role")] },
          { title: "Bottom strip: numbers and rating", fields: [f("PROOF_STATS", "Numbers"), f("t31", "Rating (e.g. 4.9)"), f("t6", "Text after the rating"), f("t7", "Rating label"), f("t8", "Review sites")] },
          { title: "Bottom strip: call to action", fields: [heading("Heading", ["t9", "br"], ["t10", "accent"]), f("t11", "Description"), f("t12"), f("t13", "Link")] },
        ],
      },
      { cards: [{ title: "Background", fields: [f("t14", "Background picture", small)] }] },
    ],
  };
}

export const SECTION_LAYOUTS: Record<string, SectionLayout> = {
  g__AboutBento: aboutBento(),
  g__LocationHero: locationHero(),
  g__LocationServices: locationServices(),
  g__IndustriesWeEmpower: industries(),
  g__RecentSuccessStories: successStories(),
  g__WebsiteDevHero: webDevHero(),
  g__WebsiteDevHeroVisual: webDevHeroVisual(),
  g__WebsiteDevTransformations: webDevTransformations(),
  g__WebsiteDevApproach: webDevApproach(),
  g__WebsiteDevGrowthJourney: webDevGrowthJourney(),
  g__WebsiteDevGrowthPlan: webDevGrowthPlan(),
  g__WebsiteDevStrategyCta: webDevStrategyCta(),
};
