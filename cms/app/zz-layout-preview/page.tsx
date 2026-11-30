"use client";
import { useState } from "react";
import { FieldGroup, type FieldDef } from "@/components/admin/fields";
import content from "@/lib/sections/content.generated.json";

const NAMES = ["AboutBento", "LocationHero", "LocationServices", "IndustriesWeEmpower", "RecentSuccessStories", "WebsiteDevHero", "WebsiteDevHeroVisual", "WebsiteDevTransformations", "WebsiteDevApproach", "WebsiteDevGrowthJourney", "WebsiteDevGrowthPlan", "WebsiteDevStrategyCta", "CustomCrmHero"];
type Def = { fields: FieldDef[]; defaults: Record<string, unknown> };

function One({ name }: { name: string }) {
  const def = (content as unknown as Record<string, Def>)[name];
  const [v, setV] = useState<Record<string, unknown>>(def.defaults);
  return (
    <div id={name} className="mb-10">
      <h2 className="mb-3 text-lg font-bold">{name}</h2>
      <FieldGroup fields={def.fields} values={v} defaults={def.defaults} onChange={setV} />
    </div>
  );
}

export default function Preview() {
  return (
    <div style={{ marginLeft: 300 }} className="bg-[#fbfcfd] p-[70px]">
      {NAMES.map((n) => <One key={n} name={n} />)}
    </div>
  );
}
