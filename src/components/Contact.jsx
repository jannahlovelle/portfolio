import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import ScrollReveal from "./ScrollReveal";

export default function Contact() {
  const [formData, setFormData] = useState({
    title: "",
    name: "",
    message: "",
    email: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedAt, setSubmittedAt] = useState("");
  const [notification, setNotification] = useState(null);
  const [notificationVisible, setNotificationVisible] = useState(false);
  const notificationTimer = useRef(null);
  const notificationHideTimer = useRef(null);
  const formRef = useRef(null);

  useEffect(() => {
    emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);

    return () => {
      if (notificationTimer.current) clearTimeout(notificationTimer.current);
      if (notificationHideTimer.current)
        clearTimeout(notificationHideTimer.current);
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const serviceID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const timestamp = new Date().toLocaleString();

    if (formRef.current) {
      const timeField = formRef.current.elements.time;
      if (timeField) timeField.value = timestamp;
    }

    setSubmittedAt(timestamp);

    try {
      await emailjs.sendForm(serviceID, templateID, formRef.current);

      if (notificationTimer.current) clearTimeout(notificationTimer.current);

      setNotification({
        type: "success",
        message: "Message sent successfully. I’ll get back to you soon.",
      });
      setNotificationVisible(true);

      notificationTimer.current = setTimeout(() => {
        setNotificationVisible(false);
        notificationHideTimer.current = setTimeout(
          () => setNotification(null),
          250,
        );
      }, 5000);

      if (formRef.current) formRef.current.reset();
      setFormData({ title: "", name: "", message: "", email: "" });
      setSubmittedAt("");
    } catch (err) {
      console.error("Email sending failed:", err);
      alert(JSON.stringify(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    { label: "Location", value: "Cebu City, Philippines", icon: "📍" },
    { label: "Email", value: "jannahlovellesendrijas@gmail.com", icon: "✉️" },
    { label: "GitHub", value: "github.com/jannahlovelle", icon: "💻" },
  ];

  const socials = [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jannahlovellesendrijas/",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path d="M19 3A2.99 2.99 0 0 1 22 6v12a2.99 2.99 0 0 1-3 3H5a2.99 2.99 0 0 1-3-3V6a2.99 2.99 0 0 1 3-3zm-9.75 8.75h-2.5v7h2.5zm-.01-3.25a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88zm10.26 6.38c0-2.19-1.17-3.21-2.74-3.21-1.27 0-1.85.7-2.17 1.19v-.04h-.02v-1.02h-2.49s.03.67 0 7h2.49v-3.91c0-.21.02-.42.08-.57.17-.42.55-.87 1.2-.87.85 0 1.19.64 1.19 1.57v3.78h2.49z" />
        </svg>
      ),
    },
    {
      label: "GitHub",
      href: "https://github.com/jannahlovelle",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path d="M12 2a10 10 0 0 0-3.16 19.5c.5.1.68-.22.68-.48v-1.7c-2.77.6-3.36-1.18-3.36-1.18-.45-1.12-1.1-1.42-1.1-1.42-.9-.62.07-.61.07-.61 1 .07 1.52 1.03 1.52 1.03.88 1.51 2.31 1.07 2.87.82.09-.65.35-1.07.63-1.32-2.21-.25-4.53-1.11-4.53-4.95 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02.55 1.37.2 2.39.1 2.64.64.7 1.02 1.59 1.02 2.68 0 3.85-2.33 4.7-4.55 4.94.36.31.68.91.68 1.84v2.72c0 .26.18.58.69.48A10 10 0 0 0 12 2z" />
        </svg>
      ),
    },
    {
      label: "X",
      href: "#",
      icon: (
        <svg
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
          className="h-5 w-5"
        >
          <path d="M18.9 2H22l-7.6 8.69L23 22h-6.8l-5.32-6.96L4.8 22H2l8.13-9.29L1 2h6.98l4.84 6.36zm-1.2 18h1.86L7.97 3.93H6.03z" />
        </svg>
      ),
    },
  ];

  return (
    <section id="contact" className="py-12 md:py-16 bg-darker">
      {notification?.type === "success" && (
        <div className="fixed bottom-4 left-4 right-4 z-50 flex justify-center pointer-events-none md:left-auto md:right-6 md:bottom-6 md:justify-end">
          <div
            className={`pointer-events-auto max-w-sm rounded-2xl border border-teal-accent/30 bg-[#101726]/95 px-4 py-3 shadow-2xl shadow-black/40 backdrop-blur-xl transition-all duration-300 ease-out ${notificationVisible ? "translate-y-0 opacity-100 scale-100" : "translate-y-3 opacity-0 scale-95"}`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-8 w-8 items-center justify-center rounded-full bg-teal-accent/15 text-teal-accent">
                ✓
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-white">Message sent</p>
                <p className="mt-1 text-sm text-gray-300">
                  {notification.message}
                </p>
              </div>
              <button
                type="button"
                className="rounded-full px-2 text-gray-400 transition-colors hover:text-white"
                onClick={() => setNotification(null)}
                aria-label="Dismiss notification"
              >
                ×
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-12 md:mb-16" stagger={80}>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
            Get in <span className="text-purple-accent">Touch</span>
          </h2>
          <p className="text-gray-400 text-base md:text-lg">
            Let's connect for full-stack, low-code, or AI-assisted development
            opportunities
          </p>
        </ScrollReveal>

        <ScrollReveal
          className="grid md:grid-cols-2 gap-8 md:gap-12"
          stagger={140}
        >
          <div className="space-y-6">
            <div className="mb-8">
              <h3 className="text-xl md:text-2xl font-bold text-white mb-4">
                Reach Out
              </h3>
              <p className="text-gray-400 text-sm md:text-base leading-relaxed mb-8">
                Whether you're interested in collaboration, have project
                inquiries, or just want to chat about tech and innovation, I'd
                love to hear from you!
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 md:gap-4">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.label === "Email" ? `mailto:${info.value}` : "#"}
                  className="group rounded-2xl border border-white/10 bg-white/5 p-4 md:p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-purple-accent/40 hover:bg-purple-accent/10 hover:shadow-glow"
                >
                  <div className="flex h-full items-start gap-3 md:gap-4">
                    <div className="flex h-11 w-11 md:h-12 md:w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-accent/25 to-blue-accent/25 text-xl md:text-2xl ring-1 ring-white/10 transition-transform duration-300 group-hover:scale-105">
                      {info.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] md:text-xs font-semibold uppercase tracking-[0.22em] text-gray-400">
                        {info.label}
                      </p>
                      <p className="mt-1 break-words text-sm md:text-base font-medium leading-snug text-white transition-colors group-hover:text-purple-light">
                        {info.value}
                      </p>
                    </div>
                  </div>
                </a>
              ))}
            </div>

            <div className="pt-6 md:pt-8 border-t border-purple-accent/20">
              <p className="text-gray-400 text-xs md:text-sm mb-4 font-semibold">
                CONNECT ON SOCIALS
              </p>
              <div className="flex gap-3 md:gap-4 flex-wrap">
                {socials.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="w-10 h-10 md:w-12 md:h-12 flex items-center justify-center bg-purple-accent/10 border border-purple-accent/30 rounded-lg text-white hover:bg-purple-accent/30 hover:border-purple-light transition-all duration-300"
                    title={social.label}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 md:p-8 bg-gradient-to-br from-purple-accent/10 to-blue-accent/10 border border-purple-accent/30 rounded-2xl backdrop-blur-xl">
            <form
              id="form"
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-4 md:space-y-6"
            >
              <div>
                <label className="block text-white font-semibold mb-2 text-sm md:text-base">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-darker/50 border border-purple-accent/30 rounded-lg text-white placeholder-gray-500 text-sm md:text-base focus:outline-none focus:border-purple-accent focus:ring-2 focus:ring-purple-accent/30 transition-all duration-300"
                  placeholder="title"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm md:text-base">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-darker/50 border border-purple-accent/30 rounded-lg text-white placeholder-gray-500 text-sm md:text-base focus:outline-none focus:border-purple-accent focus:ring-2 focus:ring-purple-accent/30 transition-all duration-300"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label className="block text-white font-semibold mb-2 text-sm md:text-base">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-darker/50 border border-purple-accent/30 rounded-lg text-white placeholder-gray-500 text-sm md:text-base focus:outline-none focus:border-purple-accent focus:ring-2 focus:ring-purple-accent/30 transition-all duration-300"
                  placeholder="your@email.com"
                />
              </div>

              <input type="hidden" name="time" value={submittedAt} />

              <div>
                <label className="block text-white font-semibold mb-2 text-sm md:text-base">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="4"
                  className="w-full px-3 md:px-4 py-2 md:py-3 bg-darker/50 border border-purple-accent/30 rounded-lg text-white placeholder-gray-500 text-sm md:text-base focus:outline-none focus:border-purple-accent focus:ring-2 focus:ring-purple-accent/30 transition-all duration-300 resize-none"
                  placeholder="Your message..."
                />
              </div>

              <button
                id="button"
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-2 md:py-3 bg-gradient-to-r from-purple-accent to-blue-accent text-white font-semibold text-sm md:text-base rounded-lg hover:shadow-glow hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
              >
                {isSubmitting ? "Sending..." : "Send Email"}
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
