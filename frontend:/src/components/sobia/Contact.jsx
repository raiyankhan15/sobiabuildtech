import { useState } from "react";
import axios from "axios";
import { MapPin, Phone, Clock, MessageCircle, Send, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { BUSINESS, SERVICES } from "../../lib/sobia";
import { useReveal } from "../../lib/useReveal";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Contact = () => {
  const ref = useReveal();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.message.trim()) {
      toast.error("Please fill in your name, phone and message.");
      return;
    }
    setSubmitting(true);
    try {
      const payload = {
        name: form.name.trim(),
        phone: form.phone.trim(),
        message: form.message.trim(),
        service: form.service || null,
        email: form.email.trim() || null,
      };
      await axios.post(`${API}/inquiries`, payload);
      toast.success("Thanks! We'll be in touch shortly.", {
        description: "Our team will call you on the number you shared.",
      });
      setForm({ name: "", phone: "", email: "", service: "", message: "" });
    } catch (err) {
      toast.error("Could not submit. Please try WhatsApp or call us.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      ref={ref}
      className="relative py-24 md:py-36 px-6 lg:px-10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="max-w-3xl mb-14 md:mb-20">
          <p className="reveal overline mb-5">Get in touch</p>
          <h2 className="reveal reveal-delay-1 font-serif-display text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight">
            Let's talk about your <em className="italic text-[var(--brand-accent)] font-normal">space.</em>
          </h2>
          <p className="reveal reveal-delay-2 mt-6 text-white/55 max-w-xl leading-relaxed">
            Walk into our Nagawara store, give us a call, or drop a quick
            enquiry — we'll get back the same day.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Info column */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <a
              href={BUSINESS.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-address-card"
              className="reveal glass rounded-sm p-6 flex gap-4 hover:border-[var(--brand-primary)]/40 transition-colors"
            >
              <MapPin size={20} className="text-[var(--brand-primary)] shrink-0 mt-1" />
              <div>
                <p className="overline text-white/40 mb-2">Visit our store</p>
                <p className="text-white/85 text-sm leading-relaxed">
                  {BUSINESS.address}
                </p>
              </div>
            </a>

            <a
              href={`tel:${BUSINESS.phoneTel}`}
              data-testid="contact-phone-card"
              className="reveal reveal-delay-1 glass rounded-sm p-6 flex gap-4 hover:border-[var(--brand-primary)]/40 transition-colors"
            >
              <Phone size={20} className="text-[var(--brand-primary)] shrink-0 mt-1" />
              <div>
                <p className="overline text-white/40 mb-2">Call us</p>
                <p className="font-serif-display text-2xl text-white">
                  {BUSINESS.phoneDisplay}
                </p>
                <p className="text-xs text-white/40 mt-1">Tap to dial</p>
              </div>
            </a>

            <a
              href={`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(
                "Hi Sobia Buildtech, I'd like to enquire about false ceilings."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="contact-whatsapp-card"
              className="reveal reveal-delay-2 glass rounded-sm p-6 flex gap-4 hover:border-[var(--brand-primary)]/40 transition-colors"
            >
              <MessageCircle size={20} className="text-[var(--brand-primary)] shrink-0 mt-1" />
              <div>
                <p className="overline text-white/40 mb-2">WhatsApp us</p>
                <p className="text-white/85 text-sm">
                  Quick replies — share your room dimensions and we'll
                  send a quote.
                </p>
              </div>
            </a>

            <div className="reveal reveal-delay-3 glass rounded-sm p-6 flex gap-4">
              <Clock size={20} className="text-[var(--brand-primary)] shrink-0 mt-1" />
              <div>
                <p className="overline text-white/40 mb-2">Hours</p>
                <p className="text-white/85 text-sm">{BUSINESS.hours}</p>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            data-testid="contact-form"
            onSubmit={handleSubmit}
            className="reveal reveal-delay-2 lg:col-span-3 bg-[var(--bg-surface-1)] border border-white/10 rounded-sm p-7 md:p-10"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field
                label="Your name"
                testid="contact-input-name"
                value={form.name}
                onChange={update("name")}
                required
              />
              <Field
                label="Phone number"
                testid="contact-input-phone"
                value={form.phone}
                onChange={update("phone")}
                type="tel"
                required
              />
            </div>
            <div className="grid sm:grid-cols-2 gap-5 mt-5">
              <Field
                label="Email (optional)"
                testid="contact-input-email"
                value={form.email}
                onChange={update("email")}
                type="email"
              />
              <div>
                <label className="overline block mb-3 text-white/40">
                  Service interest
                </label>
                <select
                  data-testid="contact-input-service"
                  value={form.service}
                  onChange={update("service")}
                  className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[var(--brand-primary)] transition-colors text-sm"
                >
                  <option value="" className="bg-[var(--bg-surface-2)]">
                    Choose one (optional)
                  </option>
                  {SERVICES.map((s) => (
                    <option
                      key={s.key}
                      value={s.title}
                      className="bg-[var(--bg-surface-2)]"
                    >
                      {s.title}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="mt-5">
              <label className="overline block mb-3 text-white/40">
                Tell us about your project
              </label>
              <textarea
                data-testid="contact-input-message"
                rows={4}
                value={form.message}
                onChange={update("message")}
                placeholder="Room size, design preference, timeline..."
                className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[var(--brand-primary)] transition-colors text-sm placeholder:text-white/30 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              data-testid="contact-submit-button"
              className="btn-brand mt-8 inline-flex items-center gap-2 px-7 py-4 rounded-full text-sm font-medium tracking-wide disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send enquiry
                  <Send size={15} />
                </>
              )}
            </button>
            <p className="text-xs text-white/35 mt-5">
              We respect your privacy. Your details are only used to respond
              to your enquiry.
            </p>
          </form>
        </div>

        {/* Map */}
        <div
          className="reveal mt-12 md:mt-16 rounded-sm overflow-hidden border border-white/10 h-[320px] md:h-[420px]"
          data-testid="contact-map"
        >
          <iframe
            src={BUSINESS.mapEmbed}
            title="Sobia Buildtech location"
            width="100%"
            height="100%"
            style={{ border: 0, filter: "grayscale(0.4) invert(0.92) hue-rotate(180deg)" }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
};

const Field = ({ label, testid, ...props }) => (
  <div>
    <label className="overline block mb-3 text-white/40">{label}</label>
    <input
      data-testid={testid}
      {...props}
      className="w-full bg-transparent border-b border-white/20 py-3 text-white outline-none focus:border-[var(--brand-primary)] transition-colors text-sm placeholder:text-white/30"
    />
  </div>
);
