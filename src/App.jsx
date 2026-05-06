import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Archive,
  ArrowRight,
  BadgeCheck,
  BedDouble,
  ChevronRight,
  Clock3,
  DraftingCompass,
  Gem,
  Hammer,
  LayoutGrid,
  MapPin,
  Menu,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  Star,
  Tv,
  X,
} from "lucide-react";

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    title: "Modular Kitchens",
    description:
      "Smart, elegant kitchens designed for effortless cooking, efficient storage, and a premium finish.",
    image:
      "https://unsplash.com/photos/OVQqxYg3Az8/download?force=true&w=1200",
    icon: LayoutGrid,
  },
  {
    title: "Designer TV Units",
    description:
      "Feature walls and entertainment units that elevate the visual heart of your living room.",
    image:
      "https://unsplash.com/photos/NqIScyTd3NQ/download?force=true&w=1200",
    icon: Tv,
  },
  {
    title: "Premium Wardrobes & Cupboards",
    description:
      "Tailored storage systems with clean lines, premium laminates, and smooth organization.",
    image:
      "https://unsplash.com/photos/miyx7TMnxy4/download?force=true&w=1200",
    icon: Archive,
  },
  {
    title: "Luxury Beds",
    description:
      "Warm, refined bed designs that balance comfort, sophistication, and functional detailing.",
    image:
      "https://unsplash.com/photos/v6iTdvOQsW4/download?force=true&w=1200",
    icon: BedDouble,
  },
  {
    title: "Handcrafted Pooja Ghar",
    description:
      "Graceful, handcrafted temple units shaped with thoughtful materials and spiritual warmth.",
    image:
      "https://unsplash.com/photos/yqqiAjHypKs/download?force=true&w=1200",
    icon: Sparkles,
  },
  {
    title: "Furniture Repairing",
    description:
      "Careful restoration, refinishing, and upgrades that bring cherished furniture back to life.",
    image:
      "https://unsplash.com/photos/oW4mPEcgdEc/download?force=true&w=1200",
    icon: Hammer,
  },
  {
    title: "Interior Consulting",
    description:
      "Expert layout, material, and styling guidance grounded in 25 years of practical experience.",
    image:
      "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    icon: DraftingCompass,
  },
];

const stats = [
  {
    value: "25+",
    label: "Years Experience",
    icon: Clock3,
  },
  {
    value: "Lifetime",
    label: "Warranty Promise",
    icon: ShieldCheck,
  },
];

const trustPoints = [
  {
    title: "Family-led craftsmanship",
    description:
      "A trusted local business known for consistency, honest timelines, and premium execution.",
    icon: BadgeCheck,
  },
  {
    title: "Luxury without excess",
    description:
      "Minimalist aesthetics, warm materials, and detail-oriented finishes designed to feel timeless.",
    icon: Gem,
  },
  {
    title: "Personalized project guidance",
    description:
      "From first concept to final installation, every decision is shaped around your space and needs.",
    icon: Star,
  },
];

const serviceOptions = services.map((service) => service.title);

const heroImage =
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1600&q=80";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

const defaultForm = {
  name: "",
  phone: "",
  service: serviceOptions[0],
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [formData, setFormData] = useState(defaultForm);
  const [status, setStatus] = useState("idle");

  const handleFormChange = (event) => {
    const { name, value } = event.target;
    setStatus("idle");
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const sanitizedPhone = formData.phone.replace(/\D/g, "");
    if (sanitizedPhone.length < 10) {
      setStatus("invalid");
      return;
    }

    // Route the quote request through WhatsApp so the static Vercel deploy works without a backend.
    const message = `Hello Infinity Kitchen's and interiors, my name is ${formData.name}. I would like a free quote for ${formData.service}. You can reach me at ${sanitizedPhone}.`;
    const whatsappUrl = `https://wa.me/919112030500?text=${encodeURIComponent(message)}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setStatus("success");
    setFormData(defaultForm);
  };

  return (
    <div className="min-h-screen bg-charcoal text-white">
      <header className="sticky top-0 z-50">
        <div className="section-shell pt-4">
          <nav className="glass-nav">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-gold/10 text-lg font-semibold text-gold">
                IK
              </div>
              <div>
                <p className="font-heading text-xl leading-none text-mist">
                  Infinity Kitchen&apos;s
                </p>
                <p className="text-xs uppercase tracking-[0.28em] text-white/60">
                  and interiors
                </p>
              </div>
            </a>

            <div className="hidden items-center gap-8 lg:flex">
              {navigation.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-white/70 transition hover:text-gold"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <div className="hidden items-center gap-4 lg:flex">
              <a href="tel:9112030500" className="contact-chip">
                <PhoneCall className="h-4 w-4" />
                9112030500
              </a>
              <a href="#contact" className="cta-primary">
                Get Free Quote
              </a>
            </div>

            <button
              type="button"
              className="inline-flex items-center justify-center rounded-full border border-white/10 p-3 text-white/80 transition hover:border-gold/50 hover:text-gold lg:hidden"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </nav>

          <AnimatePresence>
            {menuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="panel mt-3 flex flex-col gap-4 px-5 py-5 lg:hidden"
              >
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className="text-sm font-medium text-white/80"
                    onClick={() => setMenuOpen(false)}
                  >
                    {item.label}
                  </a>
                ))}
                <a href="tel:9112030500" className="contact-chip justify-center">
                  <PhoneCall className="h-4 w-4" />
                  Call 9112030500
                </a>
                <a href="#contact" className="cta-primary justify-center" onClick={() => setMenuOpen(false)}>
                  Get Free Quote
                </a>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <main>
        <section id="home" className="relative isolate overflow-hidden">
          <img
            src={heroImage}
            alt="Luxury modular kitchen interior"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(15,15,15,0.45),rgba(15,15,15,0.88)_42%,rgba(26,26,26,1)_100%)]" />
          <div className="absolute inset-0 bg-gold-radial opacity-90" />

          <div className="section-shell relative grid min-h-[calc(100vh-5rem)] items-center gap-14 py-16 lg:grid-cols-[1.1fr_0.9fr] lg:py-24">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-3xl"
            >
              <span className="eyebrow">25 Years of Trust | Lifetime Warranty</span>
              <motion.h1
                custom={1}
                variants={fadeUp}
                className="mt-6 max-w-3xl font-heading text-5xl leading-none text-mist sm:text-6xl lg:text-7xl"
              >
                25 Years of Excellence.
                <span className="mt-3 block text-gold">Crafted for modern homes.</span>
              </motion.h1>
              <motion.p
                custom={2}
                variants={fadeUp}
                className="mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg"
              >
                Infinity Kitchen&apos;s and interiors designs premium kitchens, wardrobes,
                TV units, pooja ghar, custom beds, and more with a clean aesthetic,
                lasting build quality, and family-business trust.
              </motion.p>

              <motion.div
                custom={3}
                variants={fadeUp}
                className="mt-10 flex flex-col gap-4 sm:flex-row"
              >
                <a href="#contact" className="cta-primary">
                  Get Free Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href="#services" className="cta-secondary">
                  Explore Services
                </a>
              </motion.div>

              <motion.div
                custom={4}
                variants={fadeUp}
                className="mt-10 flex flex-wrap items-center gap-6 text-sm text-white/70"
              >
                <div className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-gold" />
                  Custom-built premium interiors
                </div>
                <div className="inline-flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-gold" />
                  Lifetime warranty promise
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className="panel relative overflow-hidden p-6 sm:p-8"
            >
              <div className="absolute inset-0 bg-mesh-dark opacity-70" />
              <div className="relative">
                <p className="text-sm uppercase tracking-[0.26em] text-gold/80">
                  Signature promise
                </p>
                <h2 className="mt-4 font-heading text-3xl text-mist sm:text-4xl">
                  Premium interiors that feel calm, rich, and lived-in from day one.
                </h2>
                <div className="mt-8 space-y-4">
                  {[
                    "Tailored designs for kitchens, bedrooms, living rooms, and sacred spaces.",
                    "A practical, family-run process with transparent communication.",
                    "Detail-first execution focused on durability, finish quality, and comfort.",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 px-4 py-4"
                    >
                      <ChevronRight className="mt-0.5 h-5 w-5 text-gold" />
                      <p className="text-sm leading-7 text-white/70">{item}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a href="tel:9112030500" className="contact-chip justify-center">
                    <PhoneCall className="h-4 w-4" />
                    9112030500
                  </a>
                  <a href="tel:7030740703" className="contact-chip justify-center">
                    <PhoneCall className="h-4 w-4" />
                    7030740703
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section className="section-shell -mt-8 pb-8 sm:-mt-12 lg:-mt-16">
          <div className="grid gap-4 md:grid-cols-2">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  className="panel flex items-center gap-4 px-5 py-6 sm:px-8"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold shadow-gold">
                    <Icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-heading text-3xl text-mist sm:text-4xl">{stat.value}</p>
                    <p className="text-sm uppercase tracking-[0.24em] text-white/60">
                      {stat.label}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="services" className="section-shell py-16 sm:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="eyebrow justify-center">Our Services</span>
            <h2 className="mt-6 font-heading text-4xl text-mist sm:text-5xl">
              Bespoke interiors shaped around how your family lives.
            </h2>
            <p className="mt-5 text-base leading-8 text-white/70">
              Every category is handled with premium finishes, practical planning, and a
              minimalist design language that feels refined without losing warmth.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.05, duration: 0.55 }}
                  className="service-card group"
                >
                  <div className="relative h-60 overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgba(15,15,15,0.84))]" />
                    <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-gold/30 bg-charcoal/60 text-gold backdrop-blur-md">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="font-heading text-3xl text-mist">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-white/70">
                      {service.description}
                    </p>
                    <a
                      href="#contact"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gold transition group-hover:translate-x-1"
                    >
                      Request quote
                      <ArrowRight className="h-4 w-4" />
                    </a>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </section>

        <section id="why-us" className="section-shell py-8 sm:py-12">
          <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial={{ opacity: 0, x: -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.7 }}
              className="panel overflow-hidden p-8 sm:p-10"
            >
              <span className="eyebrow">Why Choose Us</span>
              <h2 className="mt-6 font-heading text-4xl text-mist sm:text-5xl">
                A premium finish built on trust, not trends.
              </h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/70">
                We combine custom design thinking with practical execution, so every kitchen,
                wardrobe, bed, or TV unit looks elevated and performs beautifully for years.
              </p>
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="font-heading text-4xl text-gold">25+</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/60">
                    Years of local trust
                  </p>
                </div>
                <div className="rounded-3xl border border-white/10 bg-white/5 p-5">
                  <p className="font-heading text-4xl text-gold">7</p>
                  <p className="mt-2 text-sm uppercase tracking-[0.22em] text-white/60">
                    Signature service lines
                  </p>
                </div>
              </div>
            </motion.div>

            <div className="grid gap-4">
              {trustPoints.map((point, index) => {
                const Icon = point.icon;

                return (
                  <motion.div
                    key={point.title}
                    initial={{ opacity: 0, x: 24 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ delay: index * 0.08, duration: 0.6 }}
                    className="panel flex gap-4 p-6 sm:p-7"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-gold/30 bg-gold/10 text-gold">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="font-heading text-3xl text-mist">{point.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-white/70">
                        {point.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="contact" className="section-shell py-16 sm:py-20">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65 }}
              className="panel p-8 sm:p-10"
            >
              <span className="eyebrow">Contact Us</span>
              <h2 className="mt-6 font-heading text-4xl text-mist sm:text-5xl">
                Let&apos;s plan your next space with clarity and confidence.
              </h2>
              <p className="mt-5 text-base leading-8 text-white/70">
                Share your details and preferred service. We&apos;ll redirect the request to
                WhatsApp so your quote inquiry reaches the business immediately.
              </p>

              <div className="mt-8 space-y-4">
                <a href="tel:9112030500" className="info-row">
                  <PhoneCall className="h-5 w-5 text-gold" />
                  <span>9112030500</span>
                </a>
                <a href="tel:7030740703" className="info-row">
                  <PhoneCall className="h-5 w-5 text-gold" />
                  <span>7030740703</span>
                </a>
                <div className="info-row">
                  <MapPin className="h-5 w-5 text-gold" />
                  <span>Address placeholder, Pune, Maharashtra</span>
                </div>
              </div>
            </motion.div>

            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: 0.1, duration: 0.65 }}
              onSubmit={handleSubmit}
              className="panel p-6 sm:p-8"
            >
              <div className="grid gap-5">
                <div>
                  <label htmlFor="name" className="form-label">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={formData.name}
                    onChange={handleFormChange}
                    placeholder="Enter your full name"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="form-label">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={formData.phone}
                    onChange={handleFormChange}
                    placeholder="Enter your phone number"
                    className="input-field"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="form-label">
                    Service Type
                  </label>
                  <select
                    id="service"
                    name="service"
                    value={formData.service}
                    onChange={handleFormChange}
                    className="input-field"
                  >
                    {serviceOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="cta-primary w-full justify-center">
                  Submit & Open WhatsApp
                  <MessageCircle className="h-4 w-4" />
                </button>

                {status === "invalid" ? (
                  <p className="rounded-2xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-sm text-rose-200">
                    Please enter a valid phone number with at least 10 digits.
                  </p>
                ) : null}

                {status === "success" ? (
                  <p className="rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-200">
                    Your details were prepared successfully. WhatsApp should open in a new tab.
                  </p>
                ) : null}
              </div>
            </motion.form>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-ink/60">
        <div className="section-shell grid gap-8 py-10 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <p className="font-heading text-3xl text-mist">
              Infinity Kitchen&apos;s and interiors
            </p>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-white/60">
              25 Years of Trust | Lifetime Warranty. Premium modular kitchens, wardrobes,
              TV units, beds, pooja ghar, furniture repairing, and interior consulting.
            </p>
          </div>
          <div className="space-y-2 text-sm text-white/60">
            <p>Phone: 9112030500 / 7030740703</p>
            <p>Address: Address placeholder, Pune, Maharashtra</p>
          </div>
        </div>
      </footer>

      <a
        href="https://wa.me/919112030500"
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-3 rounded-full border border-emerald-300/20 bg-emerald-500 px-5 py-3 text-sm font-semibold text-white shadow-2xl transition hover:-translate-y-1 hover:bg-emerald-400"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">WhatsApp Us</span>
      </a>
    </div>
  );
}

export default App;
