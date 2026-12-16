import { ArrowUp, ArrowUpRight } from "lucide-react";
import { NavLinks, Wordmark } from "./Navigation";

export default function Footer({ studio }) {
  const { email, phoneHref, phone, address } = studio.contact;

  return (
    <footer id="contact" className="bg-ink text-ivory">
      <div className="frame">
        <div className="block-grid section-space" data-reveal>
          <h2 className="eyebrow">Contact</h2>
          <address className="not-italic">
            <a className="display email inline-flex items-start" href={"mailto:" + email}>
              {email}<ArrowUpRight aria-hidden strokeWidth={1.2} />
            </a>
            <div className="mt-8 flex flex-wrap items-baseline gap-x-24 gap-y-5 text-lg">
              <a href={phoneHref}>{phone}</a>
              <p>{address[0]}<br />{address[1]}</p>
            </div>
          </address>
        </div>
        <div className="ruled flex flex-wrap items-center justify-between gap-y-6 py-8">
          <Wordmark logo={studio.logo} />
          <nav className="flex flex-wrap gap-x-6 gap-y-3 max-md:order-last max-md:w-full" aria-label="Footer">
            <NavLinks links={studio.navigation} />
          </nav>
          <a className="round" href="#top" aria-label="Back to top"><ArrowUp aria-hidden strokeWidth={1.4} /></a>
        </div>
        <p className="pb-10 text-sm opacity-75">{studio.disclaimer}</p>
      </div>
    </footer>
  );
}
