import { motion } from "framer-motion";
import { CalendarDays, CreditCard, Search, ShieldCheck, Sparkles, Timer, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import PageTransition from "@/components/PageTransition";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const categories = [
  { name: "Salon", emoji: "💇" },
  { name: "Home Cleaning", emoji: "🏠" },
  { name: "Electrician", emoji: "⚡" },
  { name: "AC Repair", emoji: "❄️" },
  { name: "Plumbing", emoji: "🔧" },
  { name: "Car Wash", emoji: "🚗" },
];

const floatingIcons = [Wrench, Sparkles, ShieldCheck];

export default function Landing() {
  return (
    <PageTransition>
      <section className="overflow-hidden rounded-3xl bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-500 p-6 text-white shadow-soft md:p-12">
        <div className="relative grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-4 inline-flex items-center rounded-full bg-white/20 px-4 py-1 text-xs font-semibold uppercase tracking-wide">
              India&apos;s Fastest Home Service Booking
            </p>
            <h1 className="text-4xl font-extrabold leading-tight md:text-5xl">
              Book Trusted Home Services - Instantly
            </h1>
            <p className="mt-4 max-w-xl text-base text-indigo-100 md:text-lg">
              From salon to repairs, find verified professionals near you.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/services">
                <Button className="bg-white text-indigo-700 hover:bg-indigo-50">Browse Services</Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" className="border-white/60 bg-white/10 text-white hover:bg-white/20">
                  How it works
                </Button>
              </a>
            </div>
          </div>

          <div className="relative rounded-2xl border border-white/25 bg-white/10 p-5 backdrop-blur">
            <div className="grid gap-3 md:grid-cols-[1fr_1fr_auto]">
              <select className="h-11 rounded-xl border border-white/30 bg-white/20 px-3 text-sm text-white outline-none">
                <option className="text-slate-900">All Categories</option>
                {categories.map((category) => (
                  <option key={category.name} className="text-slate-900">
                    {category.name}
                  </option>
                ))}
              </select>
              <Input
                placeholder="Enter location"
                className="border-white/30 bg-white/20 text-white placeholder:text-indigo-100"
              />
              <Button className="bg-white text-indigo-700 hover:bg-indigo-50">
                <Search className="mr-2 h-4 w-4" /> Search
              </Button>
            </div>

            {floatingIcons.map((Icon, index) => (
              <motion.div
                key={index}
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3 + index, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -right-5 top-6 rounded-xl bg-white/25 p-3"
                style={{ top: `${20 + index * 30}%` }}
              >
                <Icon className="h-5 w-5" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">Service Categories</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
          {categories.map((category) => (
            <div
              key={category.name}
              className="group rounded-2xl border bg-white p-4 transition duration-200 hover:-translate-y-1 hover:shadow-soft dark:bg-slate-900"
            >
              <div className="mb-3 inline-flex rounded-xl bg-gradient-to-r from-primary/20 to-accent/20 p-3 text-2xl">
                {category.emoji}
              </div>
              <h3 className="font-semibold">{category.name}</h3>
              <Link to="/services" className="mt-2 block text-sm text-primary group-hover:underline">
                View Services
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="mt-14 rounded-3xl border bg-white p-6 dark:bg-slate-900 md:p-10">
        <h2 className="text-2xl font-bold">How It Works</h2>
        <div className="relative mt-8 grid gap-6 md:grid-cols-3">
          <div className="hidden md:block absolute left-[18%] right-[18%] top-10 border-t border-dashed border-slate-300" />
          {[
            {
              icon: Search,
              title: "Choose Service",
              desc: "Find the right expert in seconds.",
            },
            {
              icon: CalendarDays,
              title: "Pick a Slot",
              desc: "Select your preferred date and time.",
            },
            {
              icon: CreditCard,
              title: "Pay & Confirm",
              desc: "Secure checkout and instant booking.",
            },
          ].map((step, index) => (
            <div key={step.title} className="relative rounded-2xl border p-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-white">
                {index + 1}
              </span>
              <step.icon className="mt-3 h-6 w-6 text-primary" />
              <h3 className="mt-3 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {[
          ["Verified Pros", "Background-checked professionals every time."],
          ["Instant Booking", "Book in under a minute with live slots."],
          ["Secure Payments", "Industry-standard encrypted checkout."],
          ["24/7 Support", "Get quick help through our support team."],
        ].map(([title, desc]) => (
          <div key={title} className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{desc}</p>
          </div>
        ))}
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold">What Customers Say</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            ["AP", "Very smooth booking flow and top quality service."],
            ["RK", "Technician arrived on time and fixed everything quickly."],
            ["MS", "Loved the transparency in pricing and support."],
          ].map(([initials, text]) => (
            <div key={initials} className="rounded-2xl border bg-white p-5 dark:bg-slate-900">
              <p className="text-amber-500">★★★★★</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{text}</p>
              <div className="mt-4 flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
                  {initials}
                </span>
                <span className="text-sm font-medium">Verified User</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-12 rounded-3xl bg-slate-900 p-8 text-white">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="text-2xl font-bold">Ready to book your next service?</h3>
            <p className="mt-1 text-sm text-slate-300">Find trusted professionals near you in a few taps.</p>
          </div>
          <Link to="/services">
            <Button className="bg-accent text-slate-900 hover:brightness-110">Explore Services</Button>
          </Link>
        </div>
      </section>
    </PageTransition>
  );
}
