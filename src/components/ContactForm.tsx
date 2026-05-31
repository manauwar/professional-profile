// @ts-nocheck
import React from 'react'

export default function ContactForm({ personalInfo }: any): JSX.Element {
  return (
    <section id="contact" className="container">
      <h2 className="section-title">Get in Touch</h2>
      <div className="contact-cta glass-panel">
        <p>Feel free to reach out for opportunities or collaboration.</p>
        <a href={`mailto:${personalInfo.email}`} className="btn btn-primary">Send Email</a>
      </div>
    </section>
  )
}
