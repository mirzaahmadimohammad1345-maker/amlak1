export const team = [
  {
    slug: "daniel-morgan",
    name: "دانیل مورگان",
    role: "مدیرعامل",
    photo: "1500648767791-00dcc994a43e",
    bio: "هجده سال در بازارهای مسکونی ممتاز آستین و ساحل غربی، با تمرکز بر خانه‌های طراحی‌شده به دست معماران.",
    email: "daniel@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "olivia-carter",
    name: "اولیویا کارتر",
    role: "مشاور املاک لوکس",
    photo: "1494790108377-be9c29b29330",
    bio: "اولیویا نمایندهٔ اقامتگاه‌های ساحلی و کنار دریاچه است و خریداران را با خانه‌هایی همراه می‌کند که دهه‌ها ارزش خود را نگه می‌دارند.",
    email: "olivia@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "james-wilson",
    name: "جیمز ویلسون",
    role: "مشاور سرمایه‌گذاری",
    photo: "1507003211169-0a1dd7228f2d",
    bio: "جیمز سبدهای سرمایه‌گذاری مسکونی را برای مشتریان خصوصی و دفاتر خانوادگی ساختار می‌دهد.",
    email: "james@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
  {
    slug: "sophia-bennett",
    name: "سوفیا بنت",
    role: "متخصص ارشد املاک",
    photo: "1438761681033-6461ffad8d80",
    bio: "سوفیا بازدیدهای مشتریان خصوصی و ریزترین جزئیات هر معامله‌ای را که می‌بندیم مدیریت می‌کند.",
    email: "sophia@horizonproperties.com",
    linkedin: "https://linkedin.com",
  },
];

export const findAgent = (slug) => team.find((member) => member.slug === slug) ?? team[0];
