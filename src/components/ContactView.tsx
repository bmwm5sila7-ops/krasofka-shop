import { FormEvent, useState } from 'react';
import { CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { ContactSubmission } from '../types/store';
import { isValidEmail, sanitizeInput } from '../utils/security';

export function ContactView() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sentRecord, setSentRecord] = useState<ContactSubmission | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const cleanName = sanitizeInput(name, 80);
    const cleanEmail = sanitizeInput(email, 120);
    const cleanSubject = sanitizeInput(subject, 120);
    const cleanMessage = sanitizeInput(message, 600);

    const nextErrors: Record<string, string> = {};
    if (cleanName.length < 2) {
      nextErrors.name = 'Ismingizni kiriting.';
    }
    if (!isValidEmail(cleanEmail)) {
      nextErrors.email = 'To‘g‘ri elektron pochta manzilini kiriting.';
    }
    if (cleanMessage.length < 10) {
      nextErrors.message = 'Xabar matni kamida 10 ta belgidan iborat bo‘lishi kerak.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const submission: ContactSubmission = {
      id: `MSG-${Math.floor(1000 + Math.random() * 9000)}`,
      name: cleanName,
      email: cleanEmail,
      subject: cleanSubject || 'Umumiy murojaat',
      message: cleanMessage,
      createdAt: new Date().toLocaleTimeString('uz-UZ', {
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    setSentRecord(submission);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="pb-8 border-b border-zinc-200">
        <p className="text-xs font-medium text-zinc-500">Sneaker Zone · Aloqa</p>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-zinc-950 mt-1">
          Biz bilan bog‘laning
        </h1>
        <p className="text-sm sm:text-base text-zinc-600 mt-2 max-w-2xl">
          O‘lcham tanlash, buyurtma holati yoki hamkorlik bo‘yicha savollaringiz bo‘lsa,
          quyidagi forma orqali murojaat qiling.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Showroom Details */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl border border-zinc-200 bg-zinc-50 space-y-5">
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-zinc-500">Manzil</p>
                <p className="text-sm font-medium text-zinc-950 mt-0.5">
                  Toshkent shahri, Yunusobod tumani, Amir Temur shoh ko‘chasi, 42-uy
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Phone className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-zinc-500">Telefon</p>
                <p className="font-mono text-sm font-medium text-zinc-950 mt-0.5 tabular-nums">
                  +998 (71) 200-45-90
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-zinc-500">Elektron pochta</p>
                <p className="text-sm font-medium text-zinc-950 mt-0.5">
                  hello@sneakerzone.uz
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-zinc-900 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-xs font-semibold text-zinc-500">Ish vaqti</p>
                <p className="text-sm font-medium text-zinc-950 mt-0.5">
                  Har kuni, 10:00 dan 21:00 gacha
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Validated Contact Form */}
        <div className="lg:col-span-7">
          {sentRecord && (
            <div className="mb-6 p-5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-3">
              <CheckCircle2
                className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div className="text-xs text-emerald-900 space-y-1">
                <p className="font-semibold text-sm">
                  Murojaatingiz qabul qilindi ({sentRecord.id})
                </p>
                <p>
                  {sentRecord.name}, xabaringiz saqlandi. Eslatma: bu namunaviy frontend
                  ilova bo‘lgani uchun xabar tashqi serverga yuborilmadi.
                </p>
              </div>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            className="p-6 sm:p-8 rounded-2xl border border-zinc-200 bg-white space-y-5"
          >
            <h2 className="font-display text-xl font-bold text-zinc-950">
              Xabar yuborish
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Ismingiz *
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  maxLength={80}
                  placeholder="Aziza Olimova"
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
                />
                {errors.name && (
                  <p className="text-xs text-rose-600 mt-1">{errors.name}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-semibold text-zinc-800 mb-1.5"
                >
                  Elektron pochta *
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  maxLength={120}
                  placeholder="name@example.com"
                  className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
                />
                {errors.email && (
                  <p className="text-xs text-rose-600 mt-1">{errors.email}</p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="block text-xs font-semibold text-zinc-800 mb-1.5"
              >
                Mavzu (ixtiyoriy)
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                maxLength={120}
                placeholder="O‘lcham tanlash yoki yetkazib berish"
                className="w-full h-11 px-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="block text-xs font-semibold text-zinc-800 mb-1.5"
              >
                Xabar matni *
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                maxLength={600}
                placeholder="Savolingizni batafsil yozing..."
                className="w-full p-3.5 rounded-lg border border-zinc-200 text-sm text-zinc-950 focus:outline-none focus:border-zinc-950 resize-none"
              />
              {errors.message && (
                <p className="text-xs text-rose-600 mt-1">{errors.message}</p>
              )}
            </div>

            <button
              type="submit"
              className="inline-flex items-center justify-center px-6 h-11 rounded-lg bg-zinc-950 hover:bg-blue-600 text-white text-sm font-semibold transition-colors"
            >
              Xabarni yuborish
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
