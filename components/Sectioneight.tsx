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
        <h2>LET&apos;S STAY IN TOUCH.</h2>
        <p>
          Join our little world for first looks, thoughtful inspiration and{' '}
          <strong>Fast Delivery</strong> of your first order.
        </p>
  
      </section>
  )
}

export default Sectioneight