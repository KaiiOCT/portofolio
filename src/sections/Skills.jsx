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
          title="Teknologi yang saya pakai di proyek magang, tugas akhir, dan praktikum."
          description="Bahasa pemrograman, framework, basis data, integrasi layanan, dan alat kerja."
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
