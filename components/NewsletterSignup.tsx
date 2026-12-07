'use client';

import Image from 'next/image';
import { useState } from 'react';

import arrowIcon from '../public/icons/newsletter-arrow.svg'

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
    <form id="newsletter" className="home-newsletter" onSubmit={handleSubmit}>
      <h3>Sign up for <br />our newsletter!</h3>
      <div className="home-newsletter-input">
        <input
          name="email"
          type="email"
          aria-label="Email address"
          placeholder="Email address"
          autoComplete="email"
          required
        />
        <button type="submit" aria-label="Subscribe" disabled={status === 'sending'}>
          <Image src={arrowIcon} alt="" />
        </button>
      </div>
      <p className="home-newsletter-status body-text" aria-live="polite">
        {status === 'success' && 'Thanks for subscribing!'}
        {status === 'error' && 'Something went wrong. Please try again.'}
      </p>
    </form>
  );
}
