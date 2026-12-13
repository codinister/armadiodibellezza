'use client';

import useGetQuery from '@/state/query/useGetQuery';
import { FiArrowRight } from 'react-icons/fi';
import { Fade } from 'react-slideshow-image';
import 'react-slideshow-image/dist/styles.css';



const divStyle = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'left',
  backgroundSize: 'cover',
  height: '600px',
};

const Slideshow = () => {
  const { isPending, isError, data, error } = useGetQuery('slider', 'slider');

  if (isError) {
    console.log(error);
    return '';
  }

  if (isPending) {
    return '';
  }

  const [one, two, three] = [...data?.data].map((v: { image: string }) => v.image);

  const slideImages = [
    {
      url: one,
    },
    {
      url: two,
    },
    {
      url: three,
    },
  ];

  return (
    <div className="slide-container">
      <Fade
        duration={4000}
        pauseOnHover={false}
        indicators={false}
        arrows={false}
      >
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
