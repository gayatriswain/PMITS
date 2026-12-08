import type { Metadata } from "next";
import ContactHero from "../components/contact/ContactHero";
import ContactReachSection from "../components/contact/ContactReachSection";
import ContactMapSection from "../components/contact/ContactMapSection";
import ContactLaunchCta from "../components/contact/ContactLaunchCta";
import { getSettings } from "../../lib/cms";
import { cmsMetadata } from "../../lib/seo";
import CmsSections from "../../components/cms/CmsSections";
import JsonLd from "../../components/cms/JsonLd";

const staticMetadata: Metadata = {
  title: "Contact Us | ProManage",
  description: "Get in touch with ProManage IT Solution for websites, apps, SEO and digital marketing.",
};

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/contact", staticMetadata);
}

export default async function ContactPage() {
  const s = await getSettings();
  const details = { phone: s?.contactPhone, email: s?.contactEmail, address: s?.address, hours: s?.workingHours };
  return (
    <main className="bg-white">
      <JsonLd path="/contact" />
      <CmsSections
        path="/contact"
        sections={[
          ["hero", <ContactHero key="hero" details={details} />],
          [
            "reach-us",
            <ContactReachSection key="reach-us" email={s?.contactEmail} />,
          ],
          ["office-map", <ContactMapSection key="office-map" />],
          [
            "launch-cta",
            <ContactLaunchCta key="launch-cta" email={s?.contactEmail} />,
          ],
        ]}
      />
    </main>
  );
}
