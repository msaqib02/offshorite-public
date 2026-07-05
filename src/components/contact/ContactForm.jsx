import { useEffect, useState } from "react";
import { CONTACT_EMAIL, formatString } from "../../data/content";
import { useLanguage } from "../../context/LanguageContext";

export function ContactForm() {
  const { t, services } = useLanguage();
  const messageHelpId = "contact-message-help";
  const [serviceSlug, setServiceSlug] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: "",
    budgetRange: "",
    timeline: "",
    message: ""
  });

  useEffect(() => {
    if (services.length === 0) return;
    setServiceSlug((current) => (services.some((service) => service.slug === current) ? current : services[0].slug));
  }, [services]);

  const selectedService = services.find((service) => service.slug === serviceSlug);
  const update = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  const submit = (event) => {
    event.preventDefault();
    const serviceInterest = selectedService?.navLabel || "";
    const subject = encodeURIComponent(formatString(t.contact.mailtoSubject, { service: serviceInterest }));
    const body = encodeURIComponent(
      formatString(t.contact.mailtoBody, {
        name: form.name,
        email: form.email,
        company: form.company,
        service: serviceInterest,
        budget: form.budgetRange,
        timeline: form.timeline,
        message: form.message,
        submittedAt: new Date().toISOString()
      })
    );
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
  };

  return (
    <form className="contact-form" onSubmit={submit}>
      <label htmlFor="contact-name">{t.contact.name}<input id="contact-name" required name="name" autoComplete="name" value={form.name} onChange={update} /></label>
      <label htmlFor="contact-email">{t.contact.email}<input id="contact-email" required type="email" name="email" autoComplete="email" value={form.email} onChange={update} /></label>
      <label htmlFor="contact-company">{t.contact.company}<input id="contact-company" name="company" autoComplete="organization" value={form.company} onChange={update} /></label>
      <label htmlFor="contact-service">
        {t.contact.service}
        <select id="contact-service" name="serviceSlug" value={serviceSlug} onChange={(event) => setServiceSlug(event.target.value)}>
          {services.map((service) => <option key={service.slug} value={service.slug}>{service.navLabel}</option>)}
        </select>
      </label>
      <label htmlFor="contact-budget">{t.contact.budget}<input id="contact-budget" name="budgetRange" value={form.budgetRange} onChange={update} /></label>
      <label htmlFor="contact-timeline">{t.contact.timeline}<input id="contact-timeline" name="timeline" value={form.timeline} onChange={update} /></label>
      <label className="full" htmlFor="contact-message">
        {t.contact.message}
        <textarea
          id="contact-message"
          required
          name="message"
          value={form.message}
          onChange={update}
          placeholder={t.contact.placeholder}
          aria-describedby={messageHelpId}
        ></textarea>
        <span className="field-help" id={messageHelpId}>{t.contact.placeholder}</span>
      </label>
      <button className="button" type="submit">{t.cta.send}</button>
    </form>
  );
}
