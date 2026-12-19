import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import Reveal from "@/components/Reveal";
import { images, site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  const cards = [
    { label: "Enquiries", value: site.email, href: `mailto:${site.email}` },
    ...site.phones.map((p, i) => ({ label: `Phone ${i + 1}`, value: p, href: `tel:${p.replace(/\s/g, "")}` })),
    { label: "Website", value: `www.${site.domain}`, href: site.url },
  ];

  return (
    <>
      <PageBanner
        title="Get in Touch"
        subtitle="Investors, landowners, developers and corporates — let's start a conversation."
        image={images.contact}
        crumb="Contact Us"
      />
      <section className="section">
        <div className="container-x grid gap-16 lg:grid-cols-[1fr_1.5fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Contact</p>
            <h2 className="mt-5 text-4xl leading-tight text-navy md:text-5xl">
              We&apos;d like to <span className="italic text-accent">hear from you</span>.
            </h2>
            <ul className="mt-12 border-t border-navy/10">
              {cards.map((c) => (
                <li key={c.label} className="border-b border-navy/10 py-6">
                  <span className="block text-[0.68rem] font-semibold tracking-[0.25em] text-accent uppercase">{c.label}</span>
                  <a href={c.href} className="link-luxe mt-2 inline-block font-display text-2xl text-navy">
                    {c.value}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={150} id="site-visit" className="scroll-mt-28 rounded-2xl bg-ivory p-8 md:p-12">
            <h2 className="text-3xl text-navy md:text-4xl">Enquire / Book a Site Visit</h2>
            <p className="mb-10 mt-3 text-muted">Share a few details and our team will reach out.</p>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
