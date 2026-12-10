import CtaBand from "../components/sections/CtaBand";
import Reveal from "../components/ui/Reveal";
import { team } from "../data/team";
import { image } from "../lib/images";
import { LinkedIn, Mail, Phone } from "../components/ui/icons";
import { brand } from "../data/site";

export default function Team() {
  return (
    <>
      <section className="bg-ivory pt-28 pb-12 sm:pt-32 sm:pb-14">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="label-xs">Our Team</p>
          <h1 className="mt-4 max-w-3xl font-display text-[2.1rem] leading-[1.08] font-bold tracking-[-0.025em] text-navy sm:text-[3rem] lg:text-[3.4rem]">
            Advisors, not agents.
          </h1>
          <p className="mt-5 max-w-xl text-[15px] leading-[1.8] text-body">
            Four people, deliberately. Each client works with one advisor who knows the market, the
            architecture and the paperwork — start to finish.
          </p>
        </div>
      </section>

      <section aria-label="Team members" className="bg-white py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {team.map((member, index) => (
              <Reveal key={member.slug} delay={index * 60}>
                <article className="group">
                  <div className="overflow-hidden rounded-xl bg-ivory">
                    <img
                      src={image(member.photo, 800)}
                      alt={`Portrait of ${member.name}, ${member.role}`}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                    />
                  </div>
                  <h2 className="mt-4 font-display text-[16px] font-semibold text-navy">
                    {member.name}
                  </h2>
                  <p className="mt-1 text-[12px] text-body">{member.role}</p>
                  <p className="mt-3 text-[13px] leading-relaxed text-body">{member.bio}</p>
                  <div className="mt-4 flex items-center gap-2">
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 text-navy/50 transition-colors hover:border-navy hover:text-navy"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${member.name} on LinkedIn`}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-navy/10 text-navy/50 transition-colors hover:border-navy hover:text-navy"
                    >
                      <LinkedIn className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-12 flex flex-col gap-4 rounded-2xl bg-ivory p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div>
              <h2 className="font-display text-[1.1rem] font-semibold text-navy">
                Prefer to speak to someone directly?
              </h2>
              <p className="mt-1.5 text-sm text-body">
                Our desk answers between 9:00 and 18:00, Monday to Saturday.
              </p>
            </div>
            <a
              href={brand.phoneHref}
              className="inline-flex items-center gap-2.5 rounded-lg bg-navy px-6 py-3 text-[13px] font-medium text-white transition-colors hover:bg-navy-deep"
            >
              <Phone className="h-4 w-4" />
              {brand.phone}
            </a>
          </Reveal>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
