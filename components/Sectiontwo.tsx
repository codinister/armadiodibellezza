'use client';

import { photos } from '@/state/data/data';
import { FiArrowRight } from 'react-icons/fi';

const Sectiontwo = () => {
  return (
    <section className="category-grid section-shell" id="categories">
      <a className="category-tile category-large" href="#shop">
        <img src={photos.category1} alt="Women's fashion collection" />
        <span className="category-overlay">
          <small>FEEL GOOD, LOOK GOOD</small>
          <strong>
            INTIMATE
            <br />
            ESSENTIALS
          </strong>
          <b>
            SHOP NOW <FiArrowRight />
          </b>
        </span>
      </a>
      <a className="category-tile category-pink" href="#shop">
        <img src={photos.category2} alt="Soft everyday essentials" />
        <span className="category-overlay">
          <small>MADE FOR YOU</small>
          <strong>
            EVERYDAY
            <br />
            COMFORT
          </strong>
          <b>
            DISCOVER <FiArrowRight />
          </b>
        </span>
      </a>
      <a className="category-tile category-right" href="#shop">
        <img src={photos.category3} alt="New season fashion" />
        <span className="category-overlay">
          <small>THE NEW SEASON</small>
          <strong>
            THE STYLE
            <br />
            EDIT
          </strong>
          <b>
            SHOP THE EDIT <FiArrowRight />
          </b>
        </span>
      </a>
      <a className="category-tile category-wide" href="#shop">
        <img src={photos.category4} alt="Ladies clothing and accessories" />
        <span className="category-overlay">
          <small>YOUR WARDROBE, REIMAGINED</small>
          <strong>
            THE LITTLE
            <br />
            LUXURIES
          </strong>
          <b>
            VIEW COLLECTION <FiArrowRight />
          </b>
        </span>
      </a>
      <a className="category-tile category-sale" href="#shop">
        <span className="sale-script">a little</span>
        <strong>
          20%
          <br />
          OFF
        </strong>
        <small>SELECTED STYLES</small>
        <b>
          SHOP SALE <FiArrowRight />
        </b>
      </a>
    </section>
  );
};

export default Sectiontwo;
