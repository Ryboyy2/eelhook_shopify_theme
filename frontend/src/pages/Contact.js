import React from 'react';

const Contact = () => {
  return (
    <div className="min-h-screen" data-testid="contact-page">
      <div className="hh-container py-16">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-chrome mb-6">
            Contact Us
          </h1>
          <p className="text-xl text-muted max-w-3xl mx-auto">
            Get in touch with the HeelHook team. We're here to help!
          </p>
        </div>
        
        <div className="hh-glass p-8 rounded-2xl text-center">
          <h2 className="text-2xl font-semibold text-chrome mb-4">
            We'd Love to Hear From You
          </h2>
          <div className="text-muted space-y-2">
            <p>📧 support@heelhook.com</p>
            <p>📞 1-800-HEELHOOK</p>
            <p>🇺🇸 Made in USA</p>
          </div>
          <p className="text-accent font-semibold mt-6">
            Contact form coming soon...
          </p>
        </div>
      </div>
    </div>
  );
};

export default Contact;