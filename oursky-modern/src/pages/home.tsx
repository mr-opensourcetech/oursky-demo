import { useState } from "react";
import { Link } from "wouter";
import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ScanText,
  ShieldCheck,
} from "lucide-react";
import { base } from "../studio";
import { Gallery } from "./works";
const voices = [
  [
    "Becky Pate",
    "Senior Product Manager, ASOS",
    "Oursky has been great to work with. They provided accurate estimates on the work required and always delivered on time despite the time difference and location. The cross-team communication was always effective.",
  ],
  [
    "Chris Toy",
    "Founder of Bindle & MarketerHire",
    "We worked with Oursky on multiple MVPs of our idea and iterated product through our multi-million venture capital raise. Great job in handling backend refactoring and scalability. Seamless communication (we're in SF). Making HK proud.",
  ],
  [
    "Joel Tse",
    "Senior Product Manager, Club HKT",
    "I partnered with Oursky for our mobile app development and was impressed by their high-quality delivery. Their team provided expert advice and was highly responsible, consistently meeting deadlines with clear communication.",
  ],
  [
    "Hugh Bell",
    "Founder of Cococolors",
    "Simply the best dev shop I have worked with. No need to fly to Silicon Valley, when SV knowledge & approach is right here in Oursky.",
  ],
  [
    "Phoebe Poon",
    "Co-founder & CEO of Liker Land",
    "Oursky's team provided valuable insights and recommendations for our blockchain module, and their expertise was evident in the high-quality work they delivered.",
  ],
];
function Voices() {
  const [i, set] = useState(0);
  const [name, role, text] = voices[i];
  return (
    <section className="wrap section split reveal">
      <h2>Client voices</h2>
      <div>
        <div
          key={i}
          className="in"
          aria-live="polite"
          data-testid="text-testimonial"
        >
          <blockquote>“{text}”</blockquote>
          <div className="mt-8 text-xl font-semibold">{name}</div>
          <p>{role}</p>
        </div>
        <div className="flex items-center gap-4 mt-9">
          <button
            className="circle"
            data-testid="button-prev-quote"
            aria-label="Previous quote"
            onClick={() => set((i + 4) % 5)}
          >
            <ArrowLeft />
          </button>
          <span className="label">0{i + 1} / 05</span>
          <button
            data-testid="button-next-quote"
            className="circle"
            aria-label="Next quote"
            onClick={() => set((i + 1) % 5)}
          >
            <ArrowRight />
          </button>
        </div>
      </div>
    </section>
  );
}
function Brands() {
  return (
    <section className="brands wrap">
      <div className="label">Trusted by leading brands</div>
      <div className="marks" data-testid="text-brands">
        <span className="swire">
          <svg viewBox="0 0 43 36" fill="currentColor">
            <path d="M1 4H42V32H1Z M4 7V29H39V7Z" fillRule="evenodd" />
            <path d="M5 8H38L21.5 18ZM5 28H38L21.5 18Z" />
          </svg>
          Swire
        </span>
        <span>
          <svg viewBox="0 0 40 40">
            <circle cx="20" cy="20" r="20" fill="currentColor" />
            <path
              d="M20 5V35M10 8Q10 20 20 20T30 8M10 32Q10 20 20 20T30 32"
              fill="none"
              stroke="var(--paper)"
              strokeWidth="3"
            />
          </svg>
          MTR
        </span>
        <span className="asos">asos</span>
        <span className="welab">
          We<b>Lab</b>
        </span>
        <span className="reuters">
          <svg viewBox="0 0 44 44">
            {[10, 14, 18].map((r, j) => (
              <circle
                key={r}
                cx="22"
                cy="22"
                r={r}
                stroke="currentColor"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`0.1 ${(r * Math.PI * 2) / (13 + j * 5) - 0.1}`}
              />
            ))}
          </svg>
          REUTERS
        </span>
        <span className="philips">PHILIPS</span>
      </div>
    </section>
  );
}
export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="sky">
          <img
            src={base + "0.jpg"}
            alt="An amber sun floats above a stairway in the clouds"
            fetchPriority="high"
          />
        </div>
        <div className="wrap">
          <h1 data-testid="text-hero">
            Build it right
            <br />
            <span className="blue">the first time.</span>
          </h1>
          <p>
            Oursky is a global digital product studio building award-winning
            mobile apps, scalable web platforms, and AI systems.
          </p>
          <div className="actions">
            <Link href="/works" className="btn" data-testid="link-work">
              View our work <ArrowRight />
            </Link>
            <Link
              href="/services"
              className="textlink"
              data-testid="link-services"
            >
              Our services <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>
      <Brands />
      <section className="section wrap reveal">
        <div className="heading row">
          <h2>Selected works</h2>
          <Link
            className="textlink blue"
            href="/works"
            data-testid="link-all-work"
          >
            All projects <ArrowRight />
          </Link>
        </div>
        <Gallery short />
      </section>
      <section className="panel">
        <div className="wrap section split reveal">
          <div>
            <h2>Our products</h2>
            <p className="mt-6">
              Built and run by the same team that works on your product.
            </p>
          </div>
          <div>
            {[
              [
                "FormX",
                "Automate document workflows with AI agents.",
                "formx.ai",
              ],
              [
                "Authgear",
                "Secure single sign-on for frontline workers and customers.",
                "authgear.com",
              ],
            ].map(([name, desc, url], i) => (
              <a
                href={"https://" + url}
                target="_blank"
                rel="noopener noreferrer"
                className="entry row"
                data-testid={"link-" + name}
                key={name}
              >
                <span
                  className="symbol"
                  style={{ background: i ? "#184ada" : "#0c786b" }}
                >
                  {i ? <ShieldCheck /> : <ScanText />}
                </span>
                <div className="flex-1">
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </div>
                <ArrowUpRight size={26} />
              </a>
            ))}
          </div>
        </div>
      </section>
      <Voices />
    </>
  );
}
