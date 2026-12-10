import InquiryForm from "../components/contact/InquiryForm";
import Reveal from "../components/ui/Reveal";
import { brand } from "../data/site";
import { Calendar, Mail, MapPin, Phone } from "../components/ui/icons";

const details = [
  { icon: Phone, label: "Call us", value: brand.phone, href: brand.phoneHref },
  { icon: Mail, label: "Email", value: brand.email, href: `mailto:${brand.email}` },
  { icon: MapPin, label: "Office", value: brand.office },
  { icon: Calendar, label: "Hours", value: brand.hours },
];

export default function Contact() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">Contact</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.025em] text-navy sm:text-[3rem] lg:text-[3.4rem]">
            Let's find your next address.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-body">
            Tell us what you are looking for — a home, an investment, or an opinion on something you
            have already seen. An advisor replies within one business day.
          </p>
        </div>
      </section>

      <section aria-label="Contact details and form" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto grid max-w-[1320px] gap-10 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-1">
              {details.map((item) => (
                <div key={item.label} className="border-t border-navy/10 pt-5">
                  <dt className="flex items-center gap-2 text-[10.5px] font-semibold tracking-[0.18em] text-navy/45 uppercase">
                    <item.icon className="h-3.5 w-3.5 text-champagne" />
                    {item.label}
                  </dt>
                  <dd className="mt-2.5 text-[15px] leading-relaxed text-navy">
                    {item.href ? (
                      <a
                        href={item.href}
                        className="transition-colors hover:text-champagne-soft hover:underline hover:underline-offset-4"
                      >
                        {item.value}
                      </a>
                    ) : (
                      item.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-8 max-w-sm text-[13px] leading-relaxed text-body">
              Viewings are by appointment only. If you are travelling from outside the state, let us
              know and we will arrange a schedule around your dates.
            </p>
          </Reveal>

          <Reveal delay={100}>
            <div className="rounded-2xl border border-navy/10 bg-ivory p-6 sm:p-8">
              <h2 className="font-display text-[1.4rem] font-bold tracking-[-0.01em] text-navy">
                Send us a message
              </h2>
              <p className="mt-1.5 text-sm text-body">
                Tell us a little about what you need and an advisor will reply.
              </p>
              <InquiryForm intent="contact" className="mt-6" />
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
