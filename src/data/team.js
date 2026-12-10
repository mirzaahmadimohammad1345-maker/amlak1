export const team = [
  {
    slug: "daniel-morgan",
    name: "Daniel Morgan",
    role: "Managing Director",
    photo: "1500648767791-00dcc994a43e",
    bio: "Eighteen years across prime residential markets in Austin and the West Coast, with a focus on architect-designed homes.",
    email: "daniel@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "olivia-carter",
    name: "Olivia Carter",
    role: "Luxury Property Advisor",
    photo: "1494790108377-be9c29b29330",
    bio: "Olivia represents coastal and lakefront residences, pairing buyers with homes that hold their value for decades.",
    email: "olivia@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "james-wilson",
    name: "James Wilson",
    role: "Investment Consultant",
    photo: "1507003211169-0a1dd7228f2d",
    bio: "James structures residential investment portfolios for private clients and family offices.",
    email: "james@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "sophia-bennett",
    name: "Sophia Bennett",
    role: "Senior Property Specialist",
    photo: "1438761681033-6461ffad8d80",
    bio: "Sophia manages our private client viewings and the finer detail of every transaction we close.",
    email: "sophia@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
];

export const findAgent = (slug) => team.find((member) => member.slug === slug) ?? team[0];
