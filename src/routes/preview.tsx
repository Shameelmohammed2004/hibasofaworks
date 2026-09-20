import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, Ruler, Wrench, Sparkles, Star, ChevronDown } from "lucide-react";
import hero from "@/assets/hero-sofa.jpg";
import workshop from "@/assets/workshop.jpg";
import beforeAfter from "@/assets/before-after.jpg";
import { useQuery } from "@tanstack/react-query";
import { fetchProducts } from "@/data/products";
import { fetchReviews } from "@/data/reviews";
import { fetchWorkProjects } from "@/data/ourWork";
import { ProductCard } from "@/components/brand/ProductCard";
import { TrustBar } from "@/components/brand/TrustBar";
import { InquiryForm } from "@/components/brand/InquiryForm";
import { Logo, SofaMark } from "@/components/brand/Logo";
import { WhatsAppFloat } from "@/components/brand/WhatsAppFloat";
import { Reveal, HeadlineReveal, Marquee, CountUp, ParallaxTilt } from "@/components/motion/motion";
import { useState } from "react";

export const Route = createFileRoute("/preview")({
  head: () => ({
    meta: [
      { title: "Preview — Hiba Sofa Works" },
      {
        name: "description",
        content: "Preview redesign. Custom sofas, reupholstery and repair, made-to-measure in Bengaluru since 2016. Pan-India delivery.",
      },
    ],
  }),
  component: Preview,
});

function Preview() {
  const [showServices, setShowServices] = useState(false);
  const [showProducts, setShowProducts] = useState(false);

  const { data: products = [] } = useQuery({
    queryKey: ["products"],
    queryFn: fetchProducts,
  });

  const { data: reviews = [] } = useQuery({
    queryKey: ["reviews"],
    queryFn: fetchReviews,
  });

  const { data: workProjects = [] } = useQuery({
    queryKey: ["work-projects"],
    queryFn: fetchWorkProjects,
  });

  const services = [
    {
      icon: Ruler,
      title: "Sized to your room",
      body: "We measure in inches, not sizes. Every sofa is made to the exact dimensions of your space.",
    },
    {
      icon: Wrench,
      title: "Reupholstery & repair",
      body: "Tired frame, sagging seats, faded fabric? We restore what you already own.",
    },
    {
      icon: Sparkles,
      title: "Craft that lasts",
      body: "Seasoned hardwood, high-density foam, hand-finished stitching. Built to be re-covered a decade later.",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Premium Sticky Header */}
      <header className="fixed top-0 z-50 w-full bg-cream/95 backdrop-blur-sm border-b border-border/50">
        <div className="container-hiba flex items-center justify-between py-3">
          <Logo variant="dark" />
          
          <nav className="hidden md:flex items-center gap-1">
            <Link to="/preview" className="text-sm font-medium text-espresso hover:text-terracotta transition">
              Home
            </Link>
            <Link to="/preview" className="text-sm font-medium text-espresso hover:text-terracotta transition">
              Catalog
            </Link>
            <div className="relative">
              <button
                onClick={() => setShowServices(!showServices)}
                className="flex items-center gap-1 text-sm font-medium text-espresso hover:text-terracotta transition"
              >
                Services
                <ChevronDown className={`h-4 w-4 transition-transform ${showServices ? "rotate-180" : ""}`} />
              </button>
              {showServices && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-cream border border-border/50 rounded-lg shadow-lg p-2">
                  <Link to="/preview" className="block px-3 py-2 text-sm text-espresso hover:bg-secondary/50 rounded">
                    Custom Sofas
                  </Link>
                  <Link to="/preview" className="block px-3 py-2 text-sm text-espresso hover:bg-secondary/50 rounded">
                    Reupholstery
                  </Link>
                </div>
              )}
            </div>
            <Link to="/preview" className="text-sm font-medium text-espresso hover:text-terracotta transition">
              About
            </Link>
            <Link to="/preview" className="text-sm font-medium text-espresso hover:text-terracotta transition">
              Contact
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="tel:07019275831"
              className="text-sm border border-espresso/30 rounded-full px-4 py-1.5 hover:bg-espresso/5 transition"
            >
              070192 75831
            </a>
            <a
              href="https://wa.me/917019275831"
              className="inline-flex items-center gap-2 text-sm bg-terracotta text-terracotta-foreground rounded-full px-4 py-1.5 hover:brightness-110 transition"
            >
              WhatsApp
            </a>
          </div>

          <div className="md:hidden">
            <a
              href="https://wa.me/917019275831"
              className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-terracotta text-terracotta-foreground hover:brightness-110 transition"
              aria-label="WhatsApp"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current">
                <path d="M20.52 3.48A11.94 11.94 0 0 0 12.06 0C5.5 0 .17 5.33.17 11.9c0 2.1.55 4.14 1.6 5.94L0 24l6.32-1.66a11.9 11.9 0 0 0 5.74 1.46h.01c6.56 0 11.89-5.33 11.89-11.9 0-3.18-1.24-6.17-3.44-8.42zM12.07 21.5h-.01a9.6 9.6 0 0 1-4.9-1.34l-.35-.21-3.75.98 1-3.65-.23-.37a9.55 9.55 0 0 1-1.47-5.02c0-5.28 4.3-9.58 9.6-9.58 2.56 0 4.97 1 6.78 2.82a9.5 9.5 0 0 1 2.8 6.77c0 5.28-4.3 9.6-9.58 9.6zm5.53-7.18c-.3-.15-1.79-.88-2.06-.98-.28-.1-.48-.15-.68.15s-.78.98-.96 1.18c-.18.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.47a9.02 9.02 0 0 1-1.66-2.06c-.17-.3-.02-.46.13-.6.13-.13.3-.34.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.68-1.63-.93-2.24-.24-.58-.5-.5-.68-.51h-.58c-.2 0-.52.07-.8.37-.28.3-1.05 1.03-1.05 2.5s1.07 2.9 1.22 3.1c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.79-.73 2.04-1.44.25-.7.25-1.3.18-1.44-.07-.13-.27-.2-.57-.35z" />
              </svg>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section - Premium */}
      <section className="relative bg-cream pt-20 md:pt-28 lg:pt-36 min-h-[70vh] flex items-center overflow-hidden">
        {/* Subtle background pattern */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" />
        
        <div className="container-hiba grid lg:grid-cols-2 gap-12 lg:gap-20 items-center relative z-10 px-4 md:px-0">
          <div className="space-y-6">
            <div className="inline-block">
              <p className="text-xs font-medium text-terracotta tracking-wider">Since 2016</p>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-espresso leading-tight">
              Sofas made to fit
              <br />
              <span className="text-terracotta">your room,</span>
              <br />
              not the other way around.
            </h1>
            
            <p className="text-base text-muted-foreground max-w-md leading-relaxed">
              Hand-built custom sofas, reupholstery and repair from a small workshop in Bengaluru. Nearly a decade of quiet, careful craft — delivered across India.
            </p>
            
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                to="/preview"
                className="inline-flex items-center gap-2 rounded-full bg-espresso text-cream px-6 py-3 text-sm font-medium hover:brightness-105 transition-all duration-200"
              >
                Get a custom quote <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/917019275831"
                className="inline-flex items-center gap-2 rounded-full border border-espresso/30 px-6 py-3 text-sm font-medium text-espresso hover:bg-espresso/5 transition"
              >
                WhatsApp us
              </a>
            </div>
            
            <div className="flex items-center gap-6 text-xs text-muted-foreground pt-3">
              <div className="flex items-center gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-terracotta" />
                ))}
                <span className="ml-1">4.6 · 75+ Google reviews</span>
              </div>
              <span className="hidden sm:inline">Pan-India delivery</span>
            </div>
          </div>

          <div className="relative">
            <ParallaxTilt className="rounded-2xl overflow-hidden shadow-warm">
              <img
                src={hero}
                alt="Custom Hiba sofa in a warm living room"
                className="w-full object-cover transition-transform duration-500 hover:scale-102"
              />
            </ParallaxTilt>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Marquee */}
      <Marquee
        className="bg-cream text-espresso py-3 text-xs uppercase tracking-[0.08em] border-y border-border/50"
        items={[
          "Handcrafted frames",
          "Reupholstered with care",
          "Made to measure",
          "Pan-India delivery",
          "Since 2016",
        ]}
      />

      {/* Stats */}
      <section className="container-hiba py-16">
        <Reveal>
          <div className="grid sm:grid-cols-3 rounded-2xl border border-border bg-card overflow-hidden">
            <div className="p-7 text-center border-b sm:border-b-0 sm:border-r border-border">
              <p className="font-serif text-4xl text-terracotta">
                <CountUp to={500} suffix="+" />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">Sofas restored</p>
            </div>
            <div className="p-7 text-center border-b sm:border-b-0 sm:border-r border-border">
              <p className="font-serif text-4xl text-terracotta">
                <CountUp to={9} />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Day average turnaround
              </p>
            </div>
            <div className="p-7 text-center">
              <p className="font-serif text-4xl text-terracotta">
                <CountUp to={4.6} decimals={1} />
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Google rating, 75+ reviews
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Services Preview */}
      <section className="bg-cream/50">
        <div className="container-hiba py-20">
          <Reveal>
            <div className="max-w-3xl">
              <p className="eyebrow">Design with Dignity</p>
              <h2 className="mt-3 text-3xl md:text-4xl font-serif">
                A workshop, not a factory. A sofa, not a shipment.
              </h2>
            </div>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 90}>
                <div className="hiba-lift p-6 rounded-2xl border border-border bg-card h-full">
                  <s.icon className="h-6 w-6 text-terracotta" />
                  <h3 className="mt-4 text-xl">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                    {s.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-cream/30">
        <div className="container-hiba py-20">
          <Reveal>
            <div className="flex items-end justify-between flex-wrap gap-4">
              <div>
                <p className="eyebrow">The Catalog</p>
                <h2 className="mt-2 text-3xl md:text-4xl font-serif">Recently made</h2>
              </div>
              <Link to="/preview" className="text-sm text-terracotta hover:underline font-medium">
                View full catalog →
              </Link>
            </div>
          </Reveal>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {products.slice(0, 3).map((p, i) => (
              <Reveal key={p.slug} delay={i * 90}>
                <ProductCard product={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Before/After */}
      <section className="container-hiba py-20 grid lg:grid-cols-2 gap-12 items-center">
        <Reveal>
          <div>
            <p className="eyebrow">Reupholstery & Repair</p>
            <h2 className="mt-3 text-3xl md:text-4xl font-serif">
              Old sofa. New life. <span className="text-terracotta">Same dignity.</span>
            </h2>
            <p className="mt-5 text-muted-foreground leading-relaxed max-w-md">
              Some of our proudest work isn't new at all. We rebuild frames, replace foam, and re-cover heirloom sofas so they feel — and last — like new.
            </p>
            <div className="mt-6 flex gap-3">
              <Link
                to="/preview"
                className="inline-flex items-center gap-2 rounded-full bg-terracotta text-terracotta-foreground px-5 py-3 text-sm font-medium hover:brightness-110 transition"
              >
                See the transformation
              </Link>
              <a
                href="https://wa.me/917019275831?text=Hi%2C%20I%27d%20like%20a%20quote%20for%20reupholstery."
                className="inline-flex items-center gap-2 rounded-full border border-input px-5 py-3 text-sm hover:bg-secondary transition"
              >
                Send a photo
              </a>
            </div>
          </div>
        </Reveal>
        <Reveal delay={120}>
          <img
            src={beforeAfter}
            alt="Before and after reupholstery"
            className="rounded-2xl shadow-soft w-full object-cover transition-transform duration-300 hover:scale-101"
          />
        </Reveal>
      </section>

      {/* Testimonials */}
      {reviews.length > 0 && (
        <section className="bg-espresso text-cream">
          <div className="container-hiba py-20">
            <Reveal>
              <div className="max-w-2xl">
                <p className="eyebrow">Google Reviews</p>
                <h2 className="mt-3 text-3xl md:text-4xl font-serif">Words from our customers</h2>
              </div>
            </Reveal>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {reviews.map((r, i) => (
                <Reveal key={r.id ?? r.authorName} delay={i * 90}>
                  <blockquote className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 h-full">
                    <div className="flex items-center gap-1">
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-terracotta text-terracotta" />
                      ))}
                    </div>
                    <p className="mt-4 text-sm leading-relaxed text-cream/85">"{r.text}"</p>
                    <footer className="mt-6 text-xs text-cream/60">
                      {r.authorName} · {r.city}
                    </footer>
                  </blockquote>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="bg-cream">
        <div className="container-hiba py-20 grid lg:grid-cols-2 gap-10 items-center">
          <Reveal>
            <img
              src={workshop}
              alt="Craftsman working in the Hiba workshop"
              className="rounded-2xl shadow-soft w-full object-cover transition-transform duration-300 hover:scale-101"
            />
          </Reveal>
          <Reveal delay={120}>
            <InquiryForm
              title="Tell us about your space"
              subtitle="Share your room size and taste — we'll come back with a made-to-measure quote."
              showDimensions
            />
          </Reveal>
        </div>
      </section>
    </div>
  );
}