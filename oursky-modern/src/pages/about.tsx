import { base, cities } from "../studio";
const team = [
  ["Ben Cheng", "CEO"],
  ["Rick Mak", "CTO"],
  ["Roy Yuen", "COO"],
  ["Frank Lam", "Head of Innovation"],
  ["Joyz Ng", "Lead of QA"],
  ["May Yeung", "Lead of Consultant"],
  ["Adele Yeung", "Lead of Accounts"],
];
export default function About() {
  return (
    <>
      <section className="wrap section">
        <div className="label mb-6">About Oursky / Since 2009</div>
        <h1>
          All we care is
          <br />
          the <span className="blue">Code and UX.</span>
        </h1>
        <p className="intro">
          We started in Hong Kong in 2009 with a simple idea: the code behind a
          product deserves as much care as the experience people see.
        </p>
      </section>
      <img
        src={base + "9.jpg"}
        alt="Hong Kong’s Victoria Harbour"
        className="w-full object-cover h-[36vw] min-h-64"
      />
      <section className="wrap section reveal">
        <div className="split">
          <h2>One global studio</h2>
          <div>
            <p>
              Today our makers work across {cities.slice(0, -1).join(", ")} and
              Canada. We partner with ambitious startups and NASDAQ-listed
              enterprises, and build our own products, FormX and Authgear.
            </p>
            <p className="mt-5">
              Our clients include Standard Chartered, Axiata, Pacific Place,
              Socket Mobile, Tata Communications, HKTDC, Milwaukee, LikeCoin and
              K11.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-t pt-10 mt-16">
          {[
            ["223+", "Projects shipped"],
            ["70+", "Makers"],
            ["3.7M+", "Users on a single app"],
            ["5+", "App Store & Play Store features"],
          ].map(([n, label], i) => (
            <div key={label} data-testid={"text-stat-" + i}>
              <h2 className="blue mb-3">{n}</h2>
              <p>{label}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="panel">
        <div className="wrap section split reveal">
          <h2>Leadership</h2>
          <div>
            {team.map(([name, role]) => (
              <div className="entry row flex-wrap" key={name}>
                <h3>{name}</h3>
                <p className="!mt-0">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
