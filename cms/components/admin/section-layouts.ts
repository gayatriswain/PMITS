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
  const { f } = keys("AboutBento");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t21", "Small badge"), f("t22m", "Heading")] }] },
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
              f("i1", "Location badge icon"),
              heading("Main heading (H1)", ["t2", "br"], ["t3", "accent"], ["t4", "br"], "t5"),
              f("t6", "Description"),
              f("trustPoints", "Trust points"),
              f("t7"),
              f("t8", "First button"),
              f("i2", "First button icon"),
              f("t9"),
              f("t10", "Second button"),
              f("i3", "Second button icon"),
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
              f("i4", "Privacy line icon"),
              f("t17", "Response box: text", HALF),
              f("t18", "Response box: time", HALF),
              f("i5", "Response box icon"),
            ],
          },
        ],
      },
      {
        columns: THREE,
        cards: [
          { title: "Bottom strip: Google rating", fields: [f("t19", "Google logo", logo), f("t20"), f("t21", "Rating"), f("i6", "Star icon"), f("t22", "Reviews line")] },
          { title: "Bottom strip: Clutch rating", fields: [f("t23", "Clutch logo", logo), f("t24"), f("t25", "Rating"), f("i7", "Star icon"), f("t26", "Reviews line")] },
          { title: "Bottom strip: numbers", fields: [f("statHighlights", "Numbers")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/blog/BlogInsights.tsx */
function blogInsights(): SectionLayout {
  const { f } = keys("BlogInsights");
  const column = (title: string, img: string, heading: string, text: string, link: string, arrow: string) => ({
    title,
    fields: [f(img, "Card image"), f(heading, "Card heading"), f(text, "Card text"), f(link, "Articles link text"), f(arrow, "Arrow icon")],
  });
  return {
    rows: [
      { cards: [{ title: "Left side", fields: [f("t45", "Small label"), f("t46m", "Heading"), f("t48", "Paragraph")] }] },
      { cards: [column("Card 1: AI Search & Overviews", "img1", "t50", "t51", "t52", "i7")] },
      { cards: [column("Card 2: Ecommerce Discovery", "img2", "t53", "t54", "t55", "i8")] },
      { cards: [column("Card 3: Google Updates", "img3", "t56", "t57", "t58", "i9")] },
      { cards: [column("Card 4: Local Visibility", "img4", "t59", "t60", "t61", "i10")] },
      { cards: [{ title: "Right side picture (telescope)", fields: [f("t62", "Image"), f("t63", "Image description (for Google)")] }] },
    ],
  };
}

/* frontend/app/components/why-choose-us/WhyChooseUsHero.tsx + HeroGrowthScene.tsx */
function whyChooseUsHero(): SectionLayout {
  const { f } = keys("WhyChooseUsHero");
  const { f: art } = keys("HeroGrowthScene");
  const names = ["Research", "Strategy", "Design", "Development", "Launch", "Growth"];
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and text", fields: [f("t1", "Small label"), f("h1m", "Main heading (H1)"), f("t5m", "Paragraph"), f("FEATURES", "Points")] },
          {
            title: "Buttons",
            fields: [f("t9", "First button"), f("t8", "First button link"), f("i2", "First button arrow icon"), f("t10m", "Second link text"), f("u1", "Second link opens"), f("i1", "Play icon")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "Right side: words on the 3D picture",
            fields: [art("t3m", "Words above the arrow"), art("nav", "Website menu (one per line)"), art("t5m", "Website heading"), art("t7", "Website button"), art("u1", "Website button link"), art("i8", "Website button arrow icon"), art("t10", "Card 1 name"), art("t11", "Card 1 number"), art("t12", "Card 2 name"), art("t13", "Card 2 number"), art("t8", "Phone heading"), art("t9m", "Phone text"), art("i7", "Phone menu icon")],
          },
          {
            title: "Right side: podium steps and pictures",
            fields: [art("steps", "Step names"), ...names.map((n, i) => art(`i${i + 1}`, `Icon: ${n} step`)), art("t1", "3D picture"), art("t2", "3D picture description (for Google)"), art("img1", "Mountain photo on the laptop screen"), art("img2", "Mountain photo on the phone")],
          },
        ],
      },
    ],
  };
}

/* frontend/app/components/shared/ConsultationForm.tsx */
function consultationForm(): SectionLayout {
  const { f } = keys("ConsultationForm");
  return {
    rows: [
      {
        cards: [
          {
            title: "Consultation form: boxes and button",
            fields: [
              f("t1", "Name box text"),
              f("i1", "Name box icon"),
              f("t2", "Email box text"),
              f("i2", "Email box icon"),
              f("t3", "Dropdown text"),
              f("i3", "Dropdown icon"),
              f("needs", "Dropdown options (one per line)"),
              f("i4", "Dropdown arrow icon"),
              f("t4", "Phone box text"),
              f("i5", "Phone box icon"),
              f("t5", "Message box text"),
              f("i6", "Message box icon"),
              f("t6", "Button"),
              f("i7", "Button icon"),
            ],
          },
        ],
      },
    ],
  };
}

/* frontend/app/components/location/LocationServices.tsx */
function locationServices(): SectionLayout {
  const { f } = keys("LocationServices");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Top left: intro", fields: [f("t1", "Small label"), f("t2m", "Heading"), f("t5", "Description")] },
          { title: "Top right: highlight boxes", fields: [f("digitalServiceHighlights", "Highlights")] },
        ],
      },
      {
        cards: [{ title: "WordPress section: heading", fields: [f("t6", "Badge on the border"), f("t7m", "Heading"), f("t9", "Description")] }],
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
              f("t13m", "Title"),
              f("wpChecklist", "Checklist (one per line)"),
              f("i1", "Checklist tick icon"),
              f("t15"),
              f("t16", "First button"),
              f("i2", "First button icon"),
              f("t17"),
              f("t18", "Second button"),
              f("i3", "Second button icon"),
            ],
          },
          { title: "WordPress section: service cards", fields: [f("wpServiceCards", "Cards"), f("i4", "Arrow icon of the card links")] },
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
              f("t22m", "Heading"),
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
  const { f } = keys("IndustriesWeEmpower");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "Small label"), f("t2m", "Heading"), f("t5", "Description"), f("i1", "Previous arrow icon", HALF), f("i2", "Next arrow icon", HALF)] },
          { title: "Industry cards (slider)", fields: [f("industries", "Cards")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/location/RecentSuccessStories.tsx */
function successStories(): SectionLayout {
  const { f } = keys("RecentSuccessStories");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t22", "Small label"), f("t23m", "Heading")] },
          // the website has a second copy of this link for mobile: both are updated together
          { title: "Top right link (desktop and mobile)", fields: [f("t27", undefined, { also: ["t31"] }), f("t28", "Link", { also: ["t32"] }), f("i4", "Link arrow icon")] },
        ],
      },
      {
        cards: [
          {
            title: "Success story cards (auto slider)",
            note: 'Use "Add card" at the bottom for a new story. A new card appears on the website once it has a name or an image. Desktop shows 3 at a time and slides automatically.',
            fields: [f("stories", "Cards"), f("i1", "Arrow icon of the card links"), f("i2", "Previous arrow icon", HALF), f("i3", "Next arrow icon", HALF)],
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
  const { f } = keys("WebsiteDevHero");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and text", fields: [f("t1", "Small label"), f("t2m", "Main heading (H1)"), f("t6", "Description")] },
          {
            title: "Buttons and trust line",
            fields: [f("t7"), f("t8", "First button"), f("t9"), f("t10", "Second link (play icon)"), f("t11", "Round photos", { smallPreview: true }), f("t12"), f("t13", "Number in the circle"), f("t14m", "Text beside the photos")],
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
          { title: "Browser mock-up: top bar", fields: [f("t3", "Brand name"), f("t4m", "Menu links"), f("t9", "Top button")] },
          {
            title: "Browser mock-up: content",
            fields: [f("t10m", "Heading"), f("t14", "Description"), f("t15", "Button"), f("t16", "Picture", small), f("t17")],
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
  const { f } = keys("WebsiteDevTransformations");
  const small = { smallPreview: true };
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Top centre", fields: [f("t1", "Badge"), f("t2m", "Heading"), f("t4", "Description"), f("t5", "Handwritten line")] },
          {
            title: "Top right: call card",
            fields: [f("t6", "Title"), f("t7", "Text"), f("t8"), f("t9", "Button"), f("t10", "Round photos", small), f("t11"), f("t12m", "Text beside the photos")],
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
  const { f } = keys("WebsiteDevApproach");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and text", fields: [f("t1", "Small label"), f("t2m", "Heading: first part"), f("t4m", "Heading: second part"), f("t6", "Description")] },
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
  const { f } = keys("WebsiteDevGrowthPlan");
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
              f("t5m", "Title"),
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
              f("t19m", "Text below the heading"),
              f("FEATURES", "Points"),
              f("t21m", "Handwritten lines"),
            ],
          },
          {
            title: "Right side: booking card",
            fields: [f("t23", "Small label"), f("t24m", "Heading"), f("t26", "Description"), f("BENEFITS", "Checklist (one per line)"), f("t27"), f("t28", "Main button"), f("t29"), f("t30", "Call link")],
          },
        ],
      },
      {
        columns: "@5xl:grid-cols-[1fr_1.35fr_1fr]",
        cards: [
          { title: "Bottom strip: client quote", fields: [f("t1", "Quote"), f("t2", "Client photo", small), f("t3"), f("t4", "Name"), f("t5", "Role")] },
          { title: "Bottom strip: numbers and rating", fields: [f("PROOF_STATS", "Numbers"), f("t31", "Rating (e.g. 4.9)"), f("t6", "Text after the rating"), f("t7", "Rating label"), f("t8", "Review sites")] },
          { title: "Bottom strip: call to action", fields: [f("t9m", "Heading"), f("t11", "Description"), f("t12"), f("t13", "Link")] },
        ],
      },
      { cards: [{ title: "Background", fields: [f("t14", "Background picture", small)] }] },
    ],
  };
}

/* frontend/app/components/ai-seo/*.tsx (/marketing-growth/ai-seo) */
// field groups pulled in through shared imports; none of their fields show on the AI SEO page
const AI_SEO_UNUSED = ["g__AiSeoShared", "g__MagentoShared"];
const SMALL = { smallPreview: true };
const BIG_NOTE = "Upload a new picture to change it. A transparent or plain white background looks best.";

function aiSeoHero(): SectionLayout {
  const { f, heading } = keys("AiSeoHero");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          {
            title: "Left side: heading and buttons",
            fields: [f("t1", "Small badge"), heading("Main heading", "t2", ["t3", "accent br"], ["t4", "br"], "t5"), f("t6m", "Description"), f("t9", "1st button"), f("t10", "1st button link"), f("t11", "2nd button"), f("t12", "Happy clients picture description"), f("avatars", "Happy clients picture"), f("t13", "Text under the stars")],
          },
          {
            title: "Right side: robot picture",
            note: BIG_NOTE,
            fields: [f("robot", "Robot picture"), f("t14", "Picture description"), f("t15", "Screen text, line 1", HALF), f("t16", "Screen text, line 2", HALF), f("t17", "Bubble text"), f("t18", "Text below the bubble"), f("t19", "24/7 badge"), f("AGENTS", "AI model cards around the robot")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Numbers strip", note: "Write the figure as it should show, e.g. 180% or Top 3.", fields: [f("STATS", "Numbers")] },
          { title: "Bottom feature row", fields: [f("FEATURES", "Features")] },
        ],
      },
    ],
  };
}

function aiSeoRankEverywhere(): SectionLayout {
  const { f, heading } = keys("AiSeoRankEverywhere");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading and search bar", fields: [f("t6", "Small badge"), heading("Heading", ["t7", "br"], ["t8", "accent"]), f("t9", "Description"), f("query", "Text typed in the search bar")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Left list", fields: [f("t10m", "Title"), f("CHANNELS", "Where you show up")] },
          {
            title: "Search results box",
            note: "The part of an answer before the word \u201cis\u201d is shown in bold.",
            fields: [f("TABS", "Tabs and their answers"), f("t1", "Result: business name"), f("t2", "Result: website"), f("t3", "Result: title"), f("t4", "Rating", HALF), f("t5", "Reviews", HALF), f("photo1", "1st photo"), f("photo2", "2nd photo")],
          },
          { title: "Right list", fields: [f("t12m", "Title"), f("NEEDS", "What the business needs")] },
        ],
      },
      { cards: [{ title: "Bottom bar", fields: [f("t14", "Text"), f("t15", "1st button"), f("t16", "1st button link"), f("t17", "2nd button")] }] },
    ],
  };
}

function aiSeoTeam(): SectionLayout {
  const { f, heading } = keys("AiSeoTeam");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t4", "Small badge"), heading("Heading", "t5", ["t6", "accent"], "t7"), f("t8", "Description"), f("t9", "Status label on each card")] },
          { title: "Robot picture", note: BIG_NOTE, fields: [f("robot", "Robot picture"), f("t1", "Picture description"), f("t2", "Handwritten note, line 1"), f("t3", "Handwritten note, line 2")] },
        ],
      },
      { cards: [{ title: "Team cards", fields: [f("AGENTS", "AI specialists")] }] },
    ],
  };
}

function aiSeoExperts(): SectionLayout {
  const { f, heading } = keys("AiSeoExperts");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "Small badge"), heading("Heading", ["t2", "br"], "t3", ["t4", "accent"]), f("t5", "Description")] },
          { title: "Photo and impact card", note: BIG_NOTE, fields: [f("photo", "Photo"), f("t6", "Photo description"), f("t7", "Card title"), f("t8", "Card label"), f("figure", "Card figure (e.g. +180%)"), f("t9", "Card footnote")] },
        ],
      },
      { cards: [{ title: "Process steps", fields: [f("STEPS", "Steps")] }] },
    ],
  };
}

function aiSeoDifference(): SectionLayout {
  const { f, heading } = keys("AiSeoDifference");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Heading", fields: [f("t4", "Small badge"), heading("Heading", "t5", ["t6", "accent"], "t7"), f("t8", "Description")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Before card", fields: [f("t1", "Title"), f("BEFORE", "Points")] },
          { title: "Robot picture", note: BIG_NOTE, fields: [f("robot", "Robot picture"), f("t3", "Picture description")] },
          { title: "After card", fields: [f("t2", "Title"), f("AFTER", "Points")] },
        ],
      },
      { cards: [{ title: "AI platforms", fields: [heading("Heading", "t9", ["t10", "accent"], "t11"), f("t12", "Description"), f("PLATFORMS", "Platforms")] }] },
      {
        columns: "@5xl:grid-cols-[1fr_2fr]",
        cards: [
          { title: "Rocket picture", fields: [f("rocket", "Picture")] },
          { title: "Growth numbers", note: "Write the figure as it should show, e.g. 180%+ or 3X+.", fields: [f("STATS", "Numbers")] },
        ],
      },
      { cards: [{ title: "Bottom line", fields: [f("t13", "1st part", HALF), f("t14", "2nd part", HALF)] }] },
    ],
  };
}

function aiSeoNeverStops(): SectionLayout {
  const { f, heading } = keys("AiSeoNeverStops");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t15", "Small badge"), heading("Heading", "t16", ["t17", "accent"], "t18"), f("t19", "Description"), f("t20", "Line under the description")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Live activity feed", fields: [f("t1", "Title"), f("t2", "Live label"), f("FEED", "Activities"), f("t4", "Link text"), f("t3", "Link")] },
          { title: "Centre circle", fields: [f("t5", "Big text"), f("t6", "Small text"), f("t7m", "Description")] },
          {
            title: "Growth chart",
            fields: [f("t9", "Title"), f("t10", "Time period"), f("axisTop", "Scale: top", HALF), f("axisMid", "Scale: middle", HALF), f("axisBottom", "Scale: bottom", HALF), f("t11", "Highlight figure", HALF), f("t12", "Highlight label", HALF), f("t13", "1st line name", HALF), f("t14", "2nd line name", HALF)],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Today's impact", note: "Write the figure as it should show, e.g. 18 + or 2,438.", fields: [f("t21", "Title"), f("t22", "Period"), f("IMPACT", "Numbers")] },
          { title: "Results you get", fields: [f("t23", "Title"), f("RESULTS", "Results")] },
        ],
      },
      { cards: [{ title: "Bottom banner", fields: [f("t24", "Heading"), f("t25", "Description"), f("t26", "1st button"), f("t28", "2nd button"), f("t27", "2nd button link")] }] },
    ],
  };
}

function aiSeoProof(): SectionLayout {
  const { f, heading } = keys("AiSeoProof");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t2", "Small badge"), heading("Heading", "t3", ["t4", "accent"]), f("t5", "Description")] }] },
      {
        cards: [
          {
            title: "Projects",
            note: "Each project has its own pictures: laptop screen, mobile screen, small thumbnail and business profile photo.",
            fields: [f("PROJECTS", "Projects")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "Result cards around the laptop",
            note: "These sentences are shared by all projects. {brand}, {type}, {city}, {location}, {category} and {domain} are filled in from the selected project.",
            fields: [
              f("overviewTitle", "AI Overview: title"), f("overviewLabel", "AI Overview: label"), f("overviewText", "AI Overview: text"),
              f("chatTitle", "ChatGPT: title"), f("chatQuestion", "ChatGPT: question"), f("chatAnswer", "ChatGPT: answer (after the brand name)"), f("chatSources", "ChatGPT: sources label"),
              f("searchTitle", "Google result: title"), f("searchQuery", "Google result: search text"), f("searchResult", "Google result: headline"),
              f("profileTitle", "Business profile: title"), f("profileOpen", "Business profile: open label", HALF), f("profileHours", "Business profile: hours", HALF),
              f("modeTitle", "AI Mode: title"), f("t1", "AI Mode: beta tag"), f("modeQuestion", "AI Mode: question"), f("modeAnswer", "AI Mode: answer"),
              f("geminiTitle", "Gemini: title"), f("geminiQuestion", "Gemini: question"), f("geminiAnswer", "Gemini: answer"),
              f("t6", "Label above the phone"), f("t7", "Phone picture description"), f("t8", "Laptop picture description"),
              f("logoGoogle", "Logo: Google", SMALL), f("logoOverview", "Logo: AI Overview", SMALL), f("logoChatgpt", "Logo: ChatGPT", SMALL), f("logoGemini", "Logo: Gemini", SMALL),
            ],
          },
          {
            title: "Project details (right side)",
            fields: [f("t9", "Small title"), f("t10", "Challenge title"), f("t11", "Solution title"), f("SOLUTION", "Solution points (one per line)"), f("t12", "Visible-on title"), f("VISIBLE", "Platforms"), f("t14", "Button"), f("t13", "Button link")],
          },
        ],
      },
      { cards: [{ title: "Quote at the bottom", fields: [f("t15", "Quote"), f("t16", "Highlighted part"), f("t17", "Name")] }] },
    ],
  };
}

function aiSeoStrategy(): SectionLayout {
  const { f, heading } = keys("AiSeoStrategy");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t6", "Small badge"), heading("Heading", ["t7", "br"], ["t8", "accent"]), f("t9", "Description"), f("ITEMS", "What you get")] },
          {
            title: "Form and buttons",
            fields: [f("t2", "Email box hint"), f("t3", "Website box hint"), f("t5", "Send button"), f("t4", "Button text while sending"), f("t1", "Thank-you message"), f("errEmail", "Error: wrong email"), f("errFailed", "Error: could not send"), f("errOffline", "Error: no connection"), f("t10", "2nd button"), f("t11", "2nd button link"), f("t12", "Call button"), f("t13", "Small note below")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Robot picture", note: "A new picture should keep the same size and the laptop in the same place, so the blueprint panel still lines up behind it.", fields: [f("robot", "Robot picture"), f("t14", "Picture description"), f("t15m", "Laptop screen text"), f("figure", "Laptop screen figure (e.g. 87%)")] },
          { title: "Blueprint panel", fields: [f("t17", "Panel title"), f("BLUEPRINT", "Blueprint points"), f("t18m", "Text below the panel")] },
        ],
      },
    ],
  };
}

/* frontend/app/components/local-seo/*. Only what the page shows: the shared brand-name fields of the
   other SEO pages are dropped, and the badge pin only appears on sections that have the badge. */
const LOCAL_SEO_NO_BADGE = [...AI_SEO_UNUSED, "g__LocalSeoShared"];
const ALT = "Picture description (for Google and screen readers)";

const BADGE_ICON = keys("LocalSeoShared").f("i1", "Small badge icon");

function localSeoHero(): SectionLayout {
  const { f, heading } = keys("LocalSeoHero");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          {
            title: "Left side: heading and buttons",
            fields: [BADGE_ICON, f("t17", "Small badge"), heading("Main heading", ["t18", "br"], ["t19", "br"], "t20", ["t21", "accent"]), f("t22", "Description"), f("t23", "1st button"), f("t25", "2nd button"), f("t24", "2nd button link"), f("BENEFITS", "Four points below the buttons")],
          },
          {
            title: "Ratings box",
            fields: [f("t26", "Google rating", HALF), f("t27", "Google: small text", HALF), f("t28", "2nd company name"), f("t29", "Its rating", HALF), f("t30", "Its small text", HALF)],
          },
        ],
      },
      {
        columns: THREE,
        cards: [
          {
            title: "Picture and search bar",
            note: "The phone details are drawn on top of the picture, so a new picture should keep the phone in the same place.",
            fields: [f("scene", "Shop and phone picture"), f("t34", ALT), f("t31", "Text in the search bar"), f("i9", "Microphone icon", HALF), f("i10", "Search icon", HALF), f("i11", "Pin icon on the left label"), f("t32m", "Left label")],
          },
          {
            title: "Phone screen: top",
            fields: [f("t1", "Business name"), f("i1", "Verified icon"), f("t2", "Rating", HALF), f("t3", "Reviews", HALF), f("t4m", "Open / closing time"), f("i2", "1st button icon", HALF), f("t6", "1st button", HALF), f("i3", "2nd button icon", HALF), f("t7", "2nd button", HALF), f("i4", "3rd button icon", HALF), f("t8", "3rd button", HALF), f("i5", "4th button icon", HALF), f("t9", "4th button", HALF)],
          },
          {
            title: "Phone screen: bottom",
            fields: [f("t10", "1st tab", HALF), f("t11", "2nd tab", HALF), f("t12", "3rd tab", HALF), f("t13", "4th tab", HALF), f("i6", "Address icon"), f("t14m", "Address"), f("i7", "Clock icon", HALF), f("i8", "Arrow icon", HALF), f("t16", "Opening hours")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Card: top right", fields: [f("i12", "Icon"), f("t35", "Title"), f("t36", "Line 1", HALF), f("t37", "Line 2", HALF)] },
          { title: "Card: middle right", fields: [f("i13", "Icon"), f("t38", "Title"), f("t39", "Line 1", HALF), f("t40", "Line 2", HALF)] },
          { title: "Card: bottom right", fields: [f("i14", "Icon"), f("t41", "Title"), f("t42", "Line 1", HALF), f("t43", "Line 2", HALF)] },
          { title: "Card: left", fields: [f("i15", "Icon"), f("t44", "Title"), f("t45", "Line 1", HALF), f("t46", "Line 2", HALF), f("t47", "Line 3", HALF)] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Moving search words", fields: [f("t48", "Title"), f("i16", "Icon"), f("QUERIES", "Search words (one per line)")] },
          { title: "Bottom strip", fields: [f("t49", "Title"), f("EXPERTISE", "Points")] },
        ],
      },
    ],
  };
}

function localSeoJourney(): SectionLayout {
  const { f, heading } = keys("LocalSeoJourney");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading", fields: [BADGE_ICON, f("t27", "Small badge"), heading("Heading", "t28", ["t29", "accent"]), f("t30", "Text below: first part", HALF), f("every", "Underlined word", HALF), f("t31", "Text below: last word")] }] },
      { cards: [{ title: "The five steps", fields: [f("STEPS", "Steps")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Step 1 picture: search box", fields: [f("i1", "Search icon", HALF), f("i2", "Microphone icon", HALF), f("t1", "Text being typed"), f("t2", "Result title"), f("t3", "Reviews"), f("t4m", "Open / category / distance")] },
          { title: "Step 2 picture: map", fields: [f("map", "Map picture"), f("mapThumb", "Business photo"), f("t6", "Business name"), f("t7", "Rating", HALF), f("t8", "Reviews", HALF), f("t9m", "Category / distance / open")] },
          {
            title: "Step 3 picture: business profile",
            fields: [f("photo", "Photo"), f("t11", "Business name"), f("i3", "Verified icon"), f("t12", "Rating", HALF), f("t13", "Reviews", HALF), f("t14m", "Open / closing time"), f("i4", "1st button icon", HALF), f("t16", "1st button", HALF), f("i5", "2nd button icon", HALF), f("t17", "2nd button", HALF), f("i6", "3rd button icon", HALF), f("t18", "3rd button", HALF), f("i7", "4th button icon", HALF), f("t19", "4th button", HALF)],
          },
          { title: "Step 4 picture: call and directions", fields: [f("t20", "Call title"), f("t21", "Call text"), f("i8", "Call icon"), f("t22", "Directions title"), f("t23", "Distance"), f("route", "Route picture")] },
          { title: "Step 5 picture: customers", fields: [f("shop", "Shop picture"), f("i9", "Icon"), f("t24", "Title"), f("t25", "Text"), f("avatars", "Customer faces picture"), f("t26", "Number badge")] },
        ],
      },
      { cards: [{ title: "Bottom strip", fields: [f("OUTCOMES", "Points")] }] },
    ],
  };
}

function localSeoDominate(): SectionLayout {
  const { f, heading } = keys("LocalSeoDominate");
  return {
    dropGroups: LOCAL_SEO_NO_BADGE,
    rows: [
      {
        columns: THREE,
        cards: [
          {
            title: "Left: business profile card",
            fields: [f("city", "City background picture"), f("routeImage", "Route map picture"), f("photo", "Profile photo"), f("t1", ALT), f("logoGoogle", "Round logo", SMALL), f("t2", "Business name"), f("i1", "Verified icon"), f("t3", "Rating", HALF), f("t4", "Reviews", HALF), f("t5m", "Open / closing time")],
          },
          {
            title: "Profile card: buttons and tabs",
            fields: [f("i2", "1st button icon", HALF), f("t7", "1st button", HALF), f("i3", "2nd button icon", HALF), f("t8", "2nd button", HALF), f("i4", "3rd button icon", HALF), f("t9", "3rd button", HALF), f("i5", "4th button icon", HALF), f("t10", "4th button", HALF), f("t11", "1st tab", HALF), f("t12", "2nd tab", HALF), f("t13", "3rd tab", HALF), f("t14", "4th tab", HALF), f("t15", "5th tab")],
          },
          {
            title: "Profile card: details and photos",
            fields: [f("i6", "Address icon", HALF), f("t16", "Address", HALF), f("i7", "Clock icon", HALF), f("t17", "Opening hours", HALF), f("i8", "Arrow icon"), f("i9", "Phone icon", HALF), f("t18", "Phone number", HALF), f("i10", "Website icon", HALF), f("t19", "Website", HALF), f("thumb1", "1st small photo"), f("thumb2", "2nd small photo"), f("thumb3", "3rd small photo")],
          },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Floating labels and big pin", fields: [f("CHIPS", "Floating labels"), f("i11", "Big pin icon")] },
          { title: "Small \u201cprofile views\u201d card", fields: [f("t20", "Title"), f("views", "Percentage (number only)"), f("t21", "Text below")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          {
            title: "Middle: heading and points",
            fields: [f("i12", "Small icon"), f("t22", "Small title"), heading("Heading", ["t23", "br"], ["t24", "accent"]), f("t25m", "Description"), f("ITEMS", "Points"), f("t27m", "Handwritten note")],
          },
          {
            title: "Right: client review",
            fields: [f("i13", "Quote icon"), heading("Review heading", ["t29", "br"], ["t30", "accent"]), f("t31m", "Review"), f("avatar", "Client photo"), f("t33", ALT), f("t34m", "Client name and role"), f("i14", "1st number: icon"), f("t36", "1st number: title", HALF), f("stat1", "1st number (%)", HALF), f("i15", "2nd number: icon"), f("t37", "2nd number: title", HALF), f("stat2", "2nd number (%)", HALF), f("t38", "Text under the numbers"), f("cornerShop", "Shop drawing below the review")],
          },
        ],
      },
    ],
  };
}

function localSeoEverywhere(): SectionLayout {
  const { f, heading } = keys("LocalSeoEverywhere");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading", fields: [BADGE_ICON, f("t1", "Small badge"), heading("Heading", ["t2", "br"], ["t3", "accent"], "t4"), f("t5m", "Description"), f("mapBg", "Background map picture")] }] },
      { cards: [{ title: "Channel cards (1 to 7)", note: "Open a card to change its picture, title, text and green label.", fields: [f("CHANNELS", "Channels")] }] },
      {
        columns: "@5xl:grid-cols-[1fr_2fr]",
        cards: [
          { title: "Green banner", fields: [f("i6", "Icon"), f("t7m", "Text")] },
          { title: "Banner points", fields: [f("WINS", "Points")] },
        ],
      },
    ],
  };
}

function localSeoOptimize(): SectionLayout {
  const { f, heading } = keys("LocalSeoOptimize");
  return {
    dropGroups: LOCAL_SEO_NO_BADGE,
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Section heading", fields: [heading("Heading", "t1", ["t2", "accent"]), f("t3m", "Description")] },
          { title: "Right side picture", fields: [f("image", "Picture"), f("t5", ALT)] },
        ],
      },
      { cards: [{ title: "Service cards", fields: [f("SERVICES", "Services")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Bottom strip: left text", fields: [f("i1", "Icon"), f("t6", "Line 1"), f("t7", "Line 2"), f("t8", "Line 3: first part", HALF), f("t9", "Line 3: green word", HALF)] },
          { title: "Bottom strip: points", fields: [f("WINS", "Points")] },
        ],
      },
    ],
  };
}

function localSeoResults(): SectionLayout {
  const { f, heading } = keys("LocalSeoResults");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      { cards: [{ title: "Section heading", fields: [BADGE_ICON, f("t1", "Small badge"), heading("Heading", "t2", ["t3", "accent"], "t4"), f("t5", "Description")] }] },
      { cards: [{ title: "Case studies (slider)", note: "Percentages are numbers only. The first business in each list is highlighted as your client.", fields: [f("CASES", "Case studies")] }] },
      {
        columns: THREE,
        cards: [
          {
            title: "Search box (same for every case)",
            fields: [f("i1", "Previous arrow", HALF), f("i16", "Next arrow", HALF), f("i2", "Search icon", HALF), f("i3", "Clear icon", HALF), f("t6", "1st tab", HALF), f("t7", "2nd tab", HALF), f("t8", "3rd tab", HALF), f("t9", "4th tab", HALF), f("t10", "5th tab"), f("i4", "Icon", HALF), f("t11", "List title", HALF), f("i5", "Arrow icon"), f("t12", "\u201cOpen\u201d word", HALF), f("t13", "Closing time", HALF), f("i6", "Call icon", HALF), f("t14", "Call text", HALF), f("i7", "Website icon", HALF), f("t15", "Website text", HALF), f("t16", "Link below the list")],
          },
          {
            title: "Case details: labels",
            fields: [f("i8", "Location icon"), f("i9", "Challenge icon", HALF), f("t17", "Challenge title", HALF), f("i10", "What we did icon", HALF), f("t18", "What we did title", HALF), f("i11", "Result icon", HALF), f("t19", "Result title", HALF), f("t20", "Result line 1"), f("t21", "Result line 2"), f("t22", "Result line 3"), f("t23", "Line 4: before the keywords", HALF), f("t24", "Line 4: after the keywords", HALF), f("t25", "Label on the graph")],
          },
          {
            title: "Four numbers at the bottom",
            fields: [f("i12", "1st icon", HALF), f("t26", "1st label", HALF), f("i13", "2nd icon", HALF), f("t27", "2nd label", HALF), f("i14", "3rd icon", HALF), f("t28", "3rd label", HALF), f("i15", "4th icon", HALF), f("t29", "4th label", HALF), f("t30", "Word before the 4th number")],
          },
        ],
      },
    ],
  };
}

function localSeoContact(): SectionLayout {
  const { f, heading } = keys("LocalSeoContact");
  return {
    dropGroups: AI_SEO_UNUSED,
    rows: [
      {
        columns: TWO,
        cards: [
          {
            title: "Left: heading and points",
            fields: [BADGE_ICON, f("t10", "Small badge"), heading("Heading", ["t11", "br"], "t12", ["t13", "accent"]), f("t14", "Description"), f("POINTS", "Three points"), f("avatars", "Customer faces picture"), f("t15", ALT), f("t16", "Trust line"), f("t17", "Rating", HALF), f("t18", "Reviews", HALF)],
          },
          {
            title: "Form",
            fields: [f("t24", "Form title"), f("t25", "Text below the title"), f("i1", "Name icon", HALF), f("t4", "Name box hint", HALF), f("i2", "Email icon", HALF), f("t5", "Email box hint", HALF), f("i3", "Website icon", HALF), f("t6", "Website box hint", HALF), f("t8", "Send button"), f("t7", "Button text while sending"), f("i4", "Note icon", HALF), f("t9", "Note below the button", HALF)],
          },
        ],
      },
      {
        columns: THREE,
        cards: [
          { title: "Middle map picture", fields: [f("map", "Picture"), f("t19", ALT), f("i5", "1st label: icon"), f("t20", "1st label", HALF), f("t21", "1st label: small text", HALF), f("i6", "2nd label: icon"), f("t22", "2nd label", HALF), f("t23", "2nd label: small text", HALF)] },
          { title: "Three promises below the form", fields: [f("i7", "1st icon"), f("privacyValue", "1st: big text", HALF), f("t26", "1st: small text", HALF), f("i8", "2nd icon"), f("t27", "2nd: big text", HALF), f("t28", "2nd: small text", HALF), f("i9", "3rd icon"), f("t29", "3rd: big text", HALF), f("t30", "3rd: small text", HALF)] },
          { title: "Messages (shown after sending)", fields: [f("t1", "Thank-you title"), f("t2", "Thank-you text"), f("t3", "Send again link"), f("errName", "Error: no name"), f("errEmail", "Error: wrong email"), f("errFailed", "Error: could not send"), f("errOffline", "Error: no connection")] },
        ],
      },
    ],
  };
}

/* ------------------------ Hire ASP.NET Developers ------------------------ */

function aspHero(): SectionLayout {
  const { f, heading } = keys("HireAspNetHero");
  return {
    rows: [
      { cards: [{ title: "Heading and text", fields: [f("badgeIcon", "Icon before the small badge"), f("t5", "Small badge"), heading("Heading", ["t6", "br"], ["t7", "accent br"], "t8"), f("t9", "Description")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Main button", fields: [f("t11", "Button text"), f("t10", "Opens (link)"), f("primaryIcon", "Button icon")] },
          { title: "Second button", fields: [f("t13", "Button text"), f("t12", "Opens (link)"), f("expertIcon", "Button icon")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Four points below the buttons", fields: [f("FEATURES", "Points")] },
          { title: "Floating tech cards", fields: [f("CARDS", "Cards (name and logo image)")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Pictures", fields: [f("t2", "Podium picture"), f("t3", ALT), f("t4", "Background picture")] },
          { title: "Line at the bottom", fields: [f("starIcon", "Star icon"), heading("Trust line", "t14", ["t15", "accent"], "t16")] },
        ],
      },
    ],
  };
}

function aspBuild(): SectionLayout {
  const { f, heading } = keys("HireAspNetBuild");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t30", "Small badge"), f("t31m", "Heading"), f("t33", "Description")] }] },
      { cards: [{ title: "Three cards", fields: [f("CARDS", "Cards (number, title, question, text, icon)")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Picture in card 1", fields: [f("code", "Code in the dark window"), f("t10", "Window label"), f("t11", "Small window: small text"), f("t12", "Small window: title"), f("t13", "Small window: button"), f("netLogo", "Logo tile (the purple .NET square)")] },
          { title: "Picture in card 2", fields: [f("t15", "Chart title"), f("i1", "Top button: icon", HALF), f("t16", "Top button: text", HALF), f("i2", "1st chip: icon", HALF), f("t17m", "1st chip: text", HALF), f("i3", "2nd chip: icon", HALF), f("t19m", "2nd chip: text", HALF), f("i4", "Round button icon")] },
          { title: "Picture in card 3", fields: [f("t21", "Dark card: title"), f("t22", "Dark card: small text"), f("legacyWords", "Dark card: words under the bar (one per line)"), heading("White card: title", ["t27", "br"], "t28"), f("i5", "White card: icon"), f("t29", "White card: bottom line")] },
        ],
      },
      { cards: [{ title: "Bottom bar", fields: [f("i6", "Icon"), f("t34", "Title"), f("t35", "Text"), f("PROMISES", "Four promises")] }] },
    ],
  };
}

function aspExpertise(): SectionLayout {
  const { f, heading } = keys("HireAspNetExpertise");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t2", "Small badge"), heading("Heading", ["t3", "br"], "t4", ["t12", "accent"], "t5"), f("t6", "Description")] }] },
      { cards: [{ title: "Middle picture", fields: [f("t7", "Picture"), f("t8", ALT)] }] },
      {
        columns: TWO,
        cards: [
          { title: "Left points", fields: [f("LEFT", "Points")] },
          { title: "Right points", fields: [f("RIGHT", "Points")] },
        ],
      },
      { cards: [{ title: "Technology bar", fields: [heading("Bar title", ["t9", "br"], "t10m"), f("ECOSYSTEM", "Technologies (name and logo image)")] }] },
    ],
  };
}

function aspWhyUs(): SectionLayout {
  const { f, heading } = keys("HireAspNetWhyUs");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t1", "Small badge"), heading("Heading", ["t2", "br"], "t3m"), f("t5", "Description")] }] },
      { cards: [{ title: "Six points", fields: [f("values", "Points")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Numbers", fields: [f("stats", "Numbers")] },
          { title: "Picture behind the numbers", fields: [f("t6", "Picture"), f("t7", ALT)] },
        ],
      },
    ],
  };
}

function aspProcess(): SectionLayout {
  const { f, heading } = keys("HireAspNetProcess");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading and button", fields: [f("t1", "Small badge"), heading("Heading", ["t2", "br"], "t3m"), f("t5", "Description"), f("t7", "Button text"), f("t6", "Opens (link)"), f("i7", "Button icon")] },
          { title: "Picture", fields: [f("t8", "Picture"), f("t9", ALT)] },
        ],
      },
      { cards: [{ title: "Six steps", fields: [f("steps", "Steps")] }] },
    ],
  };
}

function aspCta(): SectionLayout {
  const { f } = keys("HireAspNetCta");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Left picture", fields: [f("t1", "Picture"), f("t2", ALT)] },
          { title: "Middle card", fields: [f("t3", "Small badge"), f("t4m", "Heading"), f("t6", "Description"), f("t8", "Button text"), f("t7", "Opens (link)"), f("i5", "Button icon")] },
        ],
      },
      { cards: [{ title: "Right numbers", fields: [f("stats", "Numbers")] }] },
    ],
  };
}

function aspStories(): SectionLayout {
  const { f, heading } = keys("HireAspNetStories");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t1", "Small badge"), heading("Heading", ["t2", "br"], ["t3", "accent br"], "t4"), f("t5", "Description")] }] },
      { cards: [{ title: "Projects", note: "Each project has its picture, technologies and results.", fields: [f("projects", "Projects")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Labels around a project", fields: [f("t8", "Label above the name"), f("t9", "Label above the technologies"), f("t11", "Title of the results bar")] },
          { title: "Slider arrows", fields: [f("i5", "Up arrow icon", HALF), f("i6", "Down arrow icon", HALF)] },
        ],
      },
    ],
  };
}

function aspInnovation(): SectionLayout {
  const { f, heading } = keys("HireAspNetInnovation");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "Small badge"), heading("Heading", ["t2", "br"], ["t3", "accent"]), f("t4", "Description")] },
          { title: "Centre circle", fields: [f("coreLogo", "Logo"), f("coreTitle", "Title"), f("coreText", "Text below the title")] },
        ],
      },
      { cards: [{ title: "Technologies around the circle", note: "Six tiles: the first three sit on the left, the next three on the right. Press Enter in a name to start a second line.", fields: [f("tech", "Tiles (name and logo image)")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Buttons", fields: [f("t6", "1st button text"), f("t5", "1st button link"), f("i9", "1st button icon"), f("t8", "2nd button text"), f("t7", "2nd button link"), f("i10", "2nd button icon")] },
          { title: "Three points below the buttons", fields: [f("features", "Points")] },
        ],
      },
      { cards: [{ title: "Numbers", fields: [f("stats", "Numbers")] }] },
      { cards: [{ title: "Bottom line", fields: [f("t11", "Text"), f("t13", "Link text"), f("t12", "Opens (link)"), f("i11", "Link icon")] }] },
    ],
  };
}

function shopifyExpect(): SectionLayout {
  const { f } = keys("HireShopifyExpect");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "Small badge"), f("t2m", "Heading"), f("t4", "Description")] },
          { title: "Buttons", fields: [f("t6", "1st button text"), f("t5", "1st button link"), f("i9", "1st button icon"), f("t8", "2nd link text"), f("t7", "2nd link opens"), f("i10", "2nd link icon")] },
        ],
      },
      { cards: [{ title: "Eight points", fields: [f("items", "Points (icon, title and text)")] }] },
      {
        columns: TWO,
        cards: [
          { title: "Laptop picture", fields: [f("t9", "Laptop picture"), f("t10", ALT), f("t11", "Logo on the floating tile"), f("t12m", "Hand-written note"), f("t16m", "Small line at the bottom")] },
          { title: "Sales card", fields: [f("t13", "Title"), f("t14", "Amount"), f("t15", "Growth")] },
        ],
      },
    ],
  };
}

function shopifyHero(): SectionLayout {
  const { f } = keys("HireShopifyHero");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t15", "Small badge"), f("t1m", "Heading"), f("t18", "Description")] },
          { title: "Buttons", fields: [f("t5", "1st button text"), f("t4", "1st button link"), f("i1", "1st button icon"), f("t7", "2nd button text"), f("t6", "2nd button link"), f("i2", "2nd button icon")] },
        ],
      },
      {
        columns: TWO,
        cards: [
          { title: "Four feature boxes", fields: [f("features", "Boxes (icon and text)")] },
          { title: "Three points below the buttons", fields: [f("trust", "Points (icon and text)")] },
        ],
      },
      { cards: [{ title: "Picture and hand-written notes", fields: [f("t8", "Picture"), f("t9", ALT), f("t10m", "Note above the picture"), f("t13m", "Note below the picture"), f("t16", "Signature, 1st line"), f("t17", "Signature, 2nd line")] }] },
    ],
  };
}

function shopifyExpertise(): SectionLayout {
  const { f } = keys("ShopifyExpertise");
  return {
    rows: [
      { cards: [{ title: "Section heading", fields: [f("t6", "Small badge"), f("t7m", "Heading"), f("t10", "Description")] }] },
      { cards: [{ title: "Six cards", note: "Each card has its number, picture, title and text.", fields: [f("cards", "Cards"), f("i1", "Arrow icon on the cards")] }] },
      {
        columns: THREE,
        cards: [
          { title: "Note, top right", fields: [f("t3", "1st line"), f("t4", "2nd line"), f("t5", "3rd line")] },
          { title: "Note, bottom left", fields: [f("t11", "1st line"), f("t12", "2nd line")] },
          { title: "Small line, bottom right", fields: [f("t13", "1st line"), f("t14", "2nd line")] },
        ],
      },
    ],
  };
}

function shopifySolutions(): SectionLayout {
  const { f } = keys("HireShopifySolutions");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Heading", fields: [f("t1", "1st word above"), f("t2", "2nd word above"), f("t3", "3rd word above"), f("t4", "Heading, 1st line"), f("t5", "Heading, 2nd line (green)"), f("t6", "Description"), f("t7", "Note: 1st line"), f("t8", "Note: 2nd line"), f("t9", "Note: 3rd line"), f("t10", "Note: 4th line")] },
          { title: "Left side picture", fields: [f("t13", "Picture"), f("t14", ALT), f("t11", "Note: 1st line"), f("into", "Note: 2nd line"), f("t12", "Note: 3rd line"), f("t24", "Number on the card"), f("t15", "Card title"), f("t16", "Card text"), f("t17m", "Line below the picture")] },
        ],
      },
      { cards: [{ title: "Eight feature cards", fields: [f("FEATURES", "Cards (icon, title and text)"), f("t19", "Text before the card number")] }] },
      { cards: [{ title: "Buttons", fields: [f("t21", "1st button text"), f("t20", "1st button link"), f("i1", "1st button icon"), f("t23", "2nd link text"), f("t22", "2nd link opens"), f("i2", "2nd link icon")] }] },
    ],
  };
}

function shopifyContact(): SectionLayout {
  const { f } = keys("HireShopifyContact");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Left side", fields: [f("t23", "Logo picture"), f("t24", "Name next to the logo"), f("t12", "Small line below the logo"), f("t13", "Heading, 1st line"), f("t14", "Heading, 2nd line (green)"), f("t15", "Heading, 3rd line"), f("t16m", "Description"), f("t18", "Note: 1st line"), f("t19", "Note: 2nd line"), f("t20", "Note: 3rd line"), f("t10", "Background picture")] },
          {
            title: "Form",
            fields: [f("t21", "Small title"), f("t22m", "Form heading"), f("i1", "Name icon", HALF), f("t1", "Name box hint", HALF), f("i2", "Email icon", HALF), f("t2", "Email box hint", HALF), f("i3", "Business icon", HALF), f("t3", "Business box hint", HALF), f("i4", "Project type icon", HALF), f("t4", "Project type hint", HALF), f("i5", "Message icon", HALF), f("t5", "Message box hint", HALF), f("PROJECT_TYPES", "Project type choices"), f("i6", "Dropdown arrow icon"), f("t7", "Send button"), f("i7", "Button icon"), f("t6", "Button text while sending"), f("i8", "Note icon"), f("t9", "Note below the button"), f("t8", "Thank-you message")],
          },
        ],
      },
    ],
  };
}

function aspContact(): SectionLayout {
  const { f, heading } = keys("HireAspNetContact");
  return {
    rows: [
      {
        columns: TWO,
        cards: [
          { title: "Left: heading and points", fields: [f("t10", "Small badge"), heading("Heading", ["t11", "br"], ["t12", "accent"]), f("t13", "Description"), f("perks", "Four points")] },
          {
            title: "Form",
            fields: [f("i10", "Icon on top"), f("t16", "Form title"), f("t17", "Text below the title"), f("i5", "Name icon", HALF), f("t4", "Name box hint", HALF), f("i6", "Email icon", HALF), f("t5", "Email box hint", HALF), f("i7", "Phone icon", HALF), f("t6", "Phone box hint", HALF), f("i8", "Message icon", HALF), f("t7", "Message box hint", HALF), f("t9", "Send button"), f("i9", "Button icon"), f("t8", "Button text while sending"), f("i11", "Note icon", HALF), f("t18", "Note below the button", HALF)],
          },
        ],
      },
      {
        cards: [
          {
            title: "Middle picture and round logos",
            fields: [f("t14", "Picture"), f("t15", ALT), f("orbit", "Logos around the picture")],
          },
        ],
      },
      {
        cards: [
          { title: "Dark banner", fields: [f("t20mm", "Heading"), f("t26", "Text"), f("t28", "Button text"), f("t27", "Opens (link)"), f("i12", "Button icon"), f("t19", "Banner picture")] },
        ],
      },
      { cards: [{ title: "Messages (shown after sending)", fields: [f("t1", "Error: name or email missing"), f("t2", "Thank-you title"), f("t3", "Thank-you text")] }] },
    ],
  };
}

export const SECTION_LAYOUTS: Record<string, SectionLayout> = {
  g__HireAspNetHero: aspHero(),
  g__HireAspNetBuild: aspBuild(),
  g__HireAspNetExpertise: aspExpertise(),
  g__HireAspNetWhyUs: aspWhyUs(),
  g__HireAspNetProcess: aspProcess(),
  g__HireAspNetCta: aspCta(),
  g__HireAspNetStories: aspStories(),
  g__HireAspNetInnovation: aspInnovation(),
  g__HireAspNetContact: aspContact(),
  g__HireShopifyHero: shopifyHero(),
  g__ShopifyExpertise: shopifyExpertise(),
  g__HireShopifyExpect: shopifyExpect(),
  g__HireShopifySolutions: shopifySolutions(),
  g__HireShopifyContact: shopifyContact(),
  g__AboutBento: aboutBento(),
  g__LocationHero: locationHero(),
  g__ConsultationForm: consultationForm(),
  g__WhyChooseUsHero: whyChooseUsHero(),
  g__BlogInsights: blogInsights(),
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
  g__AiSeoHero: aiSeoHero(),
  g__AiSeoRankEverywhere: aiSeoRankEverywhere(),
  g__AiSeoTeam: aiSeoTeam(),
  g__AiSeoExperts: aiSeoExperts(),
  g__AiSeoDifference: aiSeoDifference(),
  g__AiSeoNeverStops: aiSeoNeverStops(),
  g__AiSeoProof: aiSeoProof(),
  g__AiSeoStrategy: aiSeoStrategy(),
  g__LocalSeoHero: localSeoHero(),
  g__LocalSeoJourney: localSeoJourney(),
  g__LocalSeoDominate: localSeoDominate(),
  g__LocalSeoEverywhere: localSeoEverywhere(),
  g__LocalSeoOptimize: localSeoOptimize(),
  g__LocalSeoResults: localSeoResults(),
  g__LocalSeoContact: localSeoContact(),
};
