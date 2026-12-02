import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Skills from "@/components/sections/Skills";
import Projects from "@/components/sections/Projects";
import Experience from "@/components/sections/Experience";
import Testimonials from "@/components/sections/Testimonials";
import Contact from "@/components/sections/Contact";
import {
  getPublicProjects, getPublicSkills, getPublicExperience,
  getPublicEducation, getPublicProfile,
} from "@/lib/content";

export const revalidate = 60; // re-render at most once a minute

export default async function Home() {
  const [projects, skills, experience, education, profile] = await Promise.all([
    getPublicProjects(),
    getPublicSkills(),
    getPublicExperience(),
    getPublicEducation(),
    getPublicProfile(),
  ]);

  return (
    <main className="min-h-screen text-gray-900 dark:text-white">
      <Navbar profile={profile} />
      <Hero profile={profile} />
      <About education={education} profile={profile} />
      <Skills skills={skills} />
      <Projects projects={projects} />
      <Experience experience={experience} />
      <Testimonials />
      <Contact profile={profile} />
      <Footer profile={profile} />
    </main>
  );
}
