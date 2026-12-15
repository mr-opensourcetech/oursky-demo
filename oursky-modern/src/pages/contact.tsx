import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Form,
  FormControl,
  FormItem,
  FormField,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { ArrowUpRight, Check } from "lucide-react";
import { cities } from "../studio";
const fields = {
  name: "Your name",
  email: "Email address",
  company: "Company (optional)",
  project: "Project type",
  message: "Tell us about your project",
};
const types = [
  "Mobile app",
  "Web platform",
  "AI & automation",
  "Backend & infrastructure",
  "UI/UX design",
  "Quality assurance",
  "Other",
];
export default function Contact() {
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      company: "",
      project: "",
      message: "",
    },
  });
  const [draft, setDraft] = useState("");
  return (
    <section className="wrap section">
      <h1 className="heading">
        Let’s <span className="blue">talk.</span>
      </h1>
      <div className="split">
        <aside>
          <p>
            Have an idea or a project in mind? Tell us where you want to take
            it.
          </p>
          <a
            data-testid="link-email"
            className="textlink blue mt-6 !text-xl"
            href="mailto:hello@oursky.com"
          >
            hello@oursky.com <ArrowUpRight />
          </a>
          <div className="label mt-12 mb-3">Our studios</div>
          <p>{cities.join(" · ")}</p>
        </aside>
        {draft ? (
          <div
            role="status"
            className="panel in p-8 md:p-12 rounded-2xl space-y-6"
            data-testid="status-confirmation"
          >
            <div className="symbol">
              <Check />
            </div>
            <h3>
              Thanks for reaching out — we aim to get back to you within 2
              business days.
            </h3>
            <p>
              Your email draft is ready. Send it in your email app to complete
              your inquiry.
            </p>
            <div className="actions">
              <a href={draft} className="btn" data-testid="link-draft">
                Open email app <ArrowUpRight />
              </a>
              <button
                className="textlink"
                data-testid="button-edit"
                onClick={() => setDraft("")}
              >
                Edit inquiry
              </button>
            </div>
          </div>
        ) : (
          <Form {...form}>
            <form
              noValidate
              className="grid gap-8 md:grid-cols-2"
              onSubmit={form.handleSubmit(
                ({ name, email, company, project, message }) => {
                  const url = `mailto:hello@oursky.com?subject=${encodeURIComponent(project + " inquiry from " + name)}&body=${encodeURIComponent(message + "\n\n" + name + "\n" + email + "\n" + company)}`;
                  setDraft(url);
                  window.location.href = url;
                },
              )}
            >
              {(Object.keys(fields) as (keyof typeof fields)[]).map((key) => (
                <FormField
                  key={key}
                  name={key}
                  control={form.control}
                  rules={{
                    validate: (v) =>
                      key === "company" ||
                      (!v.trim()
                        ? "This field is required."
                        : key === "email" &&
                            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())
                          ? "Enter a valid email address."
                          : key === "message" && v.trim().length < 10
                            ? "Please share at least 10 characters."
                            : true),
                  }}
                  render={({ field }) => (
                    <FormItem
                      className={key === "message" ? "md:col-span-2" : ""}
                    >
                      <FormLabel>{fields[key]}</FormLabel>
                      <FormControl>
                        {key === "project" ? (
                          <select {...field} data-testid="select-project">
                            <option value="">Choose a type</option>
                            {types.map((t) => (
                              <option key={t}>{t}</option>
                            ))}
                          </select>
                        ) : key === "message" ? (
                          <textarea
                            {...field}
                            rows={4}
                            maxLength={1500}
                            data-testid="input-message"
                          />
                        ) : (
                          <input
                            {...field}
                            maxLength={150}
                            type={key === "email" ? "email" : "text"}
                            data-testid={"input-" + key}
                          />
                        )}
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              ))}
              <div className="md:col-span-2 flex flex-wrap items-center gap-5">
                <button className="btn" data-testid="button-submit">
                  Send inquiry <ArrowUpRight />
                </button>
                <span className="text-sm text-muted-foreground">
                  Opens your email app to send.
                </span>
              </div>
            </form>
          </Form>
        )}
      </div>
    </section>
  );
}
