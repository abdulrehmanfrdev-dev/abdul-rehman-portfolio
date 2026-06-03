import { Navigation } from "@/components/portfolio/navigation";
import { Hero } from "@/components/portfolio/hero";
import { StatsBar } from "@/components/portfolio/stats-bar";
import { Services } from "@/components/portfolio/services";
import { FeaturedProjects } from "@/components/portfolio/featured-projects";
import { ReactProjects } from "@/components/portfolio/react-projects";
import { DevelopmentProcess } from "@/components/portfolio/development-process";
import { Skills } from "@/components/portfolio/skills";
import { Ethics } from "@/components/portfolio/ethics";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <StatsBar />
        <Services />
        <FeaturedProjects />
        <ReactProjects />
        <DevelopmentProcess />
        <Skills />
        <Ethics />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
