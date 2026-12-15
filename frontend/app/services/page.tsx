import type { Metadata } from "next";
import Container from "../components/shared/Container";
import TrustedBar from "../components/shared/TrustedBar";
import { cmsMetadata } from "../../lib/seo";
import { CmsSlot } from "../../components/cms/CmsSections";
import JsonLd from "../../components/cms/JsonLd";
import OurServicesHero from "../components/our-services/OurServicesHero";
import CoreExpertise from "../components/home/CoreExpertise";
import OurServicesList from "../components/our-services/OurServicesList";
import OurWork from "../components/home/OurWorkSection";
import WhyChooseUs from "../components/shared/WhyChooseUs";
import FAQSection from "../components/shared/FAQSection";
import { getNavigation } from "../../lib/cms";
import type { CmsNavItem } from "../components/layout/ServicesMegaMenu";

const staticMetadata: Metadata = {
  title: "Our Services | ProManage IT Solution",
  description: "End-to-end digital solutions: web and app development, UI/UX design, digital marketing, eCommerce, AI and automation, and CRM solutions.",
};

export async function generateMetadata(): Promise<Metadata> {
  return cmsMetadata("/services", staticMetadata);
}

export default async function OurServicesPage() {
  // the same main services and services as the header's Services mega menu
  const servicesNav = await getNavigation("services");
  return (
    <div className="bg-white">
      <JsonLd path="/services" />
      <CmsSlot path="/services" k="hero"><OurServicesHero /></CmsSlot>

      <section className="bg-white pb-12 lg:pb-16">
        <Container>
          <CmsSlot path="/services" k="trusted-bar"><TrustedBar /></CmsSlot>
        </Container>
      </section>
      <CmsSlot path="/services" k="core-expertise"><CoreExpertise /></CmsSlot>
      <CmsSlot path="/services" k="services-list"><OurServicesList navItems={(servicesNav?.items as CmsNavItem[] | undefined) ?? null} /></CmsSlot>
      <CmsSlot path="/services" k="our-work"><OurWork /></CmsSlot>
      <CmsSlot path="/services" k="why-choose-us"><WhyChooseUs /></CmsSlot>
      <CmsSlot path="/services" k="faq-section"><FAQSection /></CmsSlot>
    </div>
  );
}
