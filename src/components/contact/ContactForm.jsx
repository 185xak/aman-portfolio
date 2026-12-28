import { useRef, useState } from 'react';
import { Send } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import { submitContact } from '../../services/contactService.js';
import { profile } from '../../data/profile.js';
import './ContactForm.css';

const PROJECT_TYPES = [
  'Logo / Brand Identity', 'Poster / Event Creative', 'Instagram / Social Media',
  'Marketing Materials', 'UI/UX / Product Design', 'Illustration / Artwork',
  'Creative Collaboration', 'Other'
];

export default function ContactForm() {
  const [values, setValues] = useState({ name: '', email: '', projectType: PROJECT_TYPES[0], message: '', website: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const mountedAt = useRef(Date.now());

  const setField = (key, value) => {
    setValues(v => ({ ...v, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.name.trim()) next.name = 'Please enter your name.';
    if (!values.email.trim()) next.email = 'Please enter your email.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) next.email = 'Please enter a valid email address.';
    if (!values.message.trim()) next.message = 'Please enter a message.';
    else if (values.message.trim().length < 10) next.message = 'Message should be at least 10 characters.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async e => {
    e.preventDefault();
    if (status === 'loading') return;
    if (values.website.trim()) return;
    if (Date.now() - mountedAt.current < 600) {
      setStatus('error');
      setStatusMessage('Submission looks too fast. Please try again.');
      return;
    }
    if (!validate()) return;

    setStatus('loading');
    setStatusMessage('');
    try {
      const res = await submitContact({
        name: values.name.trim(),
        email: values.email.trim(),
        projectType: values.projectType,
        message: values.message.trim()
      });
      if (!res.ok) throw new Error(res.error || 'Something went wrong.');
      setStatus('success');
      if (res.mode === 'mailto') {
        setStatusMessage("Your email client is opening with your message prefilled. If nothing opens, email " + profile.email + " directly.");
      } else {
        setStatusMessage("Thanks — your message has been sent. I'll get back to you soon.");
      }
      setValues({ name: '', email: '', projectType: PROJECT_TYPES[0], message: '', website: '' });
      mountedAt.current = Date.now();
    } catch (err) {
      setStatus('error');
      setStatusMessage(err.message || 'Could not send your message. Please try again.');
    }
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <SectionHeading
          eyebrow="Contact"
          title="Start a project or say hello"
          subtitle="Have a design brief, a collaboration idea or a question? Send a message and I'll get back to you."
        />
        <div className="contact-grid">
          <div className="contact-copy">
            <h3>Let's make something visual.</h3>
            <p>
              I'm open to graphic design projects, brand identity work, social media creatives,
              posters, UI/UX design and creative collaborations.
            </p>
            <div className="contact-direct">
              <a className="cursor-target" data-cursor-label="Email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <a className="cursor-target" data-cursor-label="Instagram" href="https://www.instagram.com/artxak" target="_blank" rel="noreferrer">Instagram — @artxak</a>
              <a className="cursor-target" data-cursor-label="LinkedIn" href="https://www.linkedin.com/in/aman-kushwaha185" target="_blank" rel="noreferrer">LinkedIn — aman-kushwaha185</a>
            </div>
          </div>
          <form className="contact-form" onSubmit={onSubmit} noValidate>
            <div className="field">
              <label htmlFor="cf-name">Name</label>
              <input id="cf-name" type="text" value={values.name} onChange={e => setField('name', e.target.value)} placeholder="Your name" autoComplete="name" />
              {errors.name ? <span className="field__error">{errors.name}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" type="email" value={values.email} onChange={e => setField('email', e.target.value)} placeholder="you@example.com" autoComplete="email" />
              {errors.email ? <span className="field__error">{errors.email}</span> : null}
            </div>
            <div className="field">
              <label htmlFor="cf-type">Project type</label>
              <select id="cf-type" value={values.projectType} onChange={e => setField('projectType', e.target.value)}>
                {PROJECT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" value={values.message} onChange={e => setField('message', e.target.value)} placeholder="Tell me about your project, timeline and goals." />
              {errors.message ? <span className="field__error">{errors.message}</span> : null}
            </div>
            <div className="hp-field" aria-hidden="true">
              <label htmlFor="cf-website">Website</label>
              <input id="cf-website" type="text" tabIndex={-1} autoComplete="off" value={values.website} onChange={e => setField('website', e.target.value)} />
            </div>
            {status === 'success' ? <div className="contact-status contact-status--success">{statusMessage}</div> : null}
            {status === 'error' ? <div className="contact-status contact-status--error">{statusMessage}</div> : null}
            <button className="contact-submit cursor-target" data-cursor-label="Send" type="submit" disabled={status === 'loading'}>
              {status === 'loading' ? 'Sending…' : 'Send message'} <Send size={17} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}