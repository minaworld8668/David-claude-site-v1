import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, CheckCircle, AlertCircle, Loader } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// Google Apps Script Web App URL. Set this in  david-nguyen-site/.env.local :
//   VITE_APPS_SCRIPT_URL=https://script.google.com/macros/s/XXXX/exec
// ─────────────────────────────────────────────────────────────────────────────
const APPS_SCRIPT_URL = import.meta.env.VITE_APPS_SCRIPT_URL || '';

const COUNTRIES = [
  'Afghanistan','Albania','Algeria','Andorra','Angola','Antigua and Barbuda',
  'Argentina','Armenia','Australia','Austria','Azerbaijan','Bahamas','Bahrain',
  'Bangladesh','Barbados','Belarus','Belgium','Belize','Benin','Bhutan',
  'Bolivia','Bosnia and Herzegovina','Botswana','Brazil','Brunei','Bulgaria',
  'Burkina Faso','Burundi','Cabo Verde','Cambodia','Cameroon','Canada',
  'Central African Republic','Chad','Chile','China','Colombia','Comoros',
  'Congo (Brazzaville)','Congo (Kinshasa)','Costa Rica','Croatia','Cuba',
  'Cyprus','Czech Republic','Denmark','Djibouti','Dominica','Dominican Republic',
  'Ecuador','Egypt','El Salvador','Equatorial Guinea','Eritrea','Estonia',
  'Eswatini','Ethiopia','Fiji','Finland','France','Gabon','Gambia','Georgia',
  'Germany','Ghana','Greece','Grenada','Guatemala','Guinea','Guinea-Bissau',
  'Guyana','Haiti','Honduras','Hungary','Iceland','India','Indonesia','Iran',
  'Iraq','Ireland','Israel','Italy','Jamaica','Japan','Jordan','Kazakhstan',
  'Kenya','Kiribati','Kuwait','Kyrgyzstan','Laos','Latvia','Lebanon','Lesotho',
  'Liberia','Libya','Liechtenstein','Lithuania','Luxembourg','Madagascar',
  'Malawi','Malaysia','Maldives','Mali','Malta','Marshall Islands','Mauritania',
  'Mauritius','Mexico','Micronesia','Moldova','Monaco','Mongolia','Montenegro',
  'Morocco','Mozambique','Myanmar','Namibia','Nauru','Nepal','Netherlands',
  'New Zealand','Nicaragua','Niger','Nigeria','North Korea','North Macedonia',
  'Norway','Oman','Pakistan','Palau','Palestine','Panama','Papua New Guinea',
  'Paraguay','Peru','Philippines','Poland','Portugal','Qatar','Romania',
  'Russia','Rwanda','Saint Kitts and Nevis','Saint Lucia',
  'Saint Vincent and the Grenadines','Samoa','San Marino',
  'Sao Tome and Principe','Saudi Arabia','Senegal','Serbia','Seychelles',
  'Sierra Leone','Singapore','Slovakia','Slovenia','Solomon Islands','Somalia',
  'South Africa','South Korea','South Sudan','Spain','Sri Lanka','Sudan',
  'Suriname','Sweden','Switzerland','Syria','Taiwan','Tajikistan','Tanzania',
  'Thailand','Timor-Leste','Togo','Tonga','Trinidad and Tobago','Tunisia',
  'Turkey','Turkmenistan','Tuvalu','Uganda','Ukraine','United Arab Emirates',
  'United Kingdom','United States','Uruguay','Uzbekistan','Vanuatu',
  'Vatican City','Venezuela','Vietnam','Yemen','Zambia','Zimbabwe',
];

const DIAL_CODES = [
  '+84','+1','+44','+61','+65','+81','+82','+86','+91','+62','+60','+66','+63',
  '+49','+33','+39','+34','+55','+52','+971','+966','+31','+41','+46','+47','+45',
  '+48','+351','+90','+7','+27','+20','+234','+254','+92','+880','+94','+95',
  '+856','+855','+670','+853','+852','+886','+972',
];

type Status = 'idle' | 'sending' | 'success' | 'error';

export default function ContactSection() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const [form, setForm] = useState({
    fullName: '',
    country: '',
    email: '',
    dialCode: '+84',
    phoneNumber: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [errorMsg, setErrorMsg] = useState('');

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!APPS_SCRIPT_URL) {
      setErrorMsg('Form chưa cấu hình URL Apps Script (.env.local).');
      setStatus('error');
      return;
    }

    setStatus('sending');
    setErrorMsg('');

    const combinedPhone = form.phoneNumber
      ? `${form.dialCode} ${form.phoneNumber}`.trim()
      : '';

    // form-urlencoded body — works with mode:'no-cors'; read via e.parameter in Apps Script
    const body = new URLSearchParams({
      fullName: form.fullName,
      country: form.country,
      email: form.email,
      phoneNumber: combinedPhone,
      message: form.message,
    });

    try {
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        body,
      });
      // no-cors => opaque response; if no network error we treat as sent
      setStatus('success');
      setForm({ fullName: '', country: '', email: '', dialCode: '+84', phoneNumber: '', message: '' });
    } catch {
      setErrorMsg('Không gửi được. Vui lòng thử lại.');
      setStatus('error');
    }
  }

  const inputBase =
    'w-full bg-transparent text-white placeholder:text-white/40 outline-none ' +
    'border-b border-white/30 pb-3 focus:border-white transition-colors duration-300';
  const labelClass = 'text-white/70 tracking-widest uppercase font-medium';
  const labelSize = { fontSize: 'clamp(0.6rem, 0.75vw, 0.7rem)' };
  const fieldSize = { fontSize: 'clamp(0.875rem, 1.2vw, 1rem)' };

  return (
    <section
      ref={ref}
      id="contact"
      className="bg-black py-20 md:py-32 px-4 md:px-6 overflow-hidden bg-[radial-gradient(ellipse_at_bottom,_rgba(255,255,255,0.025)_0%,_transparent_70%)]"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          className="mb-14 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <p className="text-white/50 tracking-widest uppercase mb-5" style={{ fontSize: 'clamp(0.65rem, 0.9vw, 0.8rem)' }}>
            Direct Access
          </p>
          <h2
            className="text-fluid-h1 text-white tracking-tight leading-[1.1] mb-6"
            style={{ fontFamily: "'Instrument Serif', serif" }}
          >
            Need to meet David? <em className="italic text-white/50">Fill here.</em>
          </h2>
          <p className="text-white/60 max-w-xl leading-relaxed" style={{ fontSize: 'clamp(0.85rem, 1.1vw + 0.05rem, 1rem)' }}>
            Whether you represent an enterprise, a research institution, or an initiative
            that aligns with David's work — share your details and he will be in touch.
          </p>
        </motion.div>

        {/* Card */}
        <motion.div
          className="liquid-glass rounded-3xl p-8 md:p-12 lg:p-16"
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          {status === 'success' ? (
            <div className="flex flex-col items-center text-center gap-6 py-12">
              <CheckCircle size={48} className="text-white/70" />
              <h3 className="text-white" style={{ fontFamily: "'Instrument Serif', serif", fontSize: 'clamp(1.25rem, 2.5vw + 0.2rem, 2rem)' }}>
                Message received.
              </h3>
              <p className="text-white/60 max-w-md" style={{ fontSize: 'clamp(0.8rem, 1vw, 0.9rem)' }}>
                David's team will review your inquiry and reach out within 2–3 business days.
              </p>
              <button
                onClick={() => setStatus('idle')}
                className="liquid-glass rounded-full px-8 py-3 text-white/80 hover:text-white hover:bg-white/5 transition-all mt-4"
                style={{ fontSize: 'clamp(0.75rem, 1vw, 0.875rem)' }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-10 md:space-y-12">
              {/* Full Name + Country */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <div className="flex flex-col gap-2">
                  <label htmlFor="fullName" className={labelClass} style={labelSize}>Full Name *</label>
                  <input id="fullName" name="fullName" type="text" required
                    value={form.fullName} onChange={handleChange}
                    placeholder="David Nguyen" className={inputBase} style={fieldSize} />
                </div>
                <div className="flex flex-col gap-2">
                  <label htmlFor="country" className={labelClass} style={labelSize}>Country *</label>
                  <select id="country" name="country" required
                    value={form.country} onChange={handleChange}
                    className={`${inputBase} appearance-none cursor-pointer`} style={fieldSize}>
                    <option value="" disabled style={{ background: '#0a0a0a', color: '#fff' }}>Select country…</option>
                    {COUNTRIES.map((c) => (
                      <option key={c} value={c} style={{ background: '#0a0a0a', color: '#fff' }}>{c}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Email + Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
                <div className="flex flex-col gap-2">
                  <label htmlFor="email" className={labelClass} style={labelSize}>Email *</label>
                  <input id="email" name="email" type="email" required
                    value={form.email} onChange={handleChange}
                    placeholder="you@company.com" className={inputBase} style={fieldSize} />
                </div>
                <div className="flex flex-col gap-2">
                  <label className={labelClass} style={labelSize}>Phone Number</label>
                  <div className="flex items-end gap-2 border-b border-white/30 pb-3 focus-within:border-white transition-colors duration-300">
                    <select name="dialCode" value={form.dialCode} onChange={handleChange}
                      className="bg-transparent text-white outline-none appearance-none cursor-pointer shrink-0"
                      style={{ fontSize: 'clamp(0.8rem, 1.1vw, 0.95rem)' }}>
                      {DIAL_CODES.map((d) => (
                        <option key={d} value={d} style={{ background: '#0a0a0a', color: '#fff' }}>{d}</option>
                      ))}
                    </select>
                    <span className="text-white/20 select-none">|</span>
                    <input id="phoneNumber" name="phoneNumber" type="tel"
                      value={form.phoneNumber} onChange={handleChange}
                      placeholder="912 345 678"
                      className="flex-1 bg-transparent text-white placeholder:text-white/40 outline-none"
                      style={fieldSize} />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message" className={labelClass} style={labelSize}>Message *</label>
                <textarea id="message" name="message" required rows={5}
                  value={form.message} onChange={handleChange}
                  placeholder="Please describe your inquiry, organization, and how you see David contributing to your goals…"
                  className={`${inputBase} resize-none`} style={fieldSize} />
              </div>

              {status === 'error' && (
                <div className="flex items-center gap-3 text-white/70" style={{ fontSize: 'clamp(0.75rem, 0.9vw, 0.85rem)' }}>
                  <AlertCircle size={16} className="shrink-0" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <p className="text-white/35" style={{ fontSize: 'clamp(0.6rem, 0.75vw, 0.7rem)' }}>
                  Your information is kept private and never shared.
                </p>
                <motion.button type="submit" disabled={status === 'sending'}
                  className="liquid-glass rounded-full flex items-center gap-3 px-7 py-3 text-white disabled:opacity-50 shrink-0 group"
                  style={{ fontSize: 'clamp(0.8rem, 1vw, 0.9rem)' }}
                  whileHover={status !== 'sending' ? { scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' } : {}}
                  whileTap={status !== 'sending' ? { scale: 0.96 } : {}}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}>
                  {status === 'sending' ? (
                    <><Loader size={16} className="animate-spin" /><span>Sending…</span></>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <div className="bg-white rounded-full p-1.5 text-black transition-transform duration-300 group-hover:translate-x-1">
                        <ArrowRight size={14} />
                      </div>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
