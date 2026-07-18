import { CaseStudy } from "@/components/sections/case-study";
import { Differentiation } from "@/components/sections/differentiation";
import { Hero } from "@/components/sections/hero";
import { Market } from "@/components/sections/market";
import { Partner } from "@/components/sections/partner";
import { Problem } from "@/components/sections/problem";
import { Product } from "@/components/sections/product";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <Problem />
        <Product />
        <CaseStudy />
        <Market />
        <Differentiation />
        <Partner />
      </main>
      <SiteFooter />
    </>
  );
}
