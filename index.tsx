import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/bio/About";
import { Contact } from "@/components/bio/Contact";
import { Footer } from "@/components/bio/Footer";
import { Gallery } from "@/components/bio/Gallery";
import { Hero } from "@/components/bio/Hero";
import { Intro } from "@/components/bio/Intro";
import { Nav } from "@/components/bio/Nav";
import { PortfolioStats } from "@/components/bio/PortfolioStats";
import { Services } from "@/components/bio/Services";
import { Testimonials } from "@/components/bio/Testimonials";
import { Timeline } from "@/components/bio/Timeline";
import { BIO, FEATURED_PROJECTS, PORTRAIT_URL } from "@/components/bio/data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "احمد ياسر عمار — Portfolio جرافيك ديزاينر" },
      {
        name: "description",
        content:
          "بورتفوليو احمد ياسر عمار: حملات إعلانية، هوية بصرية، ملصقات، وأعمال تصميم مقدمة بأسلوب سينمائي فاخر مع معرض مشاريع احترافي.",
      },
      { property: "og:title", content: "احمد ياسر عمار — Premium Designer Portfolio" },
      {
        property: "og:description",
        content: "معرض أعمال احترافي يبرز أفضل مشاريع أحمد ياسر عمار في التصميم الإعلاني والهوية البصرية.",
      },
      { property: "og:type", content: "profile" },
      { property: "og:image", content: FEATURED_PROJECTS[0]?.image ?? PORTRAIT_URL },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "احمد ياسر عمار — Premium Designer Portfolio" },
      { name: "twitter:image", content: FEATURED_PROJECTS[0]?.image ?? PORTRAIT_URL },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: BIO.name,
          alternateName: BIO.nameLatin,
          jobTitle: BIO.title,
          nationality: BIO.nationality,
          email: `mailto:${BIO.email}`,
          telephone: BIO.phone,
          image: PORTRAIT_URL,
          address: { "@type": "PostalAddress", addressLocality: BIO.location, addressCountry: "EG" },
          alumniOf: BIO.education,
          knowsAbout: BIO.skills,
          sameAs: [BIO.facebook, BIO.instagram],
          workExample: FEATURED_PROJECTS.map((project) => ({
            "@type": "CreativeWork",
            name: project.title,
            image: project.image,
            description: project.description,
          })),
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="overflow-hidden bg-background text-foreground">
      <Nav />
      <Hero />
      <PortfolioStats />
      <Gallery />
      <Services />
      <Intro />
      <About />
      <Timeline />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
