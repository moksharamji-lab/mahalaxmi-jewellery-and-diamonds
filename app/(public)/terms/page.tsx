import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";

import LegalContactDetails from "@/components/public/LegalContactDetails";
import { getStores } from "@/services/store.service";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Terms of Service | Mahalaxmi Jewellers and Diamonds",
  description:
    "Read the website terms for Mahalaxmi Jewellers and Diamonds, including product information, enquiries, prices and image representation.",
};

type TermsSectionProps = {
  number: string;
  title: string;
  children: ReactNode;
};

function TermsSection({
  number,
  title,
  children,
}: TermsSectionProps) {
  return (
    <section className="border-t border-[#e5ded2] py-8 sm:py-10">
      <div className="flex gap-4 sm:gap-6">
        <span className="pt-1 text-[10px] font-semibold tracking-[0.18em] text-[#b08d57] sm:text-xs">
          {number}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="font-display text-2xl font-normal leading-tight text-[#1c1a17] sm:text-3xl">
            {title}
          </h2>

          <div className="mt-4 space-y-4 text-sm leading-7 text-[#625b53] sm:text-base sm:leading-8">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

export default async function TermsPage() {
  const stores = await getStores();

  return (
    <main className="min-h-screen bg-[#f8f5ef] text-[#1c1a17]">
      <section className="border-b border-[#e5ded2] bg-[#f1ece3]">
        <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 sm:py-20 lg:px-10">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#b08d57] sm:text-xs sm:tracking-[0.4em]">
            Mahalaxmi Jewellers and Diamonds
          </p>

          <h1 className="mt-4 font-display text-4xl font-normal leading-[1.05] tracking-[-0.03em] text-[#1c1a17] sm:text-5xl lg:text-6xl">
            Terms of Service
          </h1>

          <div className="mt-6 h-px w-16 bg-[#b08d57]" />

          <p className="mt-6 max-w-3xl text-sm leading-7 text-[#625b53] sm:text-base sm:leading-8">
            These terms explain the permitted use of this website and the
            status of its product, price, image, and enquiry information.
          </p>

          <p className="mt-5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#817668]">
            Last updated: 28 November 2026
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14 lg:px-10">
        <TermsSection number="01" title="Using this website">
          <p>
            You may use this website for lawful, personal purposes, such as
            viewing jewellery collections, saving wishlist items, and
            contacting our stores. You must not interfere with the website,
            attempt to access restricted systems, or use its content in a
            misleading or unlawful way.
          </p>
        </TermsSection>

        <TermsSection number="02" title="Jewellery product information">
          <p>
            Product, collection, material, and design information on this
            website is provided for general reference. Availability,
            specifications, and collection selections may change. Please
            contact a store for current information about a specific item.
          </p>
        </TermsSection>

        <TermsSection number="03" title="Pricing and rates">
          <p>
            Prices, rates, and product information shown on the website may
            change without notice. They are not a binding offer to sell and
            should be confirmed directly with a store before making a
            purchase decision.
          </p>
        </TermsSection>

        <TermsSection number="04" title="Images and representation">
          <p>
            Jewellery images and videos are intended to help you explore our
            collections. Colour, finish, scale, stone appearance, and other
            visual details can vary depending on your screen, lighting, and
            the individual piece. Please review an item directly with a
            store for the most accurate representation.
          </p>
        </TermsSection>

        <TermsSection number="05" title="Enquiries and communications">
          <p>
            An enquiry, contact form submission, wishlist item, or WhatsApp
            message does not reserve an item, confirm availability, create a
            purchase contract, or guarantee a quoted price. A purchase or
            other transaction is completed only after confirmation directly
            with the relevant store.
          </p>
        </TermsSection>

        <TermsSection number="06" title="Third-party links">
          <p>
            This website may link to third-party services, including maps,
            messaging platforms, social media, reviews, and Google-hosted
            media. Those services are provided by independent parties, and
            their own terms and policies apply when you use them.
          </p>
        </TermsSection>

        <TermsSection number="07" title="Website content and availability">
          <p>
            Website content, including text, photographs, videos, and brand
            materials, may not be copied, reused, or distributed without
            permission except where applicable law allows it. We may update,
            correct, or remove website content when needed.
          </p>

          <p>
            We aim to keep the website useful and accurate, but cannot
            guarantee that all content is complete, current, or available at
            every moment.
          </p>
        </TermsSection>

        <TermsSection number="08" title="Updates and contact">
          <p>
            These terms may be updated from time to time. The current version
            will be published on this page. Questions about these terms can
            be sent using the contact options below.
          </p>

          <p>
            See our{" "}
            <Link
              href="/privacy-policy"
              className="text-[#9b7947] underline decoration-[#b08d57]/60 underline-offset-4 transition-colors hover:text-[#1c1a17]"
            >
              Privacy Policy
            </Link>{" "}
            for information about website and enquiry data.
          </p>
        </TermsSection>
      </div>

      <LegalContactDetails stores={stores} />
    </main>
  );
}
