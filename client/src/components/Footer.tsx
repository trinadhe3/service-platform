import { Facebook, Instagram, Twitter } from "lucide-react";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-950/70">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <h3 className="text-xl font-bold text-primary">ServiceBook</h3>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">
            Trusted home services at your fingertips, from everyday needs to urgent repairs.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-3 text-sm">
          <Link to="/" className="hover:text-primary">
            About
          </Link>
          <Link to="/services" className="hover:text-primary">
            Services
          </Link>
          <a href="#" className="hover:text-primary">
            Contact
          </a>
          <a href="#" className="hover:text-primary">
            Privacy
          </a>
        </div>
        <div className="flex items-start gap-2">
          {[Twitter, Instagram, Facebook].map((Icon, index) => (
            <button
              key={index}
              className="rounded-xl border border-slate-200 p-2 hover:border-primary hover:text-primary dark:border-slate-700"
            >
              <Icon className="h-4 w-4" />
            </button>
          ))}
        </div>
      </div>
    </footer>
  );
}
