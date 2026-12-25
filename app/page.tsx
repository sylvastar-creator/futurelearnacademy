import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import FeaturedCourses from "@/components/FeaturedCourses";
import LearningPaths from "@/components/LearningPaths";
import InternshipSection from "@/components/InternshipSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Stats />
      <FeaturedCourses />
      <LearningPaths />
      <InternshipSection />
      <Footer />
    </>
  );
}