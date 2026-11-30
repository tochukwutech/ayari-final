import { Link } from "@tanstack/react-router";
import { contactDetails, siteLogo } from "@/lib/content";
import { CartDrawer } from "./CartDrawer";
import { useEffect, useState, type ReactNode } from "react";
import { useMember } from "./MemberAuth";
import { Button } from "@/components/ui/button";

const nav = [
  { to: "/about", label: "About" },
  { to: "/what-we-do", label: "What We Do" },
  { to: "/work", label: "Work" },
  { to: "/shop", label: "Shop" },
  { to: "/marketplace", label: "Marketplace" },
  { to: "/announcements", label: "News" },
  { to: "/contact", label: "Contact" },
] as const;

function Logo({ light }: { light: boolean }) {
  const src = light && siteLogo.srcOnDark ? siteLogo.srcOnDark : siteLogo.src;
  if (src) return <img src={src} alt={siteLogo.alt} className="h-8 w-auto md:h-10" />;
  return <>Ayari<span className="text-primary">.</span></>;
}

export function Header({ dark = false }: { dark?: boolean }) {
  const { user } = useMember();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on(); window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  const light = dark && !scrolled && !open;
  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${scrolled || open ? "bg-background/85 backdrop-blur-md border-b" : ""} ${light ? "text-ink-foreground" : "text-foreground"}`}>
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-10">
        <Link to="/" className="font-display text-2xl font-black uppercase tracking-tight leading-none" onClick={() => setOpen(false)}><Logo light={light} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-4 xl:flex">
          {nav.map((n) => (
            <Link key={n.to} to={n.to} className="text-sm opacity-80 transition hover:opacity-100" activeProps={{ className: "opacity-100 underline underline-offset-8 decoration-primary" }}>{n.label}</Link>
          ))}
          {user ? <Link to="/account" className="text-sm font-bold text-primary">Account</Link> : <Link to="/auth" search={{ next: "/account" }} className="text-sm font-bold">Sign in</Link>}
          <CartDrawer />
        </nav>
        <div className="flex items-center gap-5 xl:hidden">
          <CartDrawer />
          <Button variant="ghost" className="eyebrow" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</Button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="max-h-[calc(100dvh-72px)] overflow-y-auto border-t bg-background px-5 pb-10 pt-6 xl:hidden">
          <ul className="space-y-3">
            {[{ to: "/", label: "Home" } as const, ...nav].map((n) => (
              <li key={n.to}><Link to={n.to} onClick={() => setOpen(false)} className="font-display text-3xl font-extrabold">{n.label}</Link></li>
            ))}
          </ul>
          {user ? <Link to="/account" onClick={() => setOpen(false)} className="mt-8 inline-block font-bold text-primary">Account</Link> : <Link to="/auth" search={{ next: "/account" }} onClick={() => setOpen(false)} className="mt-8 inline-block font-bold text-primary">Sign in</Link>}
        </nav>
      )}
    </header>
  );
}

const footerNav = [
  { to: "/marketplace", label: "Marketplace early access" },
  { to: "/apply-vendor", label: "Become a vendor" },
  { to: "/announcements", label: "Announcements" },
  { to: "/work", label: "Work" },
  { to: "/about", label: "About" },
  { to: "/shop", label: "Shop" },
  { to: "/contact", label: "Contact" },
] as const;

export function Footer() {
  const { inquiriesEmail, socials } = contactDetails;
  return (
    <footer className="overflow-hidden bg-ink text-ink-foreground">
      <div className="mx-auto max-w-[96rem] px-5 pt-32 md:px-10 md:pt-56">
        <p className="max-w-xl font-display text-3xl font-extrabold leading-[0.95] tracking-[-0.04em] md:text-5xl">
          Culture, gathered. <span className="text-lavender">Let's make the next room.</span>
        </p>
        <div className="mt-24 grid gap-10 border-t border-ink-foreground/15 pt-8 text-sm sm:grid-cols-2 md:mt-40 lg:grid-cols-4">
          <div>
            <p className="eyebrow opacity-50">Project inquiries</p>
            {inquiriesEmail ? (
              <a href={`mailto:${inquiriesEmail}`} className="mt-3 inline-block hover:text-lavender">{inquiriesEmail}</a>
            ) : (
              <Link to="/contact" className="mt-3 inline-flex items-center gap-2 hover:text-lavender">Start a project</Link>
            )}
          </div>
          <div>
            <p className="eyebrow opacity-50">Social</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              {socials.map((s) => (
                <li key={s.label}>{s.href ? <a href={s.href} target="_blank" rel="noreferrer" className="hover:text-lavender">{s.label}</a> : <span className="opacity-60">{s.label}</span>}</li>
              ))}
            </ul>
          </div>
          <nav aria-label="Footer">
            <p className="eyebrow opacity-50">Pages</p>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1">
              {footerNav.map((n) => <li key={n.to}><Link to={n.to} className="opacity-80 hover:text-lavender hover:opacity-100">{n.label}</Link></li>)}
            </ul>
          </nav>
          <div className="lg:text-right">
            <p className="opacity-50">© {new Date().getFullYear()} Ayari<br />Grown from the Popup Team</p>
            <nav aria-label="Legal" className="mt-4 flex flex-wrap gap-x-5 gap-y-2 lg:justify-end">
              <Link to="/privacy" className="opacity-80 hover:text-lavender hover:opacity-100">Privacy Policy</Link>
              <Link to="/terms" className="opacity-80 hover:text-lavender hover:opacity-100">Terms of Service</Link>
            </nav>
          </div>
        </div>
      </div>
      <Link to="/" aria-label="Ayari — back to home" className="group mt-16 block select-none md:mt-24">
        <span aria-hidden="true" className="-mb-[0.14em] flex justify-center whitespace-nowrap font-display text-[29vw] font-black uppercase leading-[0.8] tracking-[-0.07em]">
          <span>Ay</span>
          <span className="inline-block origin-bottom text-primary transition-transform duration-300 ease-out group-hover:-translate-y-[0.06em] group-hover:-rotate-6 group-focus-visible:-translate-y-[0.06em] group-focus-visible:-rotate-6 motion-reduce:transition-none motion-reduce:group-hover:transform-none">a</span>
          <span>ri</span>
        </span>
      </Link>
    </footer>
  );
}

export function PageShell({ children, darkHeader = false }: { children: ReactNode; darkHeader?: boolean }) {
  return (<><Header dark={darkHeader} /><main>{children}</main><Footer /></>);
}

export function PageIntro({ eyebrow, title, italic, children }: { eyebrow: string; title: string; italic?: string; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden px-5 pb-16 pt-40 md:px-10 md:pt-48">
            <div className="relative mx-auto max-w-7xl">
        <p className="eyebrow text-primary">{eyebrow}</p>
        <h1 className="mt-6 max-w-6xl text-[13vw] md:text-8xl lg:text-[8.5rem]">{title} {italic && <em className="text-violet">{italic}</em>}</h1>
        {children && <div className="mt-8 max-w-2xl text-lg text-muted-foreground">{children}</div>}
      </div>
    </section>
  );
}
