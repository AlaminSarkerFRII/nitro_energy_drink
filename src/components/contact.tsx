import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Send, Mail, MapPin, Phone } from "lucide-react";

const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

const empty = { name: "", email: "", subject: "", message: "" };

const fieldBase =
  "block w-full min-w-0 rounded-lg border border-white/15 bg-[#151515] px-5 text-base text-white " +
  "placeholder:text-white/35 outline-none transition duration-300 " +
  "focus:border-accent focus:ring-4 focus:ring-accent/10 sm:px-6";

const inputClass = `${fieldBase} h-14 sm:h-[60px]`;
const textareaClass = `${fieldBase} min-h-[180px] resize-y py-4 sm:min-h-[200px] sm:py-5 lg:min-h-[220px]`;
const labelClass = "mb-3 block text-sm font-medium text-white/80";

const info = [
  { Icon: Mail, label: "Email", value: "hello@nitro.com", breakAll: true },
  { Icon: Phone, label: "Phone", value: "+1 234 567 890" },
  { Icon: MapPin, label: "Location", value: "New York, USA" },
];

export default function Contact() {
  const reduceMotion = useReducedMotion() ?? false;
  const [formData, setFormData] = useState(empty);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setFormData(empty);
  };

  return (
    <section
      id="contact"
      className="relative w-full overflow-hidden bg-[radial-gradient(40%_45%_at_50%_68%,rgba(224,230,0,0.09)_0%,transparent_70%)] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-32 xl:px-16"
    >
      <motion.div
        className="mx-auto w-full max-w-[1200px]"
        initial={reduceMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.8, ease }}
      >
        {/* Heading */}
        <div className="mb-12 text-center sm:mb-16">
          <span className="text-xs font-semibold tracking-[0.35em] text-accent sm:text-sm">
            GET IN TOUCH
          </span>
          <h2 className="mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
            Let&rsquo;s Talk
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
            Have a question about NITRO? Send us a message and let&rsquo;s connect.
          </p>
        </div>

        {/* Card: stacked below lg, two columns from lg */}
        <div className="grid w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0C0C0C] shadow-[0_0_80px_rgba(224,230,0,0.05)] lg:grid-cols-[0.8fr_1.2fr]">
          {/* Contact information */}
          <div className="flex flex-col justify-between gap-12 border-b border-white/10 bg-[#111111] p-8 sm:p-12 lg:border-r lg:border-b-0 lg:p-14">
            <div>
              <h3 className="text-2xl font-semibold text-white sm:text-3xl">Contact Information</h3>
              <p className="mt-5 max-w-sm text-sm leading-7 text-white/50 sm:text-base sm:leading-8">
                Want to know more about our products? Get in touch with our team.
              </p>
            </div>

            <ul className="space-y-8">
              {info.map(({ Icon, label, value, breakAll }) => (
                <li key={label} className="flex min-w-0 items-center gap-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-white/10 bg-white/[0.03] text-accent">
                    <Icon size={20} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs text-white/40 sm:text-sm">{label}</p>
                    <p className={`mt-1 text-sm text-white sm:text-base ${breakAll ? "break-all" : ""}`}>
                      {value}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <p className="border-t border-white/10 pt-8 text-xs tracking-[0.25em] text-white/30">
              NITRO ENERGY DRINK
            </p>
          </div>

          {/* Form */}
          <div className="min-w-0 p-8 sm:p-12 lg:p-14">
            <form onSubmit={handleSubmit} className="w-full space-y-7 sm:space-y-8">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6">
                <div className="min-w-0">
                  <label htmlFor="name" className={labelClass}>Your Name</label>
                  <input id="name" name="name" type="text" required autoComplete="name"
                    value={formData.name} onChange={handleChange} placeholder="John Doe" className={inputClass} />
                </div>
                <div className="min-w-0">
                  <label htmlFor="email" className={labelClass}>Email Address</label>
                  <input id="email" name="email" type="email" required autoComplete="email"
                    value={formData.email} onChange={handleChange} placeholder="john@example.com" className={inputClass} />
                </div>
              </div>

              <div className="min-w-0">
                <label htmlFor="subject" className={labelClass}>Subject</label>
                <input id="subject" name="subject" type="text" required
                  value={formData.subject} onChange={handleChange} placeholder="How can we help?" className={inputClass} />
              </div>

              <div className="min-w-0">
                <label htmlFor="message" className={labelClass}>Your Message</label>
                <textarea id="message" name="message" required rows={6}
                  value={formData.message} onChange={handleChange} placeholder="Write your message here..." className={textareaClass} />
              </div>

              <button
                type="submit"
                className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-accent px-6 text-sm font-semibold text-black transition duration-300 hover:bg-white hover:shadow-[0_0_30px_rgba(224,230,0,0.25)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
              >
                {submitted ? "MESSAGE RECEIVED" : "SEND MESSAGE"}
                <Send size={17} aria-hidden="true" />
              </button>

              <p role="status" aria-live="polite" className="min-h-5 text-center text-sm text-accent">
                {submitted ? "Demo submission successful!" : ""}
              </p>
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}