import Hero from "@/components/Hero";
import About from "@/components/About";
import GithubContributions from "@/components/GithubContributions";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Skills from "@/components/Skills";
import Dock from "@/components/Dock";
import RandomAni from "@/components/RandomAni";
import { pageMetadata } from "../site";

export const metadata = pageMetadata(
  "/classic",
  "Sriram Nambiar — Classic Portfolio",
  "Explore Sriram S Nambiar’s experience, technical skills, projects and GitHub contributions.",
);

export default function ClassicPortfolio() {
  return (
    <main className="min-h-screen bg-black text-white px-4 py-16 sm:py-10 selection:bg-zinc-800 selection:text-white">
      <div className="w-full max-w-2xl mx-auto space-y-10 pb-15">
        <Hero />
        <About />
        <RandomAni/>
        <Experience />
        <Projects />
        <GithubContributions />
        <Skills />
      </div>
      <Dock />
    </main>
  );
}
