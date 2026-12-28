import { Button } from "@/components/ui/Button";

/** Closes every page except the contact page, as on the original site. */
export function ContactBand() {
  return (
    <section aria-labelledby="contact-band" className="relative bg-ice py-section text-ink">
      <div className="site-container grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <h2 id="contact-band">
            <span className="block font-en text-title font-extrabold leading-none tracking-[-0.03em]">CONTACT US</span>
            <span className="mt-3 block font-bold">お問い合わせ</span>
          </h2>
          <p className="mt-6 max-w-[38em]">
            はじめてお問い合わせする方も、まずはスピードスティックデザインまでお気軽にご相談ください。ご予算に合わせて様々な角度からご提案させていただきます。
          </p>
        </div>
        <Button href="/contact" size="lg" className="lg:justify-self-end">お問い合わせはこちら</Button>
      </div>
    </section>
  );
}
