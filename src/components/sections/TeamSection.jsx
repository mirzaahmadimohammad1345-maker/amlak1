import { Link } from "react-router-dom";
import { team } from "../../data/team";
import { image } from "../../lib/images";
import Reveal from "../ui/Reveal";
import Button from "../ui/Button";
import { ArrowRight, LinkedIn, Mail } from "../ui/icons";

export default function TeamSection() {
  return (
    <section aria-labelledby="team-title" className="bg-white py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        <Reveal className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label-xs">Our Team</p>
            <h2
              id="team-title"
              className="mt-4 font-display text-[2rem] leading-[1.1] font-bold tracking-[-0.02em] text-navy sm:text-[2.4rem] lg:text-[2.75rem]"
            >
              The people behind
              <br className="hidden sm:block" /> the portfolio
            </h2>
          </div>
          <Button to="/team" variant="ghost" className="self-start px-0 sm:self-auto">
            Meet the team
            <ArrowRight className="h-4 w-4" />
          </Button>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4 lg:gap-5">
          {team.map((member, index) => (
            <Reveal key={member.slug} delay={index * 60}>
              <article className="group">
                <div className="overflow-hidden rounded-xl bg-ivory">
                  <img
                    src={image(member.photo, 700)}
                    alt={`Portrait of ${member.name}, ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
                  />
                </div>
                <div className="mt-4 flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display text-[15px] font-semibold text-navy">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-[12px] tracking-[0.02em] text-body">{member.role}</p>
                  </div>
                  <div className="flex items-center gap-1.5 pt-0.5 opacity-70 transition-opacity duration-300 group-hover:opacity-100">
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-navy/45 transition-colors hover:bg-ivory hover:text-navy"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      aria-label={`${member.name} on LinkedIn`}
                      className="flex h-7 w-7 items-center justify-center rounded-full text-navy/45 transition-colors hover:bg-ivory hover:text-navy"
                    >
                      <LinkedIn className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
