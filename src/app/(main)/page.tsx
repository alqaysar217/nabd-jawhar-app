import { AboutSummary } from "@/components/home/about-summary";
import { FeaturedNurses } from "@/components/home/featured-nurses";
import { FeaturedServices } from "@/components/home/featured-services";
import { Hero } from "@/components/home/hero";
import { Testimonials } from "@/components/home/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedServices />
      <FeaturedNurses />
      <AboutSummary />
      <Testimonials />
    </>
  );
}
