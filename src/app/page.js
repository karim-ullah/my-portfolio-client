import About from "@/components/Home/About";
import Contact from "@/components/Home/Contact";
import FeaturedProjects from "@/components/Home/FeaturedProjects";
import Hero from "@/components/Home/Hero";
import Services from "@/components/Home/Services";
import SkillsAndExpertise from "@/components/Home/SkillsAndExpertise";
import Stats from "@/components/Home/Stats";

export default function Home() {
  return (
    <div>
      <Hero />
      <Stats />
      <About />
      <SkillsAndExpertise />
      <Services />
      <FeaturedProjects />
      <Contact />
    </div>
  );
}
