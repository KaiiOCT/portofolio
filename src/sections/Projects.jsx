import ProjectCard from "../components/ProjectCard";
import SectionHeading from "../components/SectionHeading";
import { PROJECTS } from "../data/projects";

export default function Projects() {
  return (
    <section
      id="projects"
      className="border-b border-line py-20 sm:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="max-w-editorial mx-auto px-4 sm:px-6">
        <SectionHeading
          id="projects-heading"
          eyebrow="04 / Proyek"
          title="Lima proyek pengembangan backend web dan AI."
          description="Mencakup tiga proyek pariwisata dari program magang CoE & Tugas Akhir yang memperoleh Hak Cipta (RuteX, Kampung Odeon, Gunung Puntang) serta dua proyek perkuliahan (White Wave dan Wayange)."
          className="mb-12"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
