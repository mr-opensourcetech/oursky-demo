import { useRef, useState } from "react";
import { ArrowUpRight, X, ArrowRight } from "lucide-react";
import { base } from "../studio";
const projects = [
  [
    "Cornerstone",
    "An EV charging network platform",
    "Web,Mobile,IoT",
    "A driver needs to know more than where the closest charger is. Is it available, and how do they get connected?",
    "We brought charger discovery and the charging session into a single experience, connecting the network’s physical hardware to a map drivers can understand at a glance.",
  ],
  [
    "MTR Mobile",
    "A smoother commute for millions",
    "Mobile",
    "Millions of daily commuters rely on Hong Kong’s rail network. At rush hour, there’s little room for a confusing interface.",
    "We streamlined the mobile experience around intent: planning a journey, finding a station and checking travel information on the move.",
  ],
  [
    "Palace",
    "A fitness marketplace in your pocket",
    "Mobile",
    "Discovering a class is only the first step. Schedules, locations and availability all shape the decision to book.",
    "We connected browsing and booking in a mobile marketplace that lets people compare fitness options and find a session that fits their day.",
  ],
  [
    "SWRM / GreenSwrm",
    "A digital guide to sustainable living",
    "Web,Mobile",
    "The environmental cost of a daily purchase can be hard to see. GreenSwrm wanted to make it tangible.",
    "We translated sustainability data into a digital experience that helps people understand their footprint and choose practical changes.",
  ],
  [
    "Jamn PLAYER",
    "A new chapter for an Apple award-winning music app",
    "Mobile",
    "Musicians need to see where a song is going without losing their place as they play.",
    "We worked on the next iteration of Jamn, bringing chords and playback together in a focused interface built around the rhythm of practice.",
  ],
  [
    "Lavatools / Carbon Lite",
    "A Bluetooth companion for connected devices",
    "Mobile,IoT",
    "Cooking is hands-on. A connected thermometer needs to communicate with a phone without demanding constant attention.",
    "Our mobile apps pair with the hardware over Bluetooth and turn sensor readings into clear temperature feedback for the cook.",
  ],
  [
    "HL Insurance",
    "A mobile-first approach to insurance",
    "Mobile,Web",
    "How can an insurer help a generation of mobile-first customers navigate complex coverage decisions?",
    "We broke the experience into smaller decisions with a clear hierarchy for plan details and next steps on a small screen.",
  ],
  [
    "Wilson Parking",
    "A digital rethink of city parking",
    "Mobile",
    "Parking in a busy city means making quick decisions about location, access and cost.",
    "We helped Wilson Parking refresh its mobile apps, bringing the information drivers need to the foreground as part of a wider digital transformation.",
  ],
];
export function Gallery({ short = false }: { short?: boolean }) {
  const [filter, setFilter] = useState("All"),
    [id, setId] = useState(0),
    ref = useRef<HTMLDialogElement>(null);
  const list = projects.filter((item, i) =>
    short ? i < 2 : filter === "All" || item[2].includes(filter),
  );
  const [name, summary, tags, challenge, solution] = list[id] || list[0];
  return (
    <>
      {!short && (
        <div className="chips mb-10">
          {["All", "Mobile", "Web", "IoT"].map((f) => (
            <button
              key={f}
              data-testid={"filter-" + f}
              aria-pressed={filter === f}
              onClick={() => {
                setId(0);
                setFilter(f);
              }}
            >
              {f}
            </button>
          ))}
        </div>
      )}
      <div className="pairs">
        {list.map((item, i) => {
          const num = projects.indexOf(item) + 1;
          return (
            <button
              data-testid={"button-project-" + num}
              key={num}
              className="case in"
              onClick={() => {
                setId(i);
                ref.current?.showModal();
                ref.current?.scrollTo(0, 0);
              }}
            >
              <span className="frame">
                <img loading="lazy" alt="" src={base + num + ".jpg"} />
              </span>
              <div className="row">
                <h3>{item[0]}</h3>
                <ArrowUpRight size={28} />
              </div>
              <p>{item[1]}</p>
            </button>
          );
        })}
      </div>
      <dialog
        aria-label="Project details"
        ref={ref}
        onClick={(e) => {
          if (e.target === ref.current) ref.current?.close();
        }}
      >
        <article className="relative" key={name}>
          <button
            className="circle"
            data-testid="button-close"
            aria-label="Close project"
            onClick={() => ref.current?.close()}
          >
            <X />
          </button>
          <img
            src={base + (projects.indexOf(list[id] || list[0]) + 1) + ".jpg"}
            alt=""
          />
          <div className="p-6 md:p-10 space-y-5">
            <div className="label">{tags.split(",").join(" / ")}</div>
            <h2 data-testid="text-project">{name}</h2>
            <strong className="block">{summary}</strong>
            <p>{challenge}</p>
            <p>{solution}</p>
            <button
              className="textlink blue"
              data-testid="button-next-project"
              onClick={() => {
                setId((id + 1) % list.length);
                ref.current?.scrollTo(0, 0);
              }}
            >
              Next project <ArrowRight />
            </button>
          </div>
        </article>
      </dialog>
    </>
  );
}
export default function Works() {
  return (
    <div className="section wrap">
      <h1 className="heading">
        Selected <span className="blue">works.</span>
      </h1>
      <Gallery />
    </div>
  );
}
