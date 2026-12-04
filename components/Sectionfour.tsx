'use client';

import { FiArrowRight } from 'react-icons/fi';

const Sectionfour = () => {
  return (
    <section className="discount-strip section-shell">
      <div className="discount-brand">
        A LITTLE
        <br />
        <strong>LOVE NOTE</strong>
      </div>
      <p>
        Take a little luxury home. Enjoy <strong>15% OFF</strong> your first
        order when you join our world of beautiful things.
      </p>
      <a href="#newsletter" className="button button-pink">
        GET 15% OFF <FiArrowRight />
      </a>
    </section>
  );
};

export default Sectionfour;
