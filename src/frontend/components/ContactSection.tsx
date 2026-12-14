import React, { useState, useEffect } from 'react';
import {
  Mail,
  MapPin,
  Phone,
  Clock,
  CheckCircle2,
  AlertCircle,
  Send,
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { OFFICES, SERVICES } from '../data/companyData';
import { SectionReveal, SectionHeading, NATURAL_EASE } from './MotionPrimitives';

interface ContactSectionProps {
  preselectedTopic?: string;
}

interface FormState {
  fullName: string;
  email: string;
  company: string;
  service: string;
  timeline: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  message?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ preselectedTopic }) => {
  const [selectedOfficeId, setSelectedOfficeId] = useState(OFFICES[0].id);
  const [focusedField, setFocusedField] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormState>({
    fullName: '',
    email: '',
    company: '',
    service: SERVICES[0].title,
    timeline: '1–3 Months',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!preselectedTopic) return;
    const matchedService = SERVICES.find((s) => s.title === preselectedTopic);
    if (matchedService) {
      setFormData((prev) => ({
        ...prev,
        service: matchedService.title,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        message: `Interested in discussing a project similar to: ${preselectedTopic}.`,
      }));
    }
    setSubmitted(false);
  }, [preselectedTopic]);

  const activeOffice = OFFICES.find((o) => o.id === selectedOfficeId) ?? OFFICES[0];

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      nextErrors.email = 'Please enter a valid work email address.';
    }
    if (!formData.message.trim() || formData.message.trim().length < 12) {
      nextErrors.message = 'Please share a brief summary of your project goals (at least 12 characters).';
    }
    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      fullName: '',
      email: '',
      company: '',
      service: SERVICES[0].title,
      timeline: '1–3 Months',
      message: '',
    });
  };

  const labelFocusClass = (field: string) =>
    `block text-sm font-semibold mb-1.5 transition-colors duration-150 ${
      focusedField === field ? 'text-[#2563EB]' : 'text-[#172554]'
    }`;

  return (
    <section id="contact" className="bg-[#E6FAFC] py-20 sm:py-24 lg:py-28 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Channels & Interactive Office Switcher */}
          <SectionReveal direction="left" className="lg:col-span-5">
            <SectionHeading
              kicker="Start a Conversation"
              title="Tell us what you are building next."
              subtitle="Share your scope or technical challenge. A Principal Architect responds within one business day with proposed next steps."
            />

            <div className="mt-8 bg-white rounded-2xl border border-[#BAE6FD] p-6 shadow-[0_10px_28px_-14px_rgba(23,37,84,0.1)]">
              <p className="text-xs font-semibold text-[#64748B] mb-3">
                Select Regional Office
              </p>
              <div
                role="tablist"
                aria-label="Global Offices"
                className="grid grid-cols-3 gap-1.5 p-1 bg-[#F5F8FF] border border-[#DCEBFF] rounded-xl mb-6"
              >
                {OFFICES.map((office) => {
                  const active = office.id === activeOffice.id;
                  return (
                    <motion.button
                      key={office.id}
                      role="tab"
                      type="button"
                      aria-selected={active}
                      whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                      onClick={() => setSelectedOfficeId(office.id)}
                      className={`py-2 px-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#2563EB] text-white shadow-xs'
                          : 'text-[#475569] hover:text-[#172554]'
                      }`}
                    >
                      {office.city}
                    </motion.button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeOffice.id}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: NATURAL_EASE }}
                  className="space-y-4 text-sm"
                >
                  <div>
                    <p className="font-bold text-[#172554]">{activeOffice.country}</p>
                  </div>

                  <div className="flex items-start gap-3 text-[#475569]">
                    <MapPin className="w-4 h-4 text-[#2563EB] mt-1 shrink-0" aria-hidden="true" />
                    <span>{activeOffice.address}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[#475569]">
                    <Phone className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{activeOffice.phone}</span>
                  </div>

                  <div className="flex items-center gap-3 text-[#475569]">
                    <Clock className="w-4 h-4 text-[#06B6D4] shrink-0" aria-hidden="true" />
                    <span>Business Hours: {activeOffice.timezone}</span>
                  </div>

                  <div className="pt-4 border-t border-[#EAF2FF] flex items-center gap-3 text-[#172554] font-medium">
                    <Mail className="w-4 h-4 text-[#2563EB] shrink-0" aria-hidden="true" />
                    <a
                      href="mailto:hello@bluecresttech.com"
                      className="hover:text-[#2563EB] transition-colors"
                    >
                      hello@bluecresttech.com
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </SectionReveal>

          {/* Right Column: Validated Lead Capture Form with Animated Focus & Submit States */}
          <SectionReveal direction="right" delay={0.08} className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-[#BAE6FD] p-6 sm:p-8 lg:p-10 shadow-[0_18px_42px_-16px_rgba(23,37,84,0.12)]">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="submitted"
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    transition={{ duration: 0.28, ease: NATURAL_EASE }}
                    className="py-10 text-center max-w-md mx-auto"
                  >
                    <div className="w-14 h-14 rounded-2xl bg-[#E6FAFC] text-[#06B6D4] flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <h3 className="text-2xl font-bold text-[#172554]">Inquiry received</h3>
                    <p className="mt-3 text-sm sm:text-base text-[#475569] leading-relaxed">
                      Thank you,{' '}
                      <span className="font-semibold text-[#172554]">{formData.fullName}</span>.
                      We have logged your brief regarding{' '}
                      <span className="font-semibold text-[#172554]">{formData.service}</span> and
                      will reply to{' '}
                      <span className="font-semibold text-[#172554]">{formData.email}</span> within
                      one business day.
                    </p>
                    <motion.button
                      type="button"
                      whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
                      onClick={handleReset}
                      className="mt-7 px-5 py-2.5 text-sm font-semibold text-[#2563EB] bg-[#EAF2FF] hover:bg-[#DCEBFF] rounded-xl transition-colors cursor-pointer"
                    >
                      Submit Another Inquiry
                    </motion.button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="space-y-5"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-name" className={labelFocusClass('fullName')}>
                          Full Name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={formData.fullName}
                          onFocus={() => setFocusedField('fullName')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setFormData({ ...formData, fullName: e.target.value });
                            if (errors.fullName) setErrors({ ...errors, fullName: undefined });
                          }}
                          placeholder="e.g. Rohan Sharma"
                          aria-invalid={Boolean(errors.fullName)}
                          className={`w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                            errors.fullName
                              ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                              : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                          }`}
                        />
                        {errors.fullName && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.fullName}</span>
                          </p>
                        )}
                      </div>

                      <div>
                        <label htmlFor="contact-email" className={labelFocusClass('email')}>
                          Work Email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={formData.email}
                          onFocus={() => setFocusedField('email')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => {
                            setFormData({ ...formData, email: e.target.value });
                            if (errors.email) setErrors({ ...errors, email: undefined });
                          }}
                          placeholder="rohan@company.com"
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white ${
                            errors.email
                              ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                              : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                          }`}
                        />
                        {errors.email && (
                          <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label htmlFor="contact-company" className={labelFocusClass('company')}>
                          Company / Organization
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onFocus={() => setFocusedField('company')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                          placeholder="Acme Logistics Pvt Ltd"
                          className="w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border border-[#DCEBFF] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/12 transition-all duration-150"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-timeline" className={labelFocusClass('timeline')}>
                          Target Launch Window
                        </label>
                        <select
                          id="contact-timeline"
                          value={formData.timeline}
                          onFocus={() => setFocusedField('timeline')}
                          onBlur={() => setFocusedField(null)}
                          onChange={(e) => setFormData({ ...formData, timeline: e.target.value })}
                          className="w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border border-[#DCEBFF] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/12 transition-all duration-150"
                        >
                          <option value="Immediate (< 1 Month)">Immediate (&lt; 1 Month)</option>
                          <option value="1–3 Months">1–3 Months</option>
                          <option value="3–6 Months">3–6 Months</option>
                          <option value="Exploratory / Roadmap">Exploratory / Roadmap</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-service" className={labelFocusClass('service')}>
                        Primary Area of Interest
                      </label>
                      <select
                        id="contact-service"
                        value={formData.service}
                        onFocus={() => setFocusedField('service')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border border-[#DCEBFF] focus:border-[#2563EB] focus:bg-white focus:outline-none focus:ring-4 focus:ring-[#2563EB]/12 transition-all duration-150"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.title}>
                            {service.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className={labelFocusClass('message')}>
                        Project Overview *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onFocus={() => setFocusedField('message')}
                        onBlur={() => setFocusedField(null)}
                        onChange={(e) => {
                          setFormData({ ...formData, message: e.target.value });
                          if (errors.message) setErrors({ ...errors, message: undefined });
                        }}
                        placeholder="Briefly describe your product goals, current architecture, or key challenges..."
                        aria-invalid={Boolean(errors.message)}
                        className={`w-full px-4 py-3 text-sm text-[#172554] bg-[#F5F8FF] rounded-xl border transition-all duration-150 focus:outline-none focus:bg-white resize-y ${
                          errors.message
                            ? 'border-red-500 focus:ring-4 focus:ring-red-100'
                            : 'border-[#DCEBFF] focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/12'
                        }`}
                      />
                      {errors.message && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-600">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
                      <p className="text-xs text-[#64748B]">
                        NDA available prior to technical discovery.
                      </p>
                      <motion.button
                        type="submit"
                        whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.02 }}
                        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                        transition={{ duration: 0.16, ease: NATURAL_EASE }}
                        className="group inline-flex items-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-xl shadow-[0_10px_22px_-6px_rgba(37,99,235,0.45)] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2563EB]"
                      >
                        <span>Send Project Inquiry</span>
                        <Send
                          className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </motion.button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </SectionReveal>
        </div>
      </div>
    </section>
  );
};
