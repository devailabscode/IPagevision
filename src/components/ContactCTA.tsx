import React, { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa6';
import SocialLinks from './SocialLinks';
import { CONTACT_EMAIL, OFFICE_PHONE, WHATSAPP_CONTACT, WHATSAPP_NUMBER, mailtoUrl, telUrl, whatsappUrl } from '../enquiry';

const FIELD = 'w-full px-3 py-2 rounded bg-[#23201b] text-white border border-orange-500 focus:outline-none focus:border-white focus:ring-1 focus:ring-white placeholder-gray-400 text-base md:text-sm';
const LABEL = 'block text-orange-300 mb-1';

const ContactCTA: React.FC = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sentVia, setSentVia] = useState<'email' | 'whatsapp' | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const button = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const body = `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone}\n\n${form.message}`;
    if (button?.value === 'whatsapp') {
      window.open(whatsappUrl(body), '_blank', 'noopener');
      setSentVia('whatsapp');
    } else {
      window.location.href = mailtoUrl(`Website enquiry from ${form.name}`, body);
      setSentVia('email');
    }
  };

  return (
    <section className="bg-black py-16 px-6 md:px-12 lg:px-24">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center pt-12">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold text-white">Contact Form</h2>
          <p className="text-lg text-gray-200">
            Tell us about your project in the form, then send it by email or WhatsApp. You can also write to{' '}
            <a className="underline hover:text-white" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
          <dl className="text-lg text-gray-200 space-y-1">
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-gray-400">WhatsApp:</dt>
              <dd>
                {WHATSAPP_CONTACT},{' '}
                <a className="hover:text-white whitespace-nowrap" href={telUrl(WHATSAPP_NUMBER)}>{WHATSAPP_NUMBER}</a>
              </dd>
            </div>
            <div className="flex flex-wrap gap-x-2">
              <dt className="text-gray-400">Office:</dt>
              <dd><a className="hover:text-white whitespace-nowrap" href={telUrl(OFFICE_PHONE)}>{OFFICE_PHONE}</a></dd>
            </div>
          </dl>
          <div className="flex justify-center pt-4">
            <a
              href={whatsappUrl("Hi, I'm interested in your services.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-green-700 text-white px-4 py-2 font-semibold hover:bg-green-800 transition-colors rounded-lg text-lg"
            >
              <span className="mr-2"><FaWhatsapp size={24} /></span>
              Contact via WhatsApp
            </a>
          </div>
          <SocialLinks size={28} className="justify-center pt-6" />
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className={LABEL} htmlFor="name">Name</label>
            <input type="text" id="name" name="name" autoComplete="name" value={form.name} onChange={handleChange} required className={FIELD} placeholder="Your name" />
          </div>
          <div>
            <label className={LABEL} htmlFor="email">Email</label>
            <input type="email" id="email" name="email" autoComplete="email" value={form.email} onChange={handleChange} required className={FIELD} placeholder="you@email.com" />
          </div>
          <div>
            <label className={LABEL} htmlFor="phone">Phone</label>
            <input type="tel" id="phone" name="phone" autoComplete="tel" value={form.phone} onChange={handleChange} required className={FIELD} placeholder="Phone number" />
          </div>
          <div>
            <label className={LABEL} htmlFor="message">Message</label>
            <textarea id="message" name="message" value={form.message} onChange={handleChange} required rows={3} className={FIELD} placeholder="How can we help you?" />
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <button type="submit" value="email" className="flex-1 py-3 rounded bg-orange-400 text-black font-semibold hover:bg-white transition-colors">
              Send by email
            </button>
            <button type="submit" value="whatsapp" className="flex-1 py-3 rounded bg-green-700 text-white font-semibold hover:bg-green-800 transition-colors">
              Send on WhatsApp
            </button>
          </div>
          <p role="status" className="text-orange-300 min-h-[3rem]">
            {sentVia && (
              <>
                Your message is ready in {sentVia === 'email' ? 'your email app' : 'WhatsApp'}. Press send there to reach us.
                {' '}If nothing opened, write to <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </>
            )}
          </p>
        </form>
      </div>
    </section>
  );
};

export default ContactCTA;
