import { TopNavProgress } from "@/components/layout/TopNavProgress";
import { HeroChapter } from "@/components/sections/HeroChapter";
import { TimelineChapter } from "@/components/sections/TimelineChapter";
import { ProjectsChapter } from "@/components/sections/ProjectsChapter";
import { SkillsChapter } from "@/components/sections/SkillsChapter";
import { ContactChapter } from "@/components/sections/ContactChapter";

export default function HomePage() {
  return (
    <>
      <TopNavProgress />
      <main className="relative overflow-x-clip">
        <HeroChapter />
        <TimelineChapter />
        <ProjectsChapter />
        <SkillsChapter />
        <ContactChapter />
      </main>
    </>
  );
}
