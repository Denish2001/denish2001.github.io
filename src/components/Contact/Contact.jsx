// Contact.jsx
import React from 'react';
import { useForm, ValidationError } from '@formspree/react';
import { MdCall, MdEmail } from 'react-icons/md';
import { BsWhatsapp } from 'react-icons/bs';
import './Contact.css';

const Contact = () => {
  const [state, handleSubmit] = useForm('xaejqljb');

  const methods = [
    { icon: MdCall, label: 'Phone', value: '+254 705 369 048', href: 'tel:+254705369048' },
    {
      icon: BsWhatsapp,
      label: 'WhatsApp',
      value: '+254 705 369 048',
      href: 'https://wa.me/+254705369048',
    },
    {
      icon: MdEmail,
      label: 'Email',
      value: 'awajodenish@gmail.com',
      href: 'mailto:awajodenish@gmail.com',
    },
  ];

  return (
    <section className="contact">
      <div className="contact__container">
        {/* Left – Info */}
        <div className="contact__info">
          <span className="section-subtitle">Get in touch</span>
          <h2 className="section-title">Contact</h2>

          <div className="contact__methods">
            {methods.map((m) => (
              <a
                key={m.label}
                href={m.href}
                className="contact__method"
                target="_blank"
                rel="noreferrer"
              >
                <m.icon size={20} />
                <div>
                  <strong>{m.label}</strong>
                  <span>{m.value}</span>
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Right – Form */}
        <div className="contact__form-wrapper">
          <h3 className="contact__form-title">Send a message</h3>

          {state.succeeded ? (
            <p className="contact__success">
              Thanks for reaching out! I'll get back to you soon.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="contact__form">
              <div className="contact__field">
                <input
                  type="text"
                  name="name"
                  id="contact-name"
                  required
                />
                <label htmlFor="contact-name">Name</label>
                <ValidationError
                  prefix="Name"
                  field="name"
                  errors={state.errors}
                />
              </div>
              <div className="contact__field">
                <input
                  type="tel"
                  name="phone"
                  id="contact-phone"
                  required
                />
                <label htmlFor="contact-phone">Phone</label>
                <ValidationError
                  prefix="Phone"
                  field="phone"
                  errors={state.errors}
                />
              </div>
              <div className="contact__field">
                <input
                  type="email"
                  name="email"
                  id="contact-email"
                  required
                />
                <label htmlFor="contact-email">Email</label>
                <ValidationError
                  prefix="Email"
                  field="email"
                  errors={state.errors}
                />
              </div>
              <div className="contact__field">
                <textarea
                  name="message"
                  id="contact-message"
                  rows={4}
                  required
                />
                <label htmlFor="contact-message">Message</label>
                <ValidationError
                  prefix="Message"
                  field="message"
                  errors={state.errors}
                />
              </div>
              <button
                type="submit"
                className="hero__button hero__button--primary"
                disabled={state.submitting}
              >
                {state.submitting ? 'Sending...' : 'Send'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};

export default Contact;