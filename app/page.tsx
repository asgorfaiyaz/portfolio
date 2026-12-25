import About from "@/components/about";
import Banner from "@/components/banner/banner";
import Blog from "@/components/blog";
import Contact from "@/components/contact";
import Footer from "@/components/footer";
import Journey from "@/components/journey";
import { Navbar } from "@/components/navbar";
import Projects from "@/components/projects";
import Skills from "@/components/skills";
import VideoResume from "@/components/video-resume";
import Workshop from "@/components/workshop";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      {/* Sticky Responsive Unique Navbar */}
      <Navbar />

      <main className="flex-1">
        {/* Hero Section (#home) */}
        <Banner />

        {/* About Section (#about) */}
        <About />

        {/* Skills Section (#skills) */}
        <Skills />

        {/* Education & Experience (#journey) */}
        <Journey />

        {/* Projects Section (#projects) */}
        <Projects />

        {/* Blog / Field Notes (#blog) */}
        <Blog />

        {/* Unique Interactive Section (#workshop) */}
        <Workshop />

        {/* Video Resume (#video-resume) */}
        <VideoResume />

        {/* Contact Section (#contact) */}
        <Contact />
      </main>

      {/* Obsidian Minimalist Footer */}
      <Footer />
    </div>
  );
}
