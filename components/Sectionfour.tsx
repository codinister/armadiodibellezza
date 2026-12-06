'use client';

import { FiArrowRight } from 'react-icons/fi';

const Sectionfour = () => {
  return (
    <section className="discount-strip section-shell">
      <div className="discount-brand space-y-1.5">
        <em className="block">A Little</em>
        <strong>LOVE NOTE</strong>
      </div>
      <p>
        Take a little luxury home. Enjoy <strong>Fast Delivery</strong>of your first
        order when you join our world of beautiful things.
      </p>
      <a href="#newsletter" className="button button-pink">
        SHOP NOW <FiArrowRight />
      </a>
    </section>
  );
};

export default Sectionfour;
