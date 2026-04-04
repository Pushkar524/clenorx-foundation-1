"use client";

import { useLang } from "@/components/LangProvider";
import { translations } from "@/lib/i18n";
import { TestimonialSection } from "@/components/ui/testimonials";

const PROGRAMS = [
  {
    id: 1,
    name: "School Financial Literacy",
    role: "Children & Students",
    quote:
      "Classroom sessions teaching saving, budgeting, and smart money habits.",
    imageSrc: "https://cdn.pixabay.com/photo/2019/08/22/04/16/indian-4422461_1280.jpg",
  },
  {
    id: 2,
    name: "Digital Banking Awareness",
    role: "Youth & Rural Communities",
    quote:
      "Training on UPI, internet banking, and safe digital financial practices.",
    imageSrc: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?w=800&q=80&fit=crop",
  },
  {
    id: 3,
    name: "Rural Financial Camps",
    role: "SHG & Communities",
    quote:
      "Financial camps covering savings, micro-finance, and income growth.",
    imageSrc: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80&fit=crop",
  },
];

export default function ProgramsSection() {
  const { lang } = useLang();
  const t = translations[lang];

  return (
    <section id="programs">
      <TestimonialSection
        title={t.programs_title}
        subtitle={t.programs_subtitle}
        testimonials={PROGRAMS}
      />
    </section>
  );
}
