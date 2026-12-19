import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import ContactForm from "@/components/ContactForm";
import { images, site } from "@/data/site";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  const cards = [
    { label: "Enquiries", value: site.email, href: `mailto:${site.email}` },
    { label: "Website", value: `www.${site.domain}`, href: site.url },
    ...site.phones.map((p, i) => ({ label: `Phone ${i + 1}`, value: p, href: `tel:${p.replace(/\s/g, "")}` })),
  ];

  return (
    <>
      <PageBanner title="Get in Touch" subtitle="We'd love to hear about your space requirement" image={images.contact} crumb="Contact Us" />
      <section className="section">
        <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <h2 className="text-3xl font-bold">Contact Information</h2>
            <span className="mt-4 inline-block h-1 w-16 rounded-full bg-brand" />
            <ul className="mt-8 space-y-4">
              {cards.map((c) => (
                <li key={c.label} className="rounded-xl border border-gray-200 p-5">
                  <span className="block text-xs font-semibold tracking-wider text-muted uppercase">{c.label}</span>
                  {"href" in c && c.href ? (
                    <a href={c.href} className="mt-1 block font-medium text-brand hover:underline">{c.value}</a>
                  ) : (
                    <span className="mt-1 block font-medium">{c.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
          <div id="site-visit" className="scroll-mt-32 rounded-2xl bg-brand-light p-8 md:p-10">
            <h2 className="text-2xl font-bold">Enquire / Book a Site Visit</h2>
            <p className="mb-8 mt-2 text-sm text-muted">Share a few details and our team will reach out.</p>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
