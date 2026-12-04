import SectionHeading from "../components/SectionHeading";
import SkillCard from "../components/SkillCard";
import { SKILL_CATEGORIES } from "../data/skills";

export default function Skills() {
  return (
    <section
      id="skills"
      className="border-b border-line py-20 sm:py-24"
      aria-labelledby="skills-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <SectionHeading
          id="skills-heading"
          eyebrow="02 / Keahlian Teknis"
          title="Teknologi dikelompokkan berdasarkan lapisan pengembangan."
          description="Gambaran jujur mengenai bahasa pemrograman, framework, basis data, integrasi layanan, dan perangkat yang saya gunakan dalam pengembangan backend."
          className="mb-12"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {SKILL_CATEGORIES.map((category, index) => (
            <SkillCard key={category.id} category={category} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
