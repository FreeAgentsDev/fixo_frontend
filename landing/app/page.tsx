import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { Problem } from "@/components/Problem";
import { Solution } from "@/components/Solution";
import { Market } from "@/components/Market";
import { Product } from "@/components/Product";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Nav />
      <Hero />
      <Problem />
      <Solution />
      <Market />
      <Product />
      <CTA />
      <Footer />
    </main>
  );
}
