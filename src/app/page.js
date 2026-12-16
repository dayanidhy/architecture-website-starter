import { studio } from "@/config";
import Header from "@/components/Navigation";
import Hero from "@/components/Hero";
import { About, Introduction, Practice, Work } from "@/components/Editorial";
import Footer from "@/components/Footer";
import PageMotion from "@/components/PageMotion";

export default function Home() {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Header logo={studio.logo} navigation={studio.navigation} />
      <main id="main">
        <Hero hero={studio.hero} />
        <Introduction text={studio.introduction} />
        <Practice services={studio.services} />
        <Work work={studio.work} />
        <About about={studio.about} />
      </main>
      <Footer studio={studio} />
      <PageMotion />
    </>
  );
}
