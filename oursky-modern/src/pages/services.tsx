import { Link } from "wouter";
import { ArrowRight } from "lucide-react";
const capabilities = [
  [
    "Software & mobile app development",
    "We build native iOS and Android apps, cross-platform experiences and web platforms. Our engineers work with your team from the first prototype to production releases.",
  ],
  [
    "Backend & microservices",
    "From a single API to distributed services handling 10,000+ requests per second, we design infrastructure around real traffic, reliability and operating costs.",
  ],
  [
    "Artificial intelligence",
    "We build AI agents, connect language models to your data and fine-tune LLMs. We evaluate them against real examples from your workflow.",
  ],
  [
    "UI/UX design & usability testing",
    "We map user journeys, prototype the critical screens and test them with people before committing to a build.",
  ],
  [
    "Quality assurance & code quality",
    "Code reviews, automated tests and hands-on device testing catch regressions early. We make the code easy for the next engineer to understand.",
  ],
];
export default function Services() {
  return (
    <>
      <section className="section wrap">
        <h1>
          Our <span className="blue">services.</span>
        </h1>
        <p className="intro">
          Engineering excellence is the baseline here. Designers, engineers and
          testers work together from day one.
        </p>
      </section>
      <section className="wrap">
        {capabilities.map(([title, text], i) => (
          <div
            className="entry reveal grid md:grid-cols-[7%_39%_1fr] gap-5 md:py-12"
            key={title}
          >
            <span className="label blue">0{i + 1}</span>
            <h3>{title}</h3>
            <p className="!mt-0">{text}</p>
          </div>
        ))}
      </section>
      <section className="wrap section split reveal">
        <div>
          <h2>Our stack</h2>
          <Link
            href="/works"
            className="textlink mt-7 blue"
            data-testid="link-work"
          >
            See our work <ArrowRight />
          </Link>
        </div>
        <div className="chips">
          {"Swift,Kotlin,React Native,Flutter,React,TypeScript,Go,Python,FastAPI,Kubernetes,Terraform,OpenAI,LangChain"
            .split(",")
            .map((t) => (
              <span key={t}>{t}</span>
            ))}
        </div>
      </section>
    </>
  );
}
