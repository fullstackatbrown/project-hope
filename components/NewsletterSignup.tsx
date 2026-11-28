'use client';

import { useState } from 'react';

export default function NewsletterSignup() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const email = new FormData(form).get('email');

    setStatus('sending');
    try {
      const res = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setStatus('success');
      form.reset();
    } catch {
      setStatus('error');
    }
  }

  return (
    <form className="home-section-news-signup" onSubmit={handleSubmit}>
      <h3 className="home-section-news-signup-heading">Sign up for our newsletter!</h3>
      <label className="home-section-news-signup-label" htmlFor="newsletter-email">
        Email address
      </label>
      <div className="home-section-news-input">
        <input
          id="newsletter-email"
          name="email"
          type="email"
          placeholder="you@university.edu"
          required
        />
        <button type="submit" aria-label="Subscribe" disabled={status === 'sending'}>
          &#8594;
        </button>
      </div>
      <p className="home-section-news-signup-note" aria-live="polite">
        {status === 'success'
          ? "Thanks for subscribing!"
          : status === 'error'
          ? 'Something went wrong. Please try again.'
          : 'Stay connected. Make a difference.'}
      </p>
    </form>
  );
}