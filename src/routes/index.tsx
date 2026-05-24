import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { MapPin, Phone, Mail, Instagram, Send, MessageSquare, Clock, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import heroTee from "@/assets/hero-tee.jpg";
import teeOrange from "@/assets/tee-orange.jpg";
import teeBlack from "@/assets/tee-black.jpg";
import teeSage from "@/assets/tee-sage.jpg";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "KGF CLOTHING" },
      {
        name: "description",
        content: "Design your own premium custom t-shirts. Heavyweight cotton, screen-printed by hand, shipped worldwide.",
      },
    ],
  }),
});

const products = [
  { name: "The Statement", price: 1299, img: teeBlack, tag: "Heavyweight" },
  { name: "The Citrus", price: 1199, img: teeOrange, tag: "Limited" },
  { name: "The Pocket", price: 999, img: teeSage, tag: "Essential" },
];

const formatINR = (n: number) => `₹${n.toLocaleString("en-IN")}`;

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Nav />
      <Hero />
      <Marquee />
      <Collection />
      <Customize />
      <Process />
      <Testimonials />
      <Contact />
      <CTA />
      <Footer />
    </div>
  );
}

function Nav() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <a href="#" className="font-display text-2xl tracking-tight">
          KGF<span className="text-accent"> CLOTHING</span>
        </a>
        <div className="hidden gap-10 text-sm md:flex">
          <a href="#shop" className="hover:text-accent">Shop</a>
          <a href="#customize" className="hover:text-accent">Customize</a>
          <a href="#process" className="hover:text-accent">Process</a>
          <a href="#contact" className="hover:text-accent">Contact</a>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#customize" className="rounded-full bg-ink px-5 py-2.5 text-sm text-primary-foreground transition hover:bg-accent">
            Start designing
          </a>
        </div>
        <button onClick={() => setOpen(!open)} className="md:hidden" aria-label="Menu">
          <div className="space-y-1.5">
            <span className="block h-px w-6 bg-ink" />
            <span className="block h-px w-6 bg-ink" />
          </div>
        </button>
      </nav>
      {open && (
        <div className="border-t border-border bg-background px-6 py-6 md:hidden">
          <div className="flex flex-col gap-4 text-base">
            <a href="#shop" onClick={() => setOpen(false)}>Shop</a>
            <a href="#customize" onClick={() => setOpen(false)}>Customize</a>
            <a href="#process" onClick={() => setOpen(false)}>Process</a>
            <a href="#stories" onClick={() => setOpen(false)}>Stories</a>
            <a href="#contact" onClick={() => setOpen(false)}>Contact</a>
            <a href="#customize" onClick={() => setOpen(false)} className="mt-2 rounded-full bg-ink px-5 py-3 text-center text-primary-foreground">
              Start designing
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto max-w-7xl px-6 pt-12 pb-24 md:pt-20 md:pb-32">
      <div className="grid items-end gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <p className="mb-6 flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">
            <span className="h-px w-10 bg-accent" /> Made with Design · 2026
          </p>
          <h1 className="font-display text-[clamp(3rem,9vw,8.5rem)] leading-[0.92] tracking-tight">
            Wear what <em className="italic text-accent">you</em>
            <br />
            actually <em className="italic">imagine.</em>
          </h1>
          <p className="mt-8 max-w-md text-lg text-muted-foreground">
            Heavyweight 240gsm cotton tees, hand-printed in our Bengaluru studio.
            Design yours in minutes — we'll ship across India in 5 days.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a href="#customize" className="group inline-flex items-center gap-3 rounded-full bg-ink px-7 py-4 text-sm text-primary-foreground transition hover:bg-accent">
              Design your tee
              <span className="transition group-hover:translate-x-1">→</span>
            </a>
            <a href="#shop" className="inline-flex items-center gap-2 text-sm underline decoration-accent decoration-2 underline-offset-8 hover:text-accent">
              Browse the collection
            </a>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="absolute -left-6 -top-6 h-24 w-24 rounded-full bg-accent/15 blur-2xl md:-left-12 md:-top-12 md:h-40 md:w-40" />
          <div className="relative overflow-hidden rounded-2xl bg-cream">
            <img
              src={heroTee}
              alt="Model wearing a hand-printed custom white t-shirt with abstract black graphic"
              width={1280}
              height={1600}
              className="h-full w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between rounded-xl bg-background/85 p-4 backdrop-blur">
              <div>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">Featured</p>
                <p className="font-display text-xl">The Inkblot Tee</p>
              </div>
              <p className="font-display text-2xl">₹1,499</p>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-2 gap-6 border-t border-border pt-8 md:grid-cols-4">
        {[
          ["240gsm", "Heavyweight cotton"],
          ["5 days", "From sketch to door"],
          ["12k+", "Tees printed"],
          ["100%", "Organic & ethical"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="font-display text-3xl md:text-4xl">{k}</p>
            <p className="mt-1 text-sm text-muted-foreground">{v}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("General");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Dynamic Open/Closed Status for Indiranagar Studio (Mon-Sat, 10 AM - 7 PM IST)
  useEffect(() => {
    const checkStudioStatus = () => {
      const now = new Date();
      // Convert local time to IST (UTC +5:30)
      const utc = now.getTime() + (now.getTimezoneOffset() * 60000);
      const ist = new Date(utc + (3600000 * 5.5));

      const day = ist.getDay(); // 0 = Sun, 1 = Mon, ..., 6 = Sat
      const hours = ist.getHours();

      const isWeekdayOrSat = day >= 1 && day <= 6;
      const isWorkingHours = hours >= 10 && hours < 19;

      setIsOpen(isWeekdayOrSat && isWorkingHours);
    };

    checkStudioStatus();
    // Update every minute
    const interval = setInterval(checkStudioStatus, 60000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      toast.error("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      toast.error("Please enter your message.");
      return;
    }

    setIsSubmitting(true);

    // Simulate premium API request with micro-animations
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      toast.success("Message sent successfully! We'll get back in a flash.", {
        description: `Inquiry type: ${inquiryType} · We'll email you at ${email}`,
      });

      // Reset form
      setName("");
      setEmail("");
      setMessage("");
      setInquiryType("General");

      // Reset success state after a few seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 2000);
  };

  const inquiryOptions = [
    { id: "General", label: "General Inquiry" },
    { id: "Bulk", label: "Bulk Orders" },
    { id: "Custom", label: "Custom Design" },
    { id: "Collab", label: "Collaboration" },
  ];

  return (
    <section id="contact" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-16">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-accent font-semibold flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
          Get in touch
        </p>
        <h2 className="font-display text-5xl leading-[0.9] md:text-8xl tracking-tight">
          Let's create <br className="hidden sm:inline" />
          something <em className="italic text-accent">extraordinary</em>.
        </h2>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Side: Contact Form */}
        <div className="lg:col-span-7 bg-cream/35 border border-border/80 rounded-2xl p-6 md:p-10 backdrop-blur-sm relative overflow-hidden shadow-sm">
          {/* Accent decoration */}
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-accent/5 blur-3xl" />

          <h3 className="font-display text-3xl mb-6 text-foreground tracking-tight">
            Drop us a message
          </h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium block">
                  Your name *
                </label>
                <Input
                  type="text"
                  placeholder="e.g. Guhan"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  disabled={isSubmitting}
                  className="bg-background/50 border-border/80 h-12 focus-visible:ring-accent text-foreground"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium block">
                  Email Address *
                </label>
                <Input
                  type="email"
                  placeholder="e.g. hello@atelier.in"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isSubmitting}
                  className="bg-background/50 border-border/80 h-12 focus-visible:ring-accent text-foreground"
                />
              </div>
            </div>

            <div className="space-y-3">
              <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium block">
                What are you looking for?
              </label>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap">
                {inquiryOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setInquiryType(opt.id)}
                    disabled={isSubmitting}
                    className={`px-4 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-all border ${inquiryType === opt.id
                      ? "bg-ink border-ink text-primary-foreground shadow-sm scale-[1.02]"
                      : "bg-background/55 border-border/80 text-muted-foreground hover:border-ink hover:text-foreground"
                      }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs uppercase tracking-widest text-muted-foreground font-medium block">
                Your message *
              </label>
              <Textarea
                placeholder="Tell us about your project, quantity, ideas, or timeline..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                disabled={isSubmitting}
                rows={5}
                className="bg-background/50 border-border/80 focus-visible:ring-accent min-h-[140px] text-foreground resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full group rounded-full py-4 px-6 text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${isSuccess
                ? "bg-emerald-600 text-white cursor-default"
                : "bg-ink text-primary-foreground hover:bg-accent hover:shadow-lg active:scale-[0.99]"
                }`}
            >
              {isSubmitting ? (
                <>
                  <span className="h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  Sending message...
                </>
              ) : isSuccess ? (
                <>
                  <span className="h-4 w-4 bg-white/20 rounded-full flex items-center justify-center text-[10px]">✓</span>
                  Message Sent Successfully!
                </>
              ) : (
                <>
                  Send Message
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Side: Contact Info & Action Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Studio card with pulsing open indicator */}
          <div className="rounded-2xl border border-border bg-cream p-8 hover-lift relative overflow-hidden transition-all duration-300">
            <div className="flex items-start justify-between">
              <div className="bg-ink/5 p-3 rounded-xl border border-border/40">
                <MapPin className="h-6 w-6 text-accent" />
              </div>
              <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide border ${isOpen
                ? "bg-emerald-500/10 border-emerald-500/20 text-emerald-700 dark:text-emerald-500"
                : "bg-amber-500/10 border-amber-500/20 text-amber-700 dark:text-amber-500"
                }`}>
                
              </div>
            </div>

            <h4 className="mt-6 text-xs uppercase tracking-widest text-muted-foreground font-semibold">Studio Address</h4>
            <p className="mt-3 font-display text-2xl leading-tight text-foreground">
              Thiruvarur,Tamilnadu - 614404
            </p>

            <div >
            </div>
            <h4 className="mt-6 text-xs uppercase tracking-widest text-muted-foreground font-semibold">Call or WhatsApp</h4>
            <p className="mt-3 font-display text-2xl leading-tight text-foreground">
              +91 8825607013
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="https://wa.me/8825607013"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-xs font-semibold text-primary-foreground transition-all hover:bg-accent hover:shadow-sm"
              >
                <MessageSquare className="h-3.5 w-3.5" />
                Chat on WhatsApp
              </a>
            </div>
            <h4 className="mt-6 text-xs uppercase tracking-widest text-muted-foreground font-semibold">Email us</h4>
            <p className="mt-3 font-display text-2xl leading-tight text-foreground">
              guhanguhan5070@gmail.com<br />
            </p>

            <div className="mt-6">
              <a
                href="mailto:hello@atelier.in"
                className="inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2.5 text-xs font-semibold text-foreground transition-all hover:bg-ink hover:text-primary-foreground hover:shadow-sm"
              >
                Send Email
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>
            <h4 className="mt-6 text-xs uppercase tracking-widest text-muted-foreground font-semibold">Follow the studio</h4>
            <p className="mt-3 font-display text-2xl leading-tight text-foreground">
              @kgfclothing.in
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              Instagram · X · YouTube
            </p>

          </div>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Hand-printed", "★", "Made to order", "★", "Organic cotton", "★", "Shipped worldwide", "★"];
  return (
    <div className="overflow-hidden border-y border-ink bg-ink py-5 text-primary-foreground">
      <div className="marquee flex w-max gap-12 whitespace-nowrap font-display text-3xl md:text-5xl">
        {[...words, ...words, ...words, ...words].map((w, i) => (
          <span key={i} className="italic">{w}</span>
        ))}
      </div>
    </div>
  );
}

function Collection() {
  return (
    <section id="shop" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">Bestsellers</p>
          <h2 className="font-display text-5xl leading-none md:text-7xl">
            The <em className="italic text-accent">essentials</em>,
            <br /> reimagined.
          </h2>
        </div>
        <a href="#" className="text-sm underline decoration-accent decoration-2 underline-offset-8">
          See all 24 styles →
        </a>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        {products.map((p) => (
          <article key={p.name} className="hover-lift group">
            <div className="relative overflow-hidden rounded-xl bg-cream">
              <img
                src={p.img}
                alt={p.name}
                width={800}
                height={1000}
                loading="lazy"
                className="aspect-[4/5] w-full object-cover transition duration-700 group-hover:scale-105"
              />
              <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1 text-xs uppercase tracking-wider backdrop-blur">
                {p.tag}
              </span>
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <h3 className="font-display text-2xl">{p.name}</h3>
              <p className="font-display text-xl">{formatINR(p.price)}</p>
            </div>
            <p className="text-sm text-muted-foreground">Available in 6 sizes · 8 colorways</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Customize() {
  const colors = [
    { name: "Bone", val: "oklch(0.95 0.018 85)" },
    { name: "Ink", val: "oklch(0.16 0.015 50)" },
    { name: "Ember", val: "oklch(0.62 0.18 38)" },
    { name: "Sage", val: "oklch(0.72 0.06 145)" },
    { name: "Sky", val: "oklch(0.78 0.08 230)" },
    { name: "Citrus", val: "oklch(0.78 0.16 75)" },
  ];
  const [color, setColor] = useState(colors[1]);
  const [size, setSize] = useState("M");
  const [text, setText] = useState("YOUR NAME");

  return (
    <section id="customize" className="bg-ink py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid gap-16 md:grid-cols-2 md:items-center">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.25em] text-primary-foreground/60">The Studio</p>
            <h2 className="font-display text-5xl leading-none md:text-7xl">
              Build it. <em className="italic text-accent">Live preview.</em>
            </h2>
            <p className="mt-6 max-w-md text-primary-foreground/70">
              Pick a base, drop your artwork or type a phrase. We render it on the tee in real time so you can ship with confidence.
            </p>

            <div className="mt-10 space-y-8">
              <div>
                <p className="mb-3 text-xs uppercase tracking-widest text-primary-foreground/60">Color · {color.name}</p>
                <div className="flex flex-wrap gap-3">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => setColor(c)}
                      className={`h-10 w-10 rounded-full border-2 transition ${color.name === c.name ? "border-accent scale-110" : "border-primary-foreground/20"}`}
                      style={{ background: c.val }}
                      aria-label={c.name}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="mb-3 text-xs uppercase tracking-widest text-primary-foreground/60">Size</p>
                <div className="flex flex-wrap gap-2">
                  {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`min-w-12 rounded-full border px-4 py-2 text-sm transition ${size === s ? "border-accent bg-accent text-accent-foreground" : "border-primary-foreground/20 hover:border-primary-foreground/60"}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="mb-3 block text-xs uppercase tracking-widest text-primary-foreground/60">Print text</label>
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value.toUpperCase().slice(0, 18))}
                  className="w-full max-w-sm border-b border-primary-foreground/30 bg-transparent pb-2 font-display text-2xl outline-none focus:border-accent"
                />
              </div>

              <button className="group inline-flex items-center gap-3 rounded-full bg-accent px-7 py-4 text-sm text-accent-foreground transition hover:bg-primary-foreground hover:text-ink">
                Add to bag · {formatINR(1299 + (text.length > 0 ? 200 : 0))}
                <span className="transition group-hover:translate-x-1">→</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <div
              className="relative mx-auto aspect-[4/5] w-full max-w-md rounded-2xl p-10 transition-colors duration-500"
              style={{ background: color.val }}
            >
              <div className="absolute inset-x-12 top-12 bottom-10 rounded-[40%_40%_8%_8%/30%_30%_6%_6%] shadow-inner" style={{ background: color.val, filter: "brightness(0.96)" }} />
              <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-12 text-center">
                <p
                  className="font-display text-4xl leading-none md:text-5xl"
                  style={{ color: color.name === "Ink" ? "oklch(0.97 0.018 85)" : "oklch(0.16 0.015 50)" }}
                >
                  {text || "—"}
                </p>
                <p className="mt-2 text-xs uppercase tracking-widest" style={{ color: color.name === "Ink" ? "oklch(0.97 0.018 85 / 0.6)" : "oklch(0.16 0.015 50 / 0.6)" }}>
                  size {size}
                </p>
              </div>
            </div>
            <p className="mt-4 text-center text-xs uppercase tracking-widest text-primary-foreground/50">
              Live preview · not to scale
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  const steps = [
    ["01", "Design", "Use the studio or upload your own artwork — we'll prep it for print."],
    ["02", "Print", "Hand-pulled water-based inks on heavyweight organic cotton."],
    ["03", "Ship", "Carbon-neutral shipping across India. Free delivery on orders above ₹1,999."],
  ];
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">How it works</p>
      <h2 className="mb-16 max-w-3xl font-display text-5xl leading-none md:text-7xl">
        Three steps from <em className="italic text-accent">idea</em> to wardrobe.
      </h2>
      <div className="grid gap-10 md:grid-cols-3">
        {steps.map(([n, t, d]) => (
          <div key={n} className="border-t border-ink pt-6">
            <p className="font-display text-5xl text-accent">{n}</p>
            <h3 className="mt-6 font-display text-3xl">{t}</h3>
            <p className="mt-3 text-muted-foreground">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  const quotes = [
    ["Best tee I've ever owned. The weight, the fit — chef's kiss.", "Mira K., NYC"],
    ["Designed matching shirts for our entire wedding party in 20 minutes.", "Jonas & Pia"],
    ["The print survived 40 washes and still looks new. Wild.", "Andre P., Berlin"],
  ];
  return (
    <section id="stories" className="bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-3 text-xs uppercase tracking-[0.25em] text-muted-foreground">Worn by 12,000+</p>
        <h2 className="mb-16 font-display text-5xl leading-none md:text-7xl">Reviews from real closets.</h2>
        <div className="grid gap-6 md:grid-cols-3">
          {quotes.map(([q, a]) => (
            <figure key={a} className="rounded-xl bg-background p-8">
              <p className="text-accent">★★★★★</p>
              <blockquote className="mt-4 font-display text-2xl leading-snug">"{q}"</blockquote>
              <figcaption className="mt-6 text-sm text-muted-foreground">— {a}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-24 md:py-32">
      <div className="relative overflow-hidden rounded-3xl bg-ink px-8 py-20 text-center text-primary-foreground md:px-16 md:py-32">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/40 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />
        <p className="relative mb-4 text-xs uppercase tracking-[0.25em] text-primary-foreground/60">Ready when you are</p>
        <h2 className="relative font-display text-6xl leading-[0.95] md:text-8xl">
          Your tee is <em className="italic text-accent">waiting</em>.
        </h2>
        <a
          href="#customize"
          className="relative mt-10 inline-flex items-center gap-3 rounded-full bg-accent px-8 py-4 text-sm text-accent-foreground transition hover:bg-primary-foreground hover:text-ink"
        >
          Open the studio →
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-2">
          <p className="font-display text-3xl">KGF<span className="text-accent"> CLOTHING</span></p>
          <p className="mt-4 max-w-sm text-muted-foreground">
            Custom t-shirts, hand-printed in Tamilnadu. Made to last, designed by you.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Shop</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#shop">Tees</a></li>
            <li><a href="#shop">Hoodies</a></li>
            <li><a href="#customize">Customize</a></li>
            <li><a href="#">Gift cards</a></li>
          </ul>
        </div>
        <div>
          <p className="mb-4 text-xs uppercase tracking-widest text-muted-foreground">Studio</p>
          <ul className="space-y-2 text-sm">
            <li><a href="#process">Process</a></li>
            <li><a href="#stories">Reviews</a></li>
            <li><a href="#">Contact</a></li>
            <li><a href="#">Returns</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-6 text-xs text-muted-foreground">
          <p>© 2026 KGF CLOTHING </p>
          <p>Hand-printed in Tamil nadu, India</p>
        </div>
      </div>
    </footer>
  );
}
