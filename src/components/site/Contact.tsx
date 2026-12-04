import { useRef, useState, type FormEvent } from "react";
import emailjs from "emailjs-com";
import { contact } from "@/data/portfolio";

type Status = "idle" | "sending" | "sent" | "error";

const fields = [
  { name: "name", label: "Your name", type: "text", autoComplete: "name" },
  { name: "email", label: "Your email", type: "email", autoComplete: "email" },
  { name: "subject", label: "What is it about?", type: "text", autoComplete: "off" },
];

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const busy = useRef(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy.current) return;
    const form = e.currentTarget;
    const data = Object.fromEntries(
      [...new FormData(form)].map(([k, v]) => [k, String(v).trim()]),
    );
    const next: Record<string, string> = {};
    if (!data.name) next.name = "Please add your name.";
    if (!/^\S+@\S+\.\S+$/.test(data.email)) next.email = "Please add an email like name@company.com.";
    if (!data.subject) next.subject = "Please say what it is about.";
    if (!data.message) next.message = "Please write a short message.";
    setErrors(next);
    const first = Object.keys(next)[0];
    if (first) {
      setStatus("idle");
      form.querySelector<HTMLElement>(`#contact-${first}`)?.focus();
      return;
    }
    busy.current = true;
    setStatus("sending");
    try {
      await emailjs.send(
        "service_xpu99u8",
        "template_bko4dj8",
        {
          from_name: data.name,
          from_email: data.email,
          subject: data.subject,
          message: data.message,
          sent_at: new Date().toLocaleString(),
        },
        "ISko-53GvzPiwBSvs",
      );
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    } finally {
      busy.current = false;
    }
  };

  const a11y = (name: string) => ({
    id: `contact-${name}`,
    name,
    "aria-required": true,
    "aria-invalid": !!errors[name],
    "aria-describedby": errors[name] ? `error-${name}` : undefined,
  });
  const error = (name: string) =>
    errors[name] && <span className="field-error" id={`error-${name}`}>{errors[name]}</span>;

  return (
    <section id="contact" className="section contact" aria-labelledby="contact-title">
      <div className="wrap">
        <h2 id="contact-title" className="rise">Tell me what you need</h2>
        <div className="contact-grid">
          <div className="contact-links rise">
            <p className="lede">A project, a job or a question? Send me a message here, or reach me directly.</p>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.phoneHref}>{contact.phone}</a>
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">Connect on LinkedIn</a>
          </div>
          <form onSubmit={submit} noValidate>
            {fields.map(({ name, label, ...rest }) => (
              <div className={`field field-${name}`} key={name}>
                <label htmlFor={`contact-${name}`}>{label}</label>
                <input {...a11y(name)} {...rest} />
                {error(name)}
              </div>
            ))}
            <div className="field field-message">
              <label htmlFor="contact-message">Your message</label>
              <textarea {...a11y("message")} rows={5} />
              {error("message")}
            </div>
            <button className="button" type="submit" disabled={status === "sending"}>
              {status === "sending" ? "Sending message" : "Send message"}
            </button>
            <p className="form-status" role="status">
              {status === "sent" && "Message sent. Thank you, I'll reply soon."}
              {status === "error" && (
                <>Your message didn't send. Please try again, or email me at <a href={`mailto:${contact.email}`}>{contact.email}</a>.</>
              )}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
