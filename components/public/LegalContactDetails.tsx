import Link from "next/link";

import type { Store } from "@/services/store.service";

type Props = {
  stores: Store[];
};

export default function LegalContactDetails({
  stores,
}: Props) {
  const contactStores = stores.filter(
    (store) =>
      store.phone ||
      store.email ||
      store.whatsappUrl
  );

  return (
    <section
      aria-labelledby="legal-contact-heading"
      className="border-t border-[#e5ded2] bg-[#f1ece3]"
    >
      <div className="mx-auto max-w-5xl px-5 py-12 sm:px-8 sm:py-16 lg:px-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#b08d57] sm:text-xs sm:tracking-[0.38em]">
          Contact
        </p>

        <h2
          id="legal-contact-heading"
          className="mt-3 font-display text-3xl font-normal tracking-[-0.02em] text-[#1c1a17] sm:text-4xl"
        >
          Questions about these pages?
        </h2>

        <p className="mt-4 max-w-2xl text-sm leading-7 text-[#625b53] sm:text-base sm:leading-8">
          Please contact Mahalaxmi Jewellers and Diamonds using the
          details below or visit our contact page for the latest store
          information.
        </p>

        {contactStores.length > 0 && (
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {contactStores.map((store) => (
              <article
                key={store.id}
                className="border border-[#e1d7c8] bg-[#f8f5ef] p-5 sm:p-6"
              >
                <p className="text-[9px] font-semibold uppercase tracking-[0.25em] text-[#9b7947]">
                  {store.collection} Store
                </p>

                <h3 className="mt-2 font-display text-2xl font-normal text-[#1c1a17]">
                  {store.name || `${store.collection} Jewellery Store`}
                </h3>

                <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#4d4943]">
                  {store.phone && (
                    <a
                      href={`tel:${store.phone}`}
                      className="transition-colors hover:text-[#b08d57]"
                    >
                      Call {store.phone}
                    </a>
                  )}

                  {store.email && (
                    <a
                      href={`mailto:${store.email}`}
                      className="break-all transition-colors hover:text-[#b08d57]"
                    >
                      {store.email}
                    </a>
                  )}

                  {store.whatsappUrl && (
                    <a
                      href={store.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="transition-colors hover:text-[#b08d57]"
                    >
                      WhatsApp
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        <Link
          href="/contact"
          className="mt-8 inline-flex min-h-11 items-center justify-center border border-[#b08d57] px-6 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1c1a17] transition-colors hover:bg-[#b08d57] hover:text-white sm:px-7 sm:text-xs"
        >
          Visit Contact Page
        </Link>
      </div>
    </section>
  );
}
