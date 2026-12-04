import { useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "react-router-dom";
import emailjs, { EmailJSResponseStatus } from "@emailjs/browser";
import { ArrowUpRight, CalendarDays, Check, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";
import { budgets, projectTypes } from "@/data/services";

const config = {
  service: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? "",
  template: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? "",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? "",
};
/** The form is only offered when the email integration is configured for this build. */
const configured = Boolean(config.service && config.template && config.publicKey);

type Status = "idle" | "sending" | "sent" | "error" | "throttled";
type Field = "name" | "email" | "company" | "type" | "budget" | "message";
type Errors = Partial<Record<Field | "form", string>>;

/** Bots usually submit instantly; people take longer than this to fill in the form. */
const MIN_FILL_MS = 3000;

function validate(d: Record<string, string>): Errors {
  const e: Errors = {};
  if (!d.name) e.name = "Please add your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = "Please add an email like name@company.com.";
  if (!d.type) e.type = "Please choose the closest project type.";
  if (d.message.length < 20) e.message = "Please describe the project in a sentence or two (20 characters or more).";
  return e;
}

export default function Contact() {
  const [params] = useSearchParams();
  const preset = projectTypes.some((t) => t.id === params.get("type")) ? params.get("type")! : "";
  const [type, setType] = useState(preset);
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const started = useRef(Date.now());
  const busy = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const doneRef = useRef<HTMLDivElement>(null);

  // "Discuss a similar project" links arrive with ?type=…: keep the select in step.
  useEffect(() => {
    if (preset) setType(preset);
  }, [preset]);

  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current || !configured) return;
    const form = e.currentTarget;
    const d = Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, String(v).trim()]));

    // Spam checks: a filled hidden field or an instant submission. Nothing is sent, and nothing claims success.
    if (d.website || Date.now() - started.current < MIN_FILL_MS) {
      setErrors({ form: "That was very quick. Please check your details and send again." });
      started.current = Date.now();
      return;
    }

    const next = validate(d);
    setErrors(next);
    const first = (Object.keys(next) as Field[])[0];
    if (first) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }

    busy.current = true;
    setStatus("sending");
    const typeLabel = projectTypes.find((t) => t.id === d.type)?.label ?? d.type;
    try {
      // subject and message carry everything, so the existing EmailJS template works unchanged.
      await emailjs.send(
        config.service,
        config.template,
        {
          from_name: d.name,
          from_email: d.email,
          reply_to: d.email,
          subject: `${typeLabel}${d.company ? ` · ${d.company}` : ""}`,
          message: [
            `Project type: ${typeLabel}`,
            `Company: ${d.company || "Not given"}`,
            `Budget: ${d.budget || "Not given"}`,
            "",
            d.message,
          ].join("\n"),
          company: d.company,
          project_type: typeLabel,
          budget: d.budget,
          sent_at: new Date().toLocaleString(),
        },
        { publicKey: config.publicKey, limitRate: { id: "contact", throttle: 30000 }, blockHeadless: true },
      );
      form.reset();
      setType("");
      setStatus("sent");
    } catch (err) {
      setStatus(err instanceof EmailJSResponseStatus && err.status === 429 ? "throttled" : "error");
    } finally {
      busy.current = false;
    }
  };

  const a11y = (name: Field, required = true) => ({
    id: `contact-${name}`,
    name,
    "aria-required": required || undefined,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });
  const error = (name: Field) =>
    errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name]}</span>;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative border-t border-line py-24 lg:py-36">
      <div className="shell grid-12 gap-y-14">
        <div className="col-span-4 lg:col-span-5">
          <p className="eyebrow reveal"><b>07</b> <span aria-hidden="true">/</span> Contact</p>
          <h2 id="contact-title" className="h-section reveal-mask mt-6">
            Have a project in mind? Let's build something valuable.
          </h2>
          <p className="lede reveal mt-6">
            Whether you're a startup founder, growing business or digital agency, I'm open to discussing meaningful
            development opportunities: freelance projects, part-time remote work and long-term partnerships.
          </p>

          <ul className="reveal mt-10 grid gap-px overflow-hidden rounded-lg border border-line bg-line">
            {site.email && (
              <li className="bg-bg">
                <a href={`mailto:${site.email}`} className="flex min-h-14 items-center gap-4 px-5 transition-colors hover:bg-surface">
                  <Mail size={18} className="text-accent" aria-hidden="true" /> {site.email}
                </a>
              </li>
            )}
            <li className="bg-bg">
              <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-4 px-5 transition-colors hover:bg-surface">
                <Linkedin size={18} className="text-accent" aria-hidden="true" /> Connect on LinkedIn
                <ArrowUpRight size={16} className="ml-auto text-muted" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li className="bg-bg">
              <a href={site.links.github} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-4 px-5 transition-colors hover:bg-surface">
                <Github size={18} className="text-accent" aria-hidden="true" /> See my code on GitHub
                <ArrowUpRight size={16} className="ml-auto text-muted" aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
            <li className="bg-bg">
              {site.bookingUrl ? (
                <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="flex min-h-14 items-center gap-4 px-5 transition-colors hover:bg-surface">
                  <CalendarDays size={18} className="text-accent" aria-hidden="true" /> Book an introductory call
                  <ArrowUpRight size={16} className="ml-auto text-muted" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              ) : (
                <p className="flex items-start gap-4 px-5 py-4 text-muted">
                  <CalendarDays size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                  Prefer a call? Say so in your message and suggest a time. I'll reply with a meeting invite.
                </p>
              )}
            </li>
          </ul>
        </div>

        <div className="col-span-4 lg:col-span-6 lg:col-start-7">
          <div className="reveal rounded-lg border border-line bg-surface p-6 sm:p-8">
            {status === "sent" ? (
              <div ref={doneRef} tabIndex={-1} role="status" className="py-10 text-center outline-none">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent text-bg">
                  <Check size={26} aria-hidden="true" />
                </span>
                <p className="h-card mt-6">Message sent. Thank you.</p>
                <p className="mt-2 text-muted">I've received your enquiry and will reply by email.</p>
                <button
                  type="button"
                  className="btn btn-ghost mt-8"
                  onClick={() => {
                    started.current = Date.now();
                    setStatus("idle");
                  }}
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={submit} noValidate aria-describedby="form-note">
                <h3 className="h-card">Start a Conversation</h3>
                <p id="form-note" className="mt-1 text-sm text-muted">Fields marked optional can be left blank.</p>

                {!configured && (
                  <p className="mt-6 rounded-md border border-line bg-bg p-4 text-sm text-muted" role="note">
                    The contact form is being set up. In the meantime, please{" "}
                    <a className="text-fg underline underline-offset-4" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
                      message me on LinkedIn
                    </a>
                    .
                  </p>
                )}

                <fieldset disabled={!configured || status === "sending"} className="mt-6 grid gap-5 sm:grid-cols-2">
                  <legend className="sr-only">Your project</legend>
                  <div className="field">
                    <label htmlFor="contact-name">Name</label>
                    <input className="input" type="text" autoComplete="name" {...a11y("name")} />
                    {error("name")}
                  </div>
                  <div className="field">
                    <label htmlFor="contact-email">Work email</label>
                    <input className="input" type="email" autoComplete="email" inputMode="email" {...a11y("email")} />
                    {error("email")}
                  </div>
                  <div className="field">
                    <label htmlFor="contact-company">Company <span className="hint">(optional)</span></label>
                    <input className="input" type="text" autoComplete="organization" {...a11y("company", false)} />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-type">Project type</label>
                    <select className="input" value={type} onChange={(e) => setType(e.target.value)} {...a11y("type")}>
                      <option value="" disabled>Choose one</option>
                      {projectTypes.map((t) => (
                        <option key={t.id} value={t.id}>{t.label}</option>
                      ))}
                    </select>
                    {error("type")}
                  </div>
                  <div className="field sm:col-span-2">
                    <label htmlFor="contact-budget">Budget range <span className="hint">(optional, USD)</span></label>
                    <select className="input" defaultValue="" {...a11y("budget", false)}>
                      <option value="">Prefer not to say</option>
                      {budgets.map((b) => (
                        <option key={b} value={b}>{b}</option>
                      ))}
                    </select>
                  </div>
                  <div className="field sm:col-span-2">
                    <label htmlFor="contact-message">Project description</label>
                    <textarea
                      className="input min-h-36 resize-y"
                      rows={5}
                      placeholder="What are you building, who is it for, and when do you need it?"
                      {...a11y("message")}
                    />
                    {error("message")}
                  </div>

                  {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
                  <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                    <label htmlFor="contact-website">Website</label>
                    <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
                  </div>

                  <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
                    <button className="btn btn-primary" type="submit" data-magnetic>
                      {status === "sending" ? "Sending…" : "Send enquiry"}
                      {status !== "sending" && <ArrowUpRight size={18} aria-hidden="true" />}
                    </button>
                    <p className="text-sm" role="status" aria-live="polite">
                      {errors.form && <span className="text-[#ff8a7a]">{errors.form}</span>}
                      {status === "error" && (
                        <span className="text-[#ff8a7a]">
                          Your message didn't send. Please try again, or reach me on{" "}
                          <a className="underline underline-offset-4" href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>.
                        </span>
                      )}
                      {status === "throttled" && (
                        <span className="text-[#ff8a7a]">Please wait half a minute before sending another message.</span>
                      )}
                    </p>
                  </div>
                </fieldset>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
