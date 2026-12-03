import { useState, type FormEvent, type ChangeEvent } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Send, Mail, MapPin, Phone } from "lucide-react";

const ease: [number, number, number, number] = [0.2, 0.7, 0.2, 1];

export default function Contact() {
  const reduceMotion = useReducedMotion() ?? false;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));

    setSubmitted(false);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };

  const inputClass = `
    block w-full min-w-0
    h-[54px]
    rounded-lg
    border border-white/15
    bg-[#151515]
    px-6 py-4
    text-base text-white
    placeholder:text-white/35
    outline-none
    transition-all duration-300
    focus:border-[#E0E600]
    focus:ring-2 focus:ring-[#E0E600]/10
    sm:h-[58px]
    md:h-[60px]
  `;

  return (
    <section
      id="contact"
      className="
        relative flex w-full
        items-center justify-center
        overflow-hidden
        bg-[radial-gradient(40%_45%_at_50%_68%,rgba(224,230,0,0.09)_0%,transparent_70%)]
        px-4 py-20
        sm:px-6 sm:py-24
        md:px-8 md:py-28
        lg:px-12 lg:py-32
        xl:px-16
      "
    >
      <motion.div
        className="relative z-10 mx-auto w-full max-w-[1200px]"
        initial={reduceMotion ? false : { opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease }}
      >
        {/* Heading */}
        <div className="mb-10 text-center sm:mb-14 md:mb-16">
          <span
            className="
            text-xs font-semibold tracking-[0.35em]
            text-[#E0E600] sm:text-sm
          "
          >
            GET IN TOUCH
          </span>

          <h2
            className="
            mt-4 text-4xl font-bold tracking-tight
            text-white
            sm:text-5xl
            md:text-6xl
          "
          >
            Let's Talk
          </h2>

          <p
            className="
            mx-auto mt-5 max-w-xl
            text-sm leading-7 text-white/50
            sm:text-base sm:leading-8
          "
          >
            Have a question about NITRO? Send us a message and let's connect.
          </p>
        </div>

        {/* Main Contact Card */}
        <div
          className="
          py-6 
          grid w-full
          overflow-hidden
          rounded-xl
          border border-white/10
          bg-[#0C0C0C]
          shadow-[0_0_80px_rgba(224,230,0,0.05)]
          md:grid-cols-[0.85fr_1.15fr]
          lg:rounded-2xl
        "
        >
          {/* Contact Information */}
          <div
            className="
            flex flex-col justify-between
            border-b border-white/10
            bg-[#111111]
            p-7
            sm:p-10
            md:border-b-0 md:border-r
            md:p-10
            lg:p-12
            xl:p-14
          "
          >
            <div>
              <h3
                className="
                text-2xl font-semibold text-white
                sm:text-3xl
              "
              >
                Contact Information
              </h3>

              <p
                className="
                mt-5 max-w-sm
                text-sm leading-7 text-white/50
                sm:text-base sm:leading-8
              "
              >
                Want to know more about our products? Get in touch with our
                team.
              </p>
            </div>

            <div
              className="
              mt-10 space-y-8
              sm:mt-12 sm:space-y-10
              md:mt-14
            "
            >
              <div className="flex min-w-0 items-center gap-4 sm:gap-5">
                <Mail className="shrink-0 text-[#E0E600]" size={22} />
                <div className="min-w-0 pr-1">
                  <p className="text-xs text-white/40 sm:text-sm">Email</p>
                  <p className="mt-1 break-all text-sm text-white sm:text-base">
                    hello@nitro.com
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <Phone className="shrink-0 text-[#E0E600]" size={22} />
                <div>
                  <p className="text-xs text-white/40 sm:text-sm">Phone</p>
                  <p className="mt-1 text-sm text-white sm:text-base">
                    +1 234 567 890
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4 sm:gap-5">
                <MapPin className="shrink-0 text-[#E0E600]" size={22} />
                <div>
                  <p className="text-xs text-white/40 sm:text-sm">Location</p>
                  <p className="mt-1 text-sm text-white sm:text-base">
                    New York, USA
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 border-t border-white/10 pt-7 sm:mt-16">
              <p
                className="
                text-xs tracking-[0.25em] text-white/30
              "
              >
                NITRO ENERGY DRINK
              </p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="min-w-0 p-6 sm:p-10 md:p-10 lg:p-12 xl:p-14 px-6">
            <form
              onSubmit={handleSubmit}
              className="w-full space-y-7 sm:space-y-8"
            >
              {/* Name and Email */}
              <div
                className="
                grid grid-cols-1 gap-7
                sm:grid-cols-2 sm:gap-6
              "
              >
                <div className="min-w-0">
                  <label
                    htmlFor="name"
                    className="
                    mb-3 block text-sm font-medium text-white/80
                  "
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className={inputClass}
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="
                    mb-3 block text-sm font-medium text-white/80
                  "
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@example.com"
                    className={inputClass}
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="min-w-0">
                <label
                  htmlFor="subject"
                  className="
                  mb-3 block text-sm font-medium text-white/80
                "
                >
                  Subject
                </label>

                <input
                  id="subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className={inputClass}
                />
              </div>

              {/* Message */}
              <div className="min-w-0">
                <label
                  htmlFor="message"
                  className="
                  mb-3 block text-sm font-medium text-white/80
                "
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  required
                  rows={6}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  className="
                    block w-full min-w-0
                    min-h-[170px]
                    rounded-lg
                    border border-white/15
                    bg-[#151515]
                    px-5 py-4
                    text-base text-white
                    placeholder:text-white/35
                    outline-none
                    resize-y
                    transition-all duration-300
                    focus:border-[#E0E600]
                    focus:ring-2 focus:ring-[#E0E600]/10
                    sm:min-h-[190px]
                    md:min-h-[210px]
                  "
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="
                  flex min-h-[54px] w-full
                  items-center justify-center
                  gap-3 rounded-lg
                  bg-[#E0E600]
                  px-6 py-4
                  text-sm font-semibold text-black
                  transition-all duration-300
                  hover:bg-white
                  hover:shadow-[0_0_30px_rgba(224,230,0,0.25)]
                  focus-visible:outline-2
                  focus-visible:outline-offset-4
                  focus-visible:outline-[#E0E600]
                "
              >
                {submitted ? "MESSAGE RECEIVED" : "SEND MESSAGE"}
                <Send size={17} />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="
                  text-center text-sm text-[#E0E600]
                "
                >
                  Demo submission successful!
                </p>
              )}
            </form>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
