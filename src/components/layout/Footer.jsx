import Link from "next/link";
import Icon from "@/components/Icon";
import { contactEmail, socialLinks } from "@/data/site";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-foot">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <Link className="brand" href="/">
              Desmosome<small>Health Technology & Research</small>
            </Link>
            <p className="mt-2">
              Evidence systems for consequential work. Applied research, publishing and
              institutional positioning delivered with rigor, speed and accountability.
            </p>
            <NewsletterForm />
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li>
                <Link href="/services">Services</Link>
              </li>
              <li>
                <Link href="/impacts">Impact</Link>
              </li>
              <li>
                <Link href="/partners">Partners</Link>
              </li>
              <li>
                <Link href="/repository">Repository & Reports</Link>
              </li>
              <li>
                <Link href="/journal">Journal</Link>
              </li>
              <li>
                <Link href="/testimonials">Testimonials</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Company</h4>
            <ul>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/leadership">Leadership & Researchers</Link>
              </li>
              <li>
                <Link href="/contact">Initiate a project</Link>
              </li>
              <li>
                <Link href="/partners">Partner with us</Link>
              </li>
            </ul>
          </div>
          <div>
            <h4>Research enquiries</h4>
            <p className="mb-0">
              <a className="mail" href={`mailto:${contactEmail}`}>
                {contactEmail}
              </a>
            </p>
            <p
              className="mb-0 mt-2"
              style={{
                fontSize: 13,
              }}
            >
              Ethical research practice · Transparent methods · Confidential project handling ·
              Evidence provenance maintained
            </p>
            <div className="foot-social-block">
              <h4>Follow</h4>
              <ul className="foot-social">
                {socialLinks.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${social.label} — ${social.handle}`}
                    >
                      <Icon path={social.icon} size={16} strokeWidth={1.8} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="foot-base">
          <span>© {currentYear} Desmosome. Health Technology & Research.</span>
          <span className="links">
            <Link href="/privacy">Privacy</Link>
            <Link href="/ethics">Research ethics</Link>
            <Link href="/accessibility">Accessibility</Link>
            <a href="#top">Top</a>
          </span>
        </div>
      </div>
    </footer>
  );
}
