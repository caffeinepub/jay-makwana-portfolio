import { CheckCircle2, Mail, Phone, Send } from "lucide-react";
import { useState } from "react";
import AnimatedSection from "./AnimatedSection";

interface FormState {
  name: string;
  email: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

function validate(form: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!form.name.trim()) errors.name = "Name is required.";
  if (!form.email.trim()) {
    errors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
    errors.email = "Enter a valid email address.";
  }
  if (!form.message.trim()) errors.message = "Message is required.";
  return errors;
}

export default function ContactSection() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) {
      const next = { ...form, [name]: value };
      setErrors(validate(next));
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors(validate(form));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const allTouched = { name: true, email: true, message: true };
    setTouched(allTouched);
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const inputClass = (field: keyof FormErrors) =>
    [
      "w-full bg-background/50 border rounded-lg px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none transition-smooth",
      "backdrop-blur-sm",
      touched[field] && errors[field]
        ? "border-secondary/70 focus:border-secondary focus:ring-1 focus:ring-secondary/40"
        : "border-border/50 focus:border-primary/60 focus:ring-1 focus:ring-primary/40",
    ].join(" ");

  return (
    <section
      id="contact"
      className="py-24 bg-muted/10 border-t border-border/30"
    >
      <div className="max-w-3xl mx-auto px-6">
        {/* Header */}
        <AnimatedSection className="text-center mb-12">
          <p className="font-mono text-xs text-primary tracking-[0.25em] uppercase mb-3">
            Get In Touch
          </p>
          <h2 className="font-display text-4xl sm:text-5xl font-bold text-foreground mb-4">
            Let's{" "}
            <span
              className="text-primary"
              style={{ textShadow: "0 0 30px oklch(0.75 0.2 53 / 0.5)" }}
            >
              Create
            </span>{" "}
            Together
          </h2>
          <p className="font-body text-muted-foreground max-w-md mx-auto">
            Ready to elevate your brand with premium design? Drop a message and
            I'll get back to you within 24 hours.
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-6">
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to right, transparent, oklch(0.75 0.2 53 / 0.7))",
              }}
            />
            <div
              className="w-2 h-2 rotate-45 border border-primary/70"
              style={{ boxShadow: "0 0 8px oklch(0.75 0.2 53 / 0.6)" }}
            />
            <div
              className="h-px w-16"
              style={{
                background:
                  "linear-gradient(to left, transparent, oklch(0.75 0.2 53 / 0.7))",
              }}
            />
          </div>
        </AnimatedSection>

        {/* Contact info pills */}
        <AnimatedSection delay={100}>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a
              href="tel:+918849120626"
              className="glassmorphic rounded-xl px-5 py-3.5 border border-border/40 hover:border-primary/40 flex items-center gap-3 transition-smooth group"
              style={{ textDecoration: "none" }}
              data-ocid="contact-phone"
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow =
                  "0 0 20px oklch(0.75 0.2 53 / 0.2)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.boxShadow = "";
              }}
            >
              <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center flex-shrink-0">
                <Phone className="w-4 h-4 text-primary" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-muted-foreground tracking-wider uppercase">
                  Phone
                </p>
                <p className="font-body text-sm text-foreground font-semibold group-hover:text-primary transition-smooth">
                  +91 88491 20626
                </p>
              </div>
            </a>

            <div className="glassmorphic rounded-xl px-5 py-3.5 border border-border/40 flex items-center gap-3">
              <div className="w-9 h-9 rounded-lg bg-secondary/10 border border-secondary/20 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-secondary" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-xs text-muted-foreground tracking-wider uppercase">
                  Email
                </p>
                <p className="font-body text-sm text-foreground font-semibold">
                  jay@jaymakwana.com
                </p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        {/* Form or success */}
        <AnimatedSection delay={200}>
          {submitted ? (
            <div
              className="glassmorphic rounded-2xl border border-primary/40 p-12 text-center neon-glow-gold"
              data-ocid="contact-success"
            >
              <div className="flex justify-center mb-5">
                <div className="w-16 h-16 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center neon-glow-gold">
                  <CheckCircle2 className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold text-primary mb-2">
                Message Sent!
              </h3>
              <p className="font-body text-muted-foreground mb-6">
                Thank you for reaching out, {form.name}. I'll get back to you
                within 24 hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setForm({ name: "", email: "", message: "" });
                  setTouched({});
                  setErrors({});
                  setSubmitted(false);
                }}
                className="px-6 py-2.5 rounded-lg border border-primary/40 text-primary font-body text-sm font-medium hover:bg-primary/10 transition-smooth"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glassmorphic rounded-2xl border border-border/40 p-8 space-y-5"
              data-ocid="contact-form"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono text-xs text-muted-foreground tracking-wider uppercase mb-2"
                  >
                    Name <span className="text-secondary/80">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="Your name"
                    className={inputClass("name")}
                    data-ocid="contact-input-name"
                  />
                  {touched.name && errors.name && (
                    <p className="mt-1.5 text-xs text-secondary font-mono">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono text-xs text-muted-foreground tracking-wider uppercase mb-2"
                  >
                    Email <span className="text-secondary/80">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    placeholder="your@email.com"
                    className={inputClass("email")}
                    data-ocid="contact-input-email"
                  />
                  {touched.email && errors.email && (
                    <p className="mt-1.5 text-xs text-secondary font-mono">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs text-muted-foreground tracking-wider uppercase mb-2"
                >
                  Message <span className="text-secondary/80">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  placeholder="Tell me about your project — brand, timeline, goals..."
                  className={`${inputClass("message")} resize-none`}
                  data-ocid="contact-input-message"
                />
                {touched.message && errors.message && (
                  <p className="mt-1.5 text-xs text-secondary font-mono">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 rounded-lg bg-primary text-primary-foreground font-body font-semibold text-sm tracking-wide neon-glow-gold hover:bg-secondary hover:text-secondary-foreground hover:neon-glow-red transition-smooth flex items-center justify-center gap-2"
                data-ocid="contact-submit"
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.boxShadow =
                    "0 0 20px oklch(0.58 0.25 15 / 0.5), 0 0 40px oklch(0.58 0.25 15 / 0.25)";
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLButtonElement;
                  el.style.boxShadow =
                    "0 0 20px oklch(0.75 0.2 53 / 0.5), 0 0 40px oklch(0.75 0.2 53 / 0.25)";
                }}
              >
                <Send className="w-4 h-4" />
                Send Message
              </button>
            </form>
          )}
        </AnimatedSection>
      </div>
    </section>
  );
}
