'use client';

import { FiArrowRight } from 'react-icons/fi';
import { Fade } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';

const spanStyle = {
  padding: '20px',
  background: '#efefef',
  color: '#000000',
};

const divStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'left',
  backgroundSize: 'cover',
  height: '600px',
};
const slideImages = [
  {
    url: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?auto=format&fit=crop&w=900&q=85',
    caption: 'Slide 1',
  },
  {
    url: 'https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?auto=format&fit=crop&w=900&q=85',
    caption: 'Slide 2',
  },
  {
    url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=900&q=85',
    caption: 'Slide 3',
  },
];

const Slideshow = () => {
  return (
    <div className="slide-container">
      <Fade duration={4000} pauseOnHover={false} indicators={false} arrows={false}>
        {slideImages.map((slideImage, index) => (
          <div key={index}>
            <div
              style={{
                ...divStyle,
                backgroundImage: `linear-gradient(90deg, rgba(250,241,239,.92) 0%, rgba(250,241,239,.72) 38%, rgba(250,241,239,0) 70%), url(${slideImage.url})`,
              }}
            >
              <div className="hero">
                <div>
                  <div className="hero-copy">
                    <p className="eyebrow">THE ART OF FEELING BEAUTIFUL</p>
                    <h1>
                      Everyday luxury.
                      <br />
                      <em>Effortless</em> confidence.
                    </h1>
                    <p className="hero-description">
                      Thoughtfully selected pieces to celebrate every version of
                      you.
                    </p>
                    <a className="button button-dark" href="#shop">
                      SHOP NOW <FiArrowRight />
                    </a>
                  </div>

                  <div className="hero-note">
                    <span>01 / 03</span>
                    <span className="hero-line" />
                    <span>THE NEW EDIT</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </Fade>
    </div>
  );
};

export default Slideshow;
