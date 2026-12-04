'use client';

import { photos } from "@/state/data/data"
import { FiArrowRight } from "react-icons/fi"


const Sectionsix = () => {
  return (
    
      <section className="journal section-shell" id="journal">
        <div className="section-heading">
          <p className="eyebrow">NOTES FROM OUR WORLD</p>
          <h2>THE LATEST EDIT</h2>
          <span className="heading-rule" />
        </div>
        <div className="journal-grid">
          <article className="journal-card">
            <img src={photos.blog1} alt="A relaxed fashion editorial" />
            <div className="journal-copy">
              <p className="journal-date">MAY 28, 2026</p>
              <h3>THE BEAUTY OF FEELING GOOD IN YOUR OWN SKIN</h3>
              <p>
                Confidence begins with the little things. Discover our favourite
                ways to make everyday moments feel a little more special.
              </p>
              <a href="#newsletter" className="button button-outline">
                READ THE STORY <FiArrowRight />
              </a>
            </div>
          </article>
          <article className="journal-card journal-card-reverse">
            <img
              src={photos.blog2}
              alt="A look from the new season collection"
            />
            <div className="journal-copy">
              <p className="journal-date">MAY 18, 2026</p>
              <h3>YOUR EVERYDAY, A LITTLE MORE BEAUTIFUL</h3>
              <p>
                Meet the considered essentials designed to move with you, bring
                comfort and add a touch of joy to your day.
              </p>
              <a href="#newsletter" className="button button-outline">
                READ THE STORY <FiArrowRight />
              </a>
            </div>
          </article>
        </div>
      </section>
  )
}

export default Sectionsix