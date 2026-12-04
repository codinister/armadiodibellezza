'use client';

import { useState } from "react";
import { FiArrowRight, FiCheck } from "react-icons/fi"


const Sectioneight = () => {

  
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

    const subscribe = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) setSubscribed(true);
  };


  return (

      <section className="newsletter section-shell" id="newsletter">
        <p className="eyebrow">A NOTE FROM US TO YOU</p>
        <h2>LET'S STAY IN TOUCH.</h2>
        <p>
          Join our little world for first looks, thoughtful inspiration and{' '}
          <strong>15% off</strong> your first order.
        </p>
        <form className="newsletter-form" onSubmit={subscribe}>
          <label className="sr-only" htmlFor="newsletter-email">
            Your email address
          </label>
          <input
            id="newsletter-email"
            type="email"
            placeholder="YOUR EMAIL ADDRESS"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={subscribed}
          />
          <button type="submit" aria-label="Subscribe" disabled={subscribed}>
            {subscribed ? <FiCheck /> : <FiArrowRight />}
          </button>
        </form>
        {subscribed && (
          <p className="success-message">
            Thank you for joining us. Look out for a little love in your inbox.
          </p>
        )}
      </section>
  )
}

export default Sectioneight