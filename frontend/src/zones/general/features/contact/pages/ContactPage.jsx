import { useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Clock3,
  GraduationCap,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";

import "./ContactPage.css";

const contactOptions = [
  {
    icon: Mail,
    title: "Email support",
    description: "Questions about the platform or your learning journey?",
    value: "support@eduagent.example",
    label: "General enquiries",
  },
  {
    icon: MessageCircle,
    title: "Project feedback",
    description: "Share an idea that could make EduAgent better.",
    value: "feedback@eduagent.example",
    label: "Ideas and suggestions",
  },
  {
    icon: Clock3,
    title: "Response time",
    description: "We aim to respond to enquiries as soon as possible.",
    value: "Within 1–2 working days",
    label: "Typical response",
  },
];

const faqs = [
  {
    question: "What is EduAgent?",
    answer:
      "EduAgent is an AI-powered learning platform concept designed to help learners explore courses, follow structured roadmaps, practise skills, and receive personalized learning support.",
  },
  {
    question: "Do I need an account to explore courses?",
    answer:
      "You can explore the public sections of the platform without signing in. Features that require a learner profile can be accessed after registration, once authentication is connected.",
  },
  {
    question: "How does the AI learning assistant help?",
    answer:
      "The planned AI assistant can explain concepts, answer learning questions, and guide learners through difficult topics. Its responses depend on the AI service and backend integration enabled by the project.",
  },
  {
    question: "Can I suggest a new feature?",
    answer:
      "Absolutely. Use the contact form to describe your idea, choose the relevant topic, and provide your email address if you would like a reply.",
  },
];

const initialForm = {
  name: "",
  email: "",
  topic: "General enquiry",
  subject: "",
  message: "",
};

function ContactPage() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const updateField = (event) => {
    const { name, value } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value,
    }));

    setErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setSubmitted(false);
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    } else if (form.name.trim().length < 2) {
      nextErrors.name = "Your name must contain at least 2 characters.";
    }

    if (!form.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!form.subject.trim()) {
      nextErrors.subject = "Please enter a subject.";
    }

    if (!form.message.trim()) {
      nextErrors.message = "Please write a message.";
    } else if (form.message.trim().length < 15) {
      nextErrors.message = "Please write at least 15 characters.";
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateForm();
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setSubmitted(false);
      return;
    }

    // Frontend demo only: no email or database request is made here.
    setSubmitted(true);
    setForm(initialForm);
    setErrors({});
  };

  return (
    <main className="contact-page">
      {/* Hero */}
      <section className="contact-hero">
        <div className="contact-hero-grid" aria-hidden="true" />

        <motion.div
          className="contact-hero-copy"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
        >
          <div className="contact-eyebrow">
            <Sparkles size={15} />
            <span>LET'S START A CONVERSATION</span>
          </div>

          <h1>
            Great learning
            <br />
            starts with a <span>hello.</span>
          </h1>

          <p>
            Questions, ideas, feedback, or just curious about EduAgent?
            We’re here to help you take the next step in your learning journey.
          </p>

          <div className="contact-hero-actions">
            <a href="#contact-form" className="contact-primary-btn">
              Send us a message <ArrowRight size={17} />
            </a>

            <a href="#contact-faq" className="contact-text-link">
              Explore FAQs <ArrowDownRight size={17} />
            </a>
          </div>

          <div className="contact-hero-note">
            <span className="contact-status-dot" />
            <span>Curiosity is always welcome here.</span>
          </div>
        </motion.div>

        <motion.div
          className="contact-hero-art"
          initial={{ opacity: 0, scale: 0.92, x: 20 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.75, delay: 0.12 }}
        >
          <div className="contact-orbit contact-orbit-one" />
          <div className="contact-orbit contact-orbit-two" />

          <motion.div
            className="contact-art-center"
            animate={{ y: [0, -9, 0], rotate: [0, 2, 0] }}
            transition={{
              duration: 5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="contact-art-icon">
              <Headphones size={40} strokeWidth={1.5} />
            </div>
            <span>We're listening</span>
            <small>Your next idea starts here.</small>
          </motion.div>

          <motion.div
            className="contact-float-card contact-float-top"
            animate={{ y: [0, -7, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
          >
            <span className="contact-float-icon">
              <MessageCircle size={19} />
            </span>
            <span>
              <strong>Have a question?</strong>
              <small>Let's figure it out.</small>
            </span>
          </motion.div>

          <motion.div
            className="contact-float-card contact-float-bottom"
            animate={{ y: [0, 7, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
          >
            <CheckCircle2 size={21} />
            <span>
              <strong>Ideas matter</strong>
              <small>Help us improve.</small>
            </span>
          </motion.div>

          <div className="contact-art-spark contact-art-spark-one">✳</div>
          <div className="contact-art-spark contact-art-spark-two">✦</div>
        </motion.div>
      </section>

      {/* Contact information */}
      <section className="contact-info-section">
        <div className="contact-section-heading">
          <span className="contact-section-kicker">REACH OUT</span>
          <h2>How can we help you?</h2>
          <p>
            Pick the topic that best describes what you need. We’ll make it
            easier to find the right direction.
          </p>
        </div>

        <div className="contact-info-grid">
          {contactOptions.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className="contact-info-card"
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
              >
                <div className="contact-info-card-top">
                  <span className="contact-info-icon">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <ArrowUpRight size={19} className="contact-info-arrow" />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <strong>{item.value}</strong>
                <span className="contact-info-label">{item.label}</span>
              </motion.article>
            );
          })}
        </div>

        <div className="contact-note-banner">
          <div className="contact-note-icon">
            <MapPin size={20} />
          </div>
          <div>
            <strong>Built around your learning journey</strong>
            <p>
              EduAgent is a learning-platform project. Contact details shown
              here are illustrative and should be replaced with your actual
              project contact information before deployment.
            </p>
          </div>
        </div>
      </section>

      {/* Contact form */}
      <section className="contact-form-section" id="contact-form">
        <div className="contact-form-layout">
          <motion.div
            className="contact-form-aside"
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className="contact-section-kicker">YOUR MESSAGE MATTERS</span>
            <h2>
              Tell us what’s
              <br />
              on your <span>mind.</span>
            </h2>

            <p>
              Share your question or idea. Give us a little context, and we’ll
              help you find the right next step.
            </p>

            <div className="contact-promise-list">
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>Clear, straightforward communication</p>
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>Space for your feedback and ideas</p>
              </div>
              <div>
                <span><CheckCircle2 size={17} /></span>
                <p>A learning experience built to improve</p>
              </div>
            </div>

            <div className="contact-aside-footer">
              <div className="contact-aside-avatar">
                <GraduationCap size={23} />
              </div>
              <div>
                <strong>Made for curious minds</strong>
                <span>Learn. Build. Grow.</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="contact-form-card"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.1 }}
          >
            <div className="contact-form-card-heading">
              <div>
                <span className="contact-section-kicker">CONTACT FORM</span>
                <h3>Send a message</h3>
              </div>
              <span className="contact-form-heading-icon">
                <Send size={20} />
              </span>
            </div>

            <AnimatePresence mode="wait">
              {submitted && (
                <motion.div
                  className="contact-success-message"
                  role="status"
                  initial={{ opacity: 0, height: 0, y: -8 }}
                  animate={{ opacity: 1, height: "auto", y: 0 }}
                  exit={{ opacity: 0, height: 0 }}
                >
                  <CheckCircle2 size={21} />
                  <div>
                    <strong>Message validated successfully!</strong>
                    <p>
                      This frontend demo does not send or store your message.
                      Connect the contact API to submit it for real.
                    </p>
                  </div>
                  <button
                    type="button"
                    className="contact-success-close"
                    aria-label="Dismiss success message"
                    onClick={() => setSubmitted(false)}
                  >
                    <X size={17} />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} noValidate>
              <div className="contact-field-grid">
                <div className="contact-field">
                  <label htmlFor="contact-name">Your name *</label>
                  <div className={`contact-input-wrap ${errors.name ? "has-error" : ""}`}>
                    <UserRound size={17} />
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Enter your name"
                      value={form.name}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                    />
                  </div>
                  {errors.name && (
                    <span className="contact-field-error" id="contact-name-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="contact-field">
                  <label htmlFor="contact-email">Email address *</label>
                  <div className={`contact-input-wrap ${errors.email ? "has-error" : ""}`}>
                    <Mail size={17} />
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={updateField}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "contact-email-error" : undefined}
                    />
                  </div>
                  {errors.email && (
                    <span className="contact-field-error" id="contact-email-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-topic">What is this about?</label>
                <div className="contact-select-wrap">
                  <select
                    id="contact-topic"
                    name="topic"
                    value={form.topic}
                    onChange={updateField}
                  >
                    <option>General enquiry</option>
                    <option>Courses and learning</option>
                    <option>AI tutor and features</option>
                    <option>Technical issue</option>
                    <option>Feedback and suggestions</option>
                    <option>Partnership or collaboration</option>
                  </select>
                  <ChevronDown size={17} />
                </div>
              </div>

              <div className="contact-field">
                <label htmlFor="contact-subject">Subject *</label>
                <input
                  className={`contact-plain-input ${errors.subject ? "has-error" : ""}`}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="What would you like to discuss?"
                  value={form.subject}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                />
                {errors.subject && (
                  <span className="contact-field-error" id="contact-subject-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="contact-field">
                <div className="contact-message-label-row">
                  <label htmlFor="contact-message">Your message *</label>
                  <span>{form.message.length}/1000</span>
                </div>
                <textarea
                  className={`contact-plain-input contact-textarea ${errors.message ? "has-error" : ""}`}
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={1000}
                  placeholder="Tell us a little more about your question or idea..."
                  value={form.message}
                  onChange={updateField}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                />
                {errors.message && (
                  <span className="contact-field-error" id="contact-message-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <button type="submit" className="contact-submit-btn">
                Validate message <Send size={17} />
              </button>

              <p className="contact-privacy-note">
                <BookOpen size={14} />
                Demo form only. Do not enter sensitive or confidential information.
              </p>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FAQs */}
      <section className="contact-faq-section" id="contact-faq">
        <div className="contact-faq-heading">
          <span className="contact-section-kicker">QUICK ANSWERS</span>
          <h2>Good questions deserve clear answers.</h2>
          <p>Here are a few things you might want to know about EduAgent.</p>
        </div>

        <div className="contact-faq-layout">
          <div className="contact-faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <motion.article
                  className={`contact-faq-item ${isOpen ? "is-open" : ""}`}
                  key={faq.question}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                >
                  <button
                    className="contact-faq-question"
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span className="contact-faq-number">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={19}
                      className="contact-faq-chevron"
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        className="contact-faq-answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                      >
                        <p>{faq.answer}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              );
            })}
          </div>

          <motion.aside
            className="contact-faq-aside"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="contact-faq-aside-icon">
              <Sparkles size={26} />
            </div>
            <span className="contact-section-kicker">STILL CURIOUS?</span>
            <h3>Your next step is just around the corner.</h3>
            <p>
              Explore learning paths and discover how EduAgent is designed to
              make learning more structured and engaging.
            </p>

            <Link to="/roadmaps" className="contact-faq-cta">
              Explore roadmaps <ArrowRight size={17} />
            </Link>

            <Link to="/courses" className="contact-faq-secondary">
              Browse courses <ArrowUpRight size={15} />
            </Link>

            <div className="contact-faq-decoration" aria-hidden="true">
              E.
            </div>
          </motion.aside>
        </div>
      </section>

      {/* Final CTA */}
      <section className="contact-final-cta">
        <div className="contact-final-cta-inner">
          <div className="contact-final-icon">
            <GraduationCap size={25} />
          </div>
          <div>
            <span>YOUR LEARNING JOURNEY STARTS HERE</span>
            <h2>Stay curious. Keep building.</h2>
            <p>Discover a more structured way to learn, one step at a time.</p>
          </div>
          <Link to="/courses" className="contact-final-btn">
            Explore EduAgent <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ContactPage;